'use server'

import { randomInt } from 'node:crypto'
import { redirect } from 'next/navigation'
import { MongoServerError } from 'mongodb'
import {
  PURPOSE_MAX_LENGTH,
  PURPOSE_MIN_LENGTH,
  isAccountType,
} from '@/lib/account-preferences'
import { type ApplicationFormState, maskEmail } from '@/lib/application-state'
import {
  getApplicationsCollection,
  type ApplicationDocument,
} from '@/lib/db'
import { getRequestOrigin } from '@/lib/request-origin'
import {
  RESEND_COOLDOWN_MS,
  createVerificationToken,
  sendVerificationEmail,
} from '@/lib/verification'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const APPLICATION_ID_PATTERN = /^TXR\d{11}$/
const MAX_EMAIL_LENGTH = 254
const COOLDOWN_MESSAGE =
  'A verification link was just sent. Check your inbox, or try again in a minute.'
const SEND_FAILED_MESSAGE = 'We could not send the verification email. Please try again.'
const GENERIC_ERROR_MESSAGE = 'Something went wrong. Please try again.'

function error(message: string): ApplicationFormState {
  return { status: 'error', message }
}

function success(message: string): ApplicationFormState {
  return { status: 'success', message }
}

function createApplicationId() {
  return `TXR${randomInt(0, 100_000_000_000).toString().padStart(11, '0')}`
}

function normalizeEmail(value: FormDataEntryValue | null) {
  const email = String(value ?? '').trim().toLowerCase()
  return email.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(email) ? email : null
}

function normalizeApplicationId(value: FormDataEntryValue | null) {
  const applicationId = String(value ?? '').trim().toUpperCase()
  return APPLICATION_ID_PATTERN.test(applicationId) ? applicationId : null
}

function isWithinCooldown(sentAt: Date | null) {
  return sentAt !== null && Date.now() - sentAt.getTime() < RESEND_COOLDOWN_MS
}

function isDuplicateKeyError(caughtError: unknown) {
  return caughtError instanceof MongoServerError && caughtError.code === 11000
}

async function sendNewVerificationLink(applicationId: string, email: string) {
  const origin = await getRequestOrigin()
  const { token, tokenHash, expiresAt } = createVerificationToken()

  const applications = await getApplicationsCollection()
  const result = await applications.updateOne(
    { application_id: applicationId },
    {
      $set: {
        verification_token_hash: tokenHash,
        verification_expires_at: expiresAt,
        verification_sent_at: new Date(),
      },
    },
  )

  if (result.matchedCount === 0) {
    throw new Error('Application not found when saving verification token')
  }

  await sendVerificationEmail({
    to: email,
    applicationId,
    verificationUrl: `${origin}/verify?token=${encodeURIComponent(token)}`,
  })
}

export async function startApplication(
  _previousState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const email = normalizeEmail(formData.get('email'))

  if (!email) {
    return error('Enter a valid email address.')
  }

  let applicationId: string | undefined
  let existingRecord: ApplicationDocument | null = null

  try {
    const applications = await getApplicationsCollection()
    applicationId = createApplicationId()

    try {
      await applications.insertOne({
        application_id: applicationId,
        email,
        email_verified_at: null,
        verification_sent_at: null,
        verification_token_hash: null,
        verification_expires_at: null,
        account_types: [],
        purpose: null,
        current_step: 1,
      })
    } catch (caughtError) {
      if (!isDuplicateKeyError(caughtError)) {
        throw caughtError
      }

      existingRecord = await applications.findOne({ email })
      if (!existingRecord) {
        throw caughtError
      }

      applicationId = undefined
    }
  } catch (caughtError) {
    console.error('Failed to start application', caughtError)
    return error(GENERIC_ERROR_MESSAGE)
  }

  if (!applicationId) {
    if (!existingRecord) {
      return error(GENERIC_ERROR_MESSAGE)
    }
    if (existingRecord.email_verified_at) {
      return error(
        `An application already exists for this email. Continue it with Application ID ${existingRecord.application_id}.`,
      )
    }
    if (isWithinCooldown(existingRecord.verification_sent_at)) {
      return error(COOLDOWN_MESSAGE)
    }
    applicationId = existingRecord.application_id
  }

  try {
    await sendNewVerificationLink(applicationId, email)
  } catch (caughtError) {
    console.error('Failed to send verification email', caughtError)
    return error(SEND_FAILED_MESSAGE)
  }

  return success(`We sent a verification link to ${email}. Open it to continue your application.`)
}

export async function continueApplication(
  _previousState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const applicationId = normalizeApplicationId(formData.get('applicationId'))

  if (!applicationId) {
    return error('Enter a valid Application ID, such as TXR00000000000.')
  }

  try {
    const application = await (await getApplicationsCollection()).findOne(
      { application_id: applicationId },
      { projection: { _id: 1 } },
    )

    if (!application) {
      return error('No application found for that ID.')
    }
  } catch (caughtError) {
    console.error('Failed to continue application', caughtError)
    return error(GENERIC_ERROR_MESSAGE)
  }

  redirect(`/application/${applicationId}`)
}

export async function resendVerification(
  _previousState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const applicationId = normalizeApplicationId(formData.get('applicationId'))

  if (!applicationId) {
    return error('Your application could not be found.')
  }

  let application: ApplicationDocument | null = null

  try {
    application = await (await getApplicationsCollection()).findOne({
      application_id: applicationId,
    })
  } catch (caughtError) {
    console.error('Failed to look up application for resend', caughtError)
    return error(GENERIC_ERROR_MESSAGE)
  }

  if (!application) {
    return error('Your application could not be found.')
  }

  if (application.email_verified_at) {
    redirect(`/application/${applicationId}`)
  }

  if (isWithinCooldown(application.verification_sent_at)) {
    return error(COOLDOWN_MESSAGE)
  }

  try {
    await sendNewVerificationLink(applicationId, application.email)
  } catch (caughtError) {
    console.error('Failed to resend verification email', caughtError)
    return error(SEND_FAILED_MESSAGE)
  }

  return success(`We sent a new verification link to ${maskEmail(application.email)}.`)
}

export async function saveAccountPreference(
  _previousState: ApplicationFormState,
  formData: FormData,
): Promise<ApplicationFormState> {
  const applicationId = normalizeApplicationId(formData.get('applicationId'))

  if (!applicationId) {
    return error('Your application could not be found.')
  }

  const accountTypes = Array.from(
    new Set(formData.getAll('accountTypes').map(String).filter(isAccountType)),
  )
  const purpose = String(formData.get('purpose') ?? '').trim()

  if (accountTypes.length === 0) {
    return error('Please select at least one account type.')
  }

  if (purpose.length < PURPOSE_MIN_LENGTH || purpose.length > PURPOSE_MAX_LENGTH) {
    return error(
      `Purpose must be between ${PURPOSE_MIN_LENGTH} and ${PURPOSE_MAX_LENGTH} characters.`,
    )
  }

  try {
    const result = await (await getApplicationsCollection()).updateOne(
      { application_id: applicationId, email_verified_at: { $ne: null } },
      {
        $set: { account_types: accountTypes, purpose },
        $max: { current_step: 3 },
      },
    )

    if (result.matchedCount === 0) {
      return error('Verify your email before continuing.')
    }
  } catch (caughtError) {
    console.error('Failed to save account preference', caughtError)
    return error(GENERIC_ERROR_MESSAGE)
  }

  return success('Account preferences saved. Basic Information is next.')
}
