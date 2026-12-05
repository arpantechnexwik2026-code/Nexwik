import { ApplicationSubmittedCard } from '@/components/onboarding/application-submitted-card'
import { AgreementDocumentCard } from '@/components/onboarding/agreement-document-card'
import { CancelledChequeCard } from '@/components/onboarding/cancelled-cheque-card'
import { SubmissionWorkflowCard } from '@/components/onboarding/submission-workflow-card'
import { BasicInformationCard } from '@/components/onboarding/basic-information-card'
import { BusinessDetailsCard } from '@/components/onboarding/business-details-card'
import { CompanyInformationCard } from '@/components/onboarding/company-information-card'
import { DirectorInformationCard } from '@/components/onboarding/director-information-card'
import { KycDocumentsCard } from '@/components/onboarding/kyc-documents-card'
import { SecurityComplianceCard } from '@/components/onboarding/security-compliance-card'
import type { AgreementDocument, CancelledChequeDocument, KycDocuments, UploadDocumentKey } from '@/lib/onboarding'

type ApplicationStepContentProps = {
  applicationId: string
  currentStep: number
  initialDeclarationPathname: string
  initialKycDocuments: KycDocuments
  initialCancelledCheque: CancelledChequeDocument
  initialAgreement: AgreementDocument
  initialDocumentPreviewUrls: Partial<Record<UploadDocumentKey, string>>
}

export function ApplicationStepContent({
  applicationId,
  currentStep,
  initialDeclarationPathname,
  initialKycDocuments,
  initialCancelledCheque,
  initialAgreement,
  initialDocumentPreviewUrls,
}: ApplicationStepContentProps) {
  switch (currentStep) {
    case 3:
      return <BasicInformationCard applicationId={applicationId} />
    case 4:
      return (
        <CompanyInformationCard
          applicationId={applicationId}
          initialDeclarationPathname={initialDeclarationPathname}
          initialDeclarationPreviewUrl={initialDocumentPreviewUrls.declaration}
        />
      )
    case 5:
      return <DirectorInformationCard applicationId={applicationId} />
    case 6:
      return <SecurityComplianceCard applicationId={applicationId} />
    case 7:
      return <BusinessDetailsCard applicationId={applicationId} />
    case 8:
      return (
        <KycDocumentsCard
          applicationId={applicationId}
          initialValues={initialKycDocuments}
          initialPreviewUrls={initialDocumentPreviewUrls}
        />
      )
    case 9:
      return (
        <CancelledChequeCard
          applicationId={applicationId}
          initialValue={initialCancelledCheque.cancelledCheque}
          initialPreviewUrls={initialDocumentPreviewUrls}
        />
      )
    case 10:
      return (
        <AgreementDocumentCard
          applicationId={applicationId}
          initialValue={initialAgreement.agreement}
          initialPreviewUrls={initialDocumentPreviewUrls}
        />
      )
    case 11:
      return <SubmissionWorkflowCard applicationId={applicationId} stepNumber={11} title="BR" />
    case 12:
      return <SubmissionWorkflowCard applicationId={applicationId} stepNumber={12} title="Declaration" />
    case 13:
      return <SubmissionWorkflowCard applicationId={applicationId} stepNumber={13} title="Agreement" />
    case 14:
      return <SubmissionWorkflowCard applicationId={applicationId} stepNumber={14} title="Review" />
    case 15:
      return <SubmissionWorkflowCard applicationId={applicationId} stepNumber={15} title="Final Submit" />
    default:
      return <ApplicationSubmittedCard applicationId={applicationId} />
  }
}
