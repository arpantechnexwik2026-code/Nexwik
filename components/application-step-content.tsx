import { ApplicationSubmittedCard } from '@/components/onboarding/application-submitted-card'
import { BasicInformationCard } from '@/components/onboarding/basic-information-card'
import { BusinessDetailsCard } from '@/components/onboarding/business-details-card'
import { CompanyInformationCard } from '@/components/onboarding/company-information-card'
import { DirectorInformationCard } from '@/components/onboarding/director-information-card'
import { KycDocumentsCard } from '@/components/onboarding/kyc-documents-card'
import { SecurityComplianceCard } from '@/components/onboarding/security-compliance-card'

type ApplicationStepContentProps = {
  applicationId: string
  currentStep: number
}

export function ApplicationStepContent({ applicationId, currentStep }: ApplicationStepContentProps) {
  switch (currentStep) {
    case 3:
      return <BasicInformationCard applicationId={applicationId} />
    case 4:
      return <CompanyInformationCard applicationId={applicationId} />
    case 5:
      return <DirectorInformationCard applicationId={applicationId} />
    case 6:
      return <SecurityComplianceCard applicationId={applicationId} />
    case 7:
      return <BusinessDetailsCard applicationId={applicationId} />
    case 8:
      return <KycDocumentsCard applicationId={applicationId} />
    default:
      return <ApplicationSubmittedCard applicationId={applicationId} />
  }
}
