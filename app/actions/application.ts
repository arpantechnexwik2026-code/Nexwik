'use server'

import { randomInt } from 'node:crypto'
import type { ApplicationFormState } from '@/lib/application-state'
import { pool } from '@/lib/db'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const APPLICATION_ID_PATTERN = /^TXR\d{11}$/
const MAX_EMAIL_LENGTH = 254

function createApplicationId() {
  return `TXR${randomInt(0, 100_000_000_000).toString().padStart(11, '0')}`
}

function maskEmail(email: string) {
  const [localPart, domain] = email.split('@')
  const hidden = '*'.repeat(Math.max(localPart.length - 1, 3))
  return `${localPart.charAt(0)}${hidden}@${domain}`
}

export async function startApplication(
  _previousState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()

  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return { status: 'error', message: 'Enter a valid email address.' }
  }

  const applicationId = createApplicationId()

  try {
    const result = await pool.query<{ application_id: string }>(
      `INSERT INTO applications (application_id, email)
       VALUES ($1, $2)
       ON CONFLICT (email) DO NOTHING
       RETURNING application_id`,
      [applicationId, email],
    )

    if (result.rowCount === 0) {
      return {
        status: 'error',
        message:
          'An application already exists for this email. Continue it with your Application ID.',
      }
    }

    return {
      status: 'success',
      message: `Application started. Your Application ID is ${applicationId}. Keep it to continue later.`,
    }
  } catch (error) {
    console.error('Failed to start application', error)
    return {
      status: 'error',
      message: 'We could not start your application. Please try again.',
    }
  }
}

export async function continueApplication(
  _previousState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const applicationId = String(formData.get('applicationId') ?? '')
    .trim()
    .toUpperCase()

  if (!APPLICATION_ID_PATTERN.test(applicationId)) {
    return {
      status: 'error',
      message: 'Enter a valid Application ID, such as TXR00000000000.',
    }
  }

  try {
    const result = await pool.query<{ email: string; current_step: number }>(
      'SELECT email, current_step FROM applications WHERE application_id = $1',
      [applicationId],
    )
    const application = result.rows[0]

    if (!application) {
      return { status: 'error', message: 'No application found for that ID.' }
    }

    return {
      status: 'success',
      message: `Application found for ${maskEmail(application.email)}. You are on step ${application.current_step}.`,
    }
  } catch (error) {
    console.error('Failed to continue application', error)
    return {
      status: 'error',
      message: 'We could not find your application. Please try again.',
    }
  }
}
