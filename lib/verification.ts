import { createHash, randomBytes } from 'node:crypto'
import { getApplicationsCollection } from '@/lib/db'

const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000
export const RESEND_COOLDOWN_MS = 60 * 1000

function hashVerificationToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

export function createVerificationToken() {
  const token = randomBytes(32).toString('base64url')

  return {
    token,
    tokenHash: hashVerificationToken(token),
    expiresAt: new Date(Date.now() + VERIFICATION_TTL_MS),
  }
}

type VerificationEmailInput = {
  to: string
  applicationId: string
  verificationUrl: string
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function buildVerificationEmailHtml(applicationId: string, verificationUrl: string) {
  const safeId = escapeHtml(applicationId)
  const safeUrl = escapeHtml(verificationUrl)

  return `<!doctype html>
<html>
  <body style="margin:0;background:#f4f5f5;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background:#ffffff;border-radius:16px;padding:32px;">
            <tr>
              <td>
                <p style="margin:0 0 8px;font-size:14px;color:#6b7280;">Trexo Edge</p>
                <h1 style="margin:0 0 16px;font-size:22px;color:#1f2937;">Verify your email address</h1>
                <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">
                  Welcome to Trexo Edge. Your Application ID is <strong>${safeId}</strong>.
                </p>
                <p style="margin:0 0 24px;font-size:15px;line-height:1.6;">
                  Confirm your email address to continue your application.
                </p>
                <a href="${safeUrl}" style="display:inline-block;background:#3f9b6e;color:#ffffff;text-decoration:none;font-weight:600;padding:14px 24px;border-radius:10px;">Verify email address</a>
                <p style="margin:24px 0 0;font-size:13px;line-height:1.6;color:#6b7280;">
                  If the button does not work, copy this link into your browser:<br />
                  <a href="${safeUrl}" style="color:#3f9b6e;word-break:break-all;">${safeUrl}</a>
                </p>
                <p style="margin:24px 0 0;font-size:12px;line-height:1.6;color:#9ca3af;">
                  This link expires in 24 hours. If you did not start this application, you can ignore this email.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}

export async function sendVerificationEmail({
  to,
  applicationId,
  verificationUrl,
}: VerificationEmailInput) {
  const scriptUrl = process.env.APP_SCRIPT_URL
  const apiKey = process.env.APP_SCRIPT_API_KEY

  if (!scriptUrl || !apiKey) {
    throw new Error('Email service is not configured')
  }

  const response = await fetch(scriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: apiKey,
      to,
      subject: 'Verify your Trexo Edge email address',
      html: buildVerificationEmailHtml(applicationId, verificationUrl),
      message: [
        'Welcome to Trexo Edge.',
        '',
        `Your Application ID is ${applicationId}.`,
        '',
        'Verify your email address to continue your application:',
        verificationUrl,
        '',
        'This link expires in 24 hours. If you did not start this application, you can ignore this email.',
      ].join('\n'),
    }),
    cache: 'no-store',
  })

  const result = (await response.json()) as { success: boolean; message?: string }

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? 'Verification email could not be sent')
  }
}

export async function consumeVerificationToken(token: string) {
  const application = await (await getApplicationsCollection()).findOneAndUpdate(
    {
      verification_token_hash: hashVerificationToken(token),
      verification_expires_at: { $gt: new Date() },
    },
    {
      $set: {
        email_verified_at: new Date(),
        verification_token_hash: null,
        verification_expires_at: null,
      },
      $max: { current_step: 2 },
    },
    { returnDocument: 'after', projection: { application_id: 1 } },
  )

  return application?.application_id ?? null
}
