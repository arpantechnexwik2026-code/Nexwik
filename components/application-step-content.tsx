import { ApplicationSubmittedCard } from '@/components/onboarding/application-submitted-card'
import { BasicInformationCard } from '@/components/onboarding/basic-information-card'
import { BusinessDetailsCard } from '@/components/onboarding/business-details-card'
import { CompanyInformationCard } from '@/components/onboarding/company-information-card'
import { DirectorInformationCard } from '@/components/onboarding/director-information-card'
import { KycDocumentsCard } from '@/components/onboarding/kyc-documents-card'
import { SecurityComplianceCard } from '@/components/onboarding/security-compliance-card'
import type { KycDocuments, UploadDocumentKey } from '@/lib/onboarding'

type ApplicationStepContentProps = {
  applicationId: string
  currentStep: number
  initialDeclarationPathname: string
  initialKycDocuments: KycDocuments
  initialDocumentPreviewUrls: Partial<Record<UploadDocumentKey, string>>
}

export function ApplicationStepContent({
  applicationId,
  currentStep,
  initialDeclarationPathname,
  initialKycDocuments,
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
    default:
      return <ApplicationSubmittedCard applicationId={applicationId} />
  }
}
