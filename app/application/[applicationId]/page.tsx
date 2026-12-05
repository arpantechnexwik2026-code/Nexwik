import { notFound } from 'next/navigation'
import { AccountPreferenceCard } from '@/components/account-preference-card'
import { ApplicationStepContent } from '@/components/application-step-content'
import { OnboardingShell } from '@/components/onboarding-shell'
import { VerifyEmailCard } from '@/components/verify-email-card'
import { maskEmail } from '@/lib/application-state'
import { createAuthenticatedDocumentPreviewUrl, isCloudinaryDocumentMetadata } from '@/lib/cloudinary-documents'
import { getApplicationsCollection } from '@/lib/db'
import {
  EMPTY_KYC_DOCUMENTS,
  KYC_DOCUMENT_KEYS,
  isOwnedDocumentPathname,
  type KycDocuments,
  type AgreementDocument,
  type CancelledChequeDocument,
  type UploadDocumentKey,
} from '@/lib/onboarding'

const APPLICATION_ID_PATTERN = /^TXR\d{11}$/
const ACCOUNT_PREFERENCE_STEP = 2

type ApplicationPageProps = {
  params: Promise<{ applicationId: string }>
}

export default async function ApplicationPage({ params }: ApplicationPageProps) {
  const { applicationId: rawApplicationId } = await params
  const applicationId = rawApplicationId.toUpperCase()

  if (!APPLICATION_ID_PATTERN.test(applicationId)) {
    notFound()
  }

  const application = await (await getApplicationsCollection()).findOne(
    { application_id: applicationId },
    {
      projection: {
        application_id: 1,
        email: 1,
        email_verified_at: 1,
        account_types: 1,
        purpose: 1,
        current_step: 1,
        company_information: 1,
        kyc_documents: 1,
        cancelled_cheque_document: 1,
        agreement_document: 1,
        uploaded_documents: 1,
      },
    },
  )

  if (!application) {
    notFound()
  }

  const isVerified = application.email_verified_at !== null
  const currentStep = isVerified ? Math.max(application.current_step ?? 1, ACCOUNT_PREFERENCE_STEP) : 1
  const companyInformation = application.company_information as
    | { declarationPathname?: unknown }
    | undefined
  const storedKycDocuments = application.kyc_documents as Partial<KycDocuments> | undefined
  const storedCancelledCheque = application.cancelled_cheque_document as Partial<CancelledChequeDocument> | undefined
  const storedAgreement = application.agreement_document as Partial<AgreementDocument> | undefined
  const uploadedDocuments = application.uploaded_documents as
    | Partial<Record<UploadDocumentKey, unknown>>
    | undefined
  const initialDeclarationPathname =
    typeof companyInformation?.declarationPathname === 'string' &&
    isOwnedDocumentPathname(companyInformation.declarationPathname, application.application_id)
      ? companyInformation.declarationPathname
      : ''
  const initialKycDocuments = { ...EMPTY_KYC_DOCUMENTS }
  const initialCancelledCheque: CancelledChequeDocument = { cancelledCheque: '' }
  const initialAgreement: AgreementDocument = { agreement: '' }
  const initialDocumentPreviewUrls: Partial<Record<UploadDocumentKey, string>> = {}

  for (const key of KYC_DOCUMENT_KEYS) {
    const pathname = storedKycDocuments?.[key]

    if (typeof pathname === 'string' && isOwnedDocumentPathname(pathname, application.application_id)) {
      initialKycDocuments[key] = pathname
      const metadata = uploadedDocuments?.[key]

      if (isCloudinaryDocumentMetadata(metadata)) {
        initialDocumentPreviewUrls[key] = createAuthenticatedDocumentPreviewUrl(pathname, metadata)
      }
    }
  }

  const cancelledChequePathname = storedCancelledCheque?.cancelledCheque
  if (typeof cancelledChequePathname === 'string' && isOwnedDocumentPathname(cancelledChequePathname, application.application_id)) {
    initialCancelledCheque.cancelledCheque = cancelledChequePathname
    const metadata = uploadedDocuments?.cancelledCheque
    if (isCloudinaryDocumentMetadata(metadata)) {
      initialDocumentPreviewUrls.cancelledCheque = createAuthenticatedDocumentPreviewUrl(cancelledChequePathname, metadata)
    }
  }

  const agreementPathname = storedAgreement?.agreement
  if (typeof agreementPathname === 'string' && isOwnedDocumentPathname(agreementPathname, application.application_id)) {
    initialAgreement.agreement = agreementPathname
    const metadata = uploadedDocuments?.agreement
    if (isCloudinaryDocumentMetadata(metadata)) {
      initialDocumentPreviewUrls.agreement = createAuthenticatedDocumentPreviewUrl(agreementPathname, metadata)
    }
  }

  if (
    initialDeclarationPathname &&
    isCloudinaryDocumentMetadata(uploadedDocuments?.declaration)
  ) {
    initialDocumentPreviewUrls.declaration = createAuthenticatedDocumentPreviewUrl(
      initialDeclarationPathname,
      uploadedDocuments.declaration,
    )
  }

  return (
    <OnboardingShell currentStep={currentStep} applicationId={application.application_id}>
      {!isVerified && (
        <VerifyEmailCard
          applicationId={application.application_id}
          maskedEmail={maskEmail(application.email)}
        />
      )}

      {isVerified && currentStep === ACCOUNT_PREFERENCE_STEP && (
        <AccountPreferenceCard
          applicationId={application.application_id}
          initialAccountTypes={application.account_types}
          initialPurpose={application.purpose ?? ''}
        />
      )}

      {isVerified && currentStep > ACCOUNT_PREFERENCE_STEP && (
        <ApplicationStepContent
          applicationId={application.application_id}
          currentStep={currentStep}
          initialDeclarationPathname={initialDeclarationPathname}
          initialKycDocuments={initialKycDocuments}
          initialCancelledCheque={initialCancelledCheque}
          initialAgreement={initialAgreement}
          initialDocumentPreviewUrls={initialDocumentPreviewUrls}
        />
      )}
    </OnboardingShell>
  )
}
