export const GENDERS = ['Male', 'Female', 'Others'] as const
export type Gender = (typeof GENDERS)[number]

export const COMPANY_TYPES = [
  'Private Limited',
  'Public Limited',
  'Limited Liability Partnership',
  'One Person Company',
  'Partnership Firm',
  'Sole Proprietorship',
] as const
export type CompanyType = (typeof COMPANY_TYPES)[number]

export const DIRECTOR_DESIGNATIONS = [
  'Director',
  'Managing Director',
  'Whole-time Director',
  'Additional Director',
] as const
export type DirectorDesignation = (typeof DIRECTOR_DESIGNATIONS)[number]

export const BUSINESS_NATURES = [
  'Payments and fintech',
  'E-commerce',
  'Technology and SaaS',
  'Manufacturing',
  'Trading',
  'Professional services',
  'Other',
] as const
export type BusinessNature = (typeof BUSINESS_NATURES)[number]

export const EXPECTED_MONTHLY_VOLUMES = [
  'Up to INR 10 lakh',
  'INR 10 lakh to INR 1 crore',
  'INR 1 crore to INR 10 crore',
  'Above INR 10 crore',
] as const
export type ExpectedMonthlyVolume = (typeof EXPECTED_MONTHLY_VOLUMES)[number]

export const EMPLOYEE_COUNTS = ['1 to 10', '11 to 50', '51 to 200', '201 to 500', 'More than 500'] as const
export type EmployeeCount = (typeof EMPLOYEE_COUNTS)[number]

export const UPLOAD_DOCUMENT_LABELS = {
  declaration: 'GSTIN declaration',
  companyPan: 'Company PAN card',
  certificateOfIncorporation: 'Certificate of Incorporation',
  registeredAddressProof: 'Registered office address proof',
  directorIdProof: 'Director identity proof',
  bankProof: 'Cancelled cheque or bank statement',
  cancelledCheque: 'Cancelled cheque',
  agreement: 'Signed agreement',
} as const
export type UploadDocumentKey = keyof typeof UPLOAD_DOCUMENT_LABELS

export const KYC_DOCUMENT_KEYS = [
  'companyPan',
  'certificateOfIncorporation',
  'registeredAddressProof',
  'directorIdProof',
  'bankProof',
] as const satisfies readonly UploadDocumentKey[]
export type KycDocumentKey = (typeof KYC_DOCUMENT_KEYS)[number]

export const AGREEMENT_DOCUMENT_KEYS = ['cancelledCheque', 'agreement'] as const satisfies readonly UploadDocumentKey[]
export type AgreementDocumentKey = (typeof AGREEMENT_DOCUMENT_KEYS)[number]

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024
export const UPLOAD_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'] as const
export const UPLOAD_ACCEPT = UPLOAD_MIME_TYPES.join(',')
export const UPLOAD_HINT = 'PDF, JPG, or PNG up to 4 MB.'

export type YesNo = 'yes' | 'no' | ''
export type FieldErrors<T> = Partial<Record<keyof T, string>>

export type BasicInformation = {
  fullName: string
  phoneNumber: string
  gender: Gender | ''
  dateOfBirth: string
  addressLine1: string
  addressLine2: string
}

export type CompanyInformation = {
  companyType: CompanyType | ''
  cin: string
  companyName: string
  companyEmail: string
  registeredAddress: string
  communicationAddress: string
  hasGstin: YesNo
  gstin: string
  declarationPathname: string
  companyPan: string
  udyamNumber: string
}

export type DirectorInformation = {
  fullName: string
  designation: DirectorDesignation | ''
  din: string
  pan: string
  dateOfBirth: string
  mobileNumber: string
  email: string
  residentialAddress: string
}

export type SecurityCompliance = {
  pepDeclaration: YesNo
  sanctionsDeclaration: YesNo
  legalProceedings: YesNo
  consent: boolean
}

export type BusinessDetails = {
  natureOfBusiness: BusinessNature | ''
  businessDescription: string
  websiteUrl: string
  dateOfIncorporation: string
  expectedMonthlyVolume: ExpectedMonthlyVolume | ''
  employeeCount: EmployeeCount | ''
}

export type KycDocuments = Record<KycDocumentKey, string>
export type AgreementDocuments = Record<AgreementDocumentKey, string>
export type CancelledChequeDocument = Pick<AgreementDocuments, 'cancelledCheque'>
export type AgreementDocument = Pick<AgreementDocuments, 'agreement'>

export const EMPTY_BASIC_INFORMATION: BasicInformation = {
  fullName: '',
  phoneNumber: '',
  gender: '',
  dateOfBirth: '',
  addressLine1: '',
  addressLine2: '',
}

export const EMPTY_COMPANY_INFORMATION: CompanyInformation = {
  companyType: '',
  cin: '',
  companyName: '',
  companyEmail: '',
  registeredAddress: '',
  communicationAddress: '',
  hasGstin: '',
  gstin: '',
  declarationPathname: '',
  companyPan: '',
  udyamNumber: '',
}

export const EMPTY_DIRECTOR_INFORMATION: DirectorInformation = {
  fullName: '',
  designation: '',
  din: '',
  pan: '',
  dateOfBirth: '',
  mobileNumber: '',
  email: '',
  residentialAddress: '',
}

export const EMPTY_SECURITY_COMPLIANCE: SecurityCompliance = {
  pepDeclaration: '',
  sanctionsDeclaration: '',
  legalProceedings: '',
  consent: false,
}

export const EMPTY_BUSINESS_DETAILS: BusinessDetails = {
  natureOfBusiness: '',
  businessDescription: '',
  websiteUrl: '',
  dateOfIncorporation: '',
  expectedMonthlyVolume: '',
  employeeCount: '',
}

export const EMPTY_KYC_DOCUMENTS: KycDocuments = {
  companyPan: '',
  certificateOfIncorporation: '',
  registeredAddressProof: '',
  directorIdProof: '',
  bankProof: '',
}

export const EMPTY_AGREEMENT_DOCUMENTS: AgreementDocuments = {
  cancelledCheque: '',
  agreement: '',
}

const PHONE_PATTERN = /^[6-9]\d{9}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PAN_PATTERN = /^[A-Z]{5}\d{4}[A-Z]$/
const GSTIN_PATTERN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/
const UDYAM_PATTERN = /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/
const DIN_PATTERN = /^\d{8}$/
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const MINIMUM_AGE = 18
const DESCRIPTION_MIN_LENGTH = 20
const DESCRIPTION_MAX_LENGTH = 500
const REQUIRED_MESSAGE = 'This field is required.'

function isChoice<T extends string>(options: readonly T[], value: string): value is T {
  return (options as readonly string[]).includes(value)
}

function compactErrors<T extends object>(
  errors: { [Key in keyof T]?: string | undefined },
): FieldErrors<T> {
  return Object.fromEntries(
    Object.entries(errors).filter(([, message]) => Boolean(message)),
  ) as FieldErrors<T>
}

function requiredMessage(value: string) {
  return value.trim().length > 0 ? undefined : REQUIRED_MESSAGE
}

function patternMessage(value: string, pattern: RegExp, message: string) {
  if (requiredMessage(value)) {
    return REQUIRED_MESSAGE
  }

  return pattern.test(value.trim()) ? undefined : message
}

function isValidIsoDate(value: string) {
  return ISO_DATE_PATTERN.test(value) && !Number.isNaN(new Date(value).getTime())
}

function birthDateMessage(value: string) {
  if (requiredMessage(value)) {
    return REQUIRED_MESSAGE
  }

  if (!isValidIsoDate(value)) {
    return 'Enter a valid date.'
  }

  const latestAllowedBirthDate = new Date()
  latestAllowedBirthDate.setFullYear(latestAllowedBirthDate.getFullYear() - MINIMUM_AGE)

  return new Date(value) <= latestAllowedBirthDate
    ? undefined
    : `You must be at least ${MINIMUM_AGE} years old.`
}

function pastDateMessage(value: string) {
  if (requiredMessage(value)) {
    return REQUIRED_MESSAGE
  }

  if (!isValidIsoDate(value)) {
    return 'Enter a valid date.'
  }

  return new Date(value) <= new Date() ? undefined : 'Date cannot be in the future.'
}

function websiteMessage(value: string) {
  if (requiredMessage(value)) {
    return REQUIRED_MESSAGE
  }

  try {
    const url = new URL(value.trim())
    return url.protocol === 'https:' || url.protocol === 'http:'
      ? undefined
      : 'Enter a valid website URL starting with https://'
  } catch {
    return 'Enter a valid website URL starting with https://'
  }
}

function yesNoMessage(value: YesNo) {
  return value === 'yes' || value === 'no' ? undefined : 'Select Yes or No.'
}

export function validateBasicInformation(values: BasicInformation): FieldErrors<BasicInformation> {
  return compactErrors<BasicInformation>({
    fullName: requiredMessage(values.fullName),
    phoneNumber: patternMessage(values.phoneNumber, PHONE_PATTERN, 'Enter a valid 10-digit mobile number.'),
    gender: isChoice(GENDERS, values.gender) ? undefined : 'Select a gender.',
    dateOfBirth: birthDateMessage(values.dateOfBirth),
    addressLine1: requiredMessage(values.addressLine1),
    addressLine2: requiredMessage(values.addressLine2),
  })
}

export function validateCompanyInformation(values: CompanyInformation): FieldErrors<CompanyInformation> {
  return compactErrors<CompanyInformation>({
    companyType: isChoice(COMPANY_TYPES, values.companyType) ? undefined : 'Select a company type.',
    cin: requiredMessage(values.cin),
    companyName: requiredMessage(values.companyName),
    companyEmail: patternMessage(values.companyEmail, EMAIL_PATTERN, 'Enter a valid email address.'),
    registeredAddress: requiredMessage(values.registeredAddress),
    communicationAddress: requiredMessage(values.communicationAddress),
    hasGstin: yesNoMessage(values.hasGstin),
    gstin:
      values.hasGstin === 'yes'
        ? patternMessage(values.gstin, GSTIN_PATTERN, 'Enter a valid 15-character GSTIN.')
        : undefined,
    declarationPathname:
      values.hasGstin === 'no' && !values.declarationPathname
        ? 'Upload your declaration to continue.'
        : undefined,
    companyPan: patternMessage(values.companyPan, PAN_PATTERN, 'Enter a valid PAN, such as ABCDE1234F.'),
    udyamNumber: patternMessage(values.udyamNumber, UDYAM_PATTERN, 'Enter a valid Udyam number, such as UDYAM-XX-00-0000000.'),
  })
}

export function validateDirectorInformation(values: DirectorInformation): FieldErrors<DirectorInformation> {
  return compactErrors<DirectorInformation>({
    fullName: requiredMessage(values.fullName),
    designation: isChoice(DIRECTOR_DESIGNATIONS, values.designation) ? undefined : 'Select a designation.',
    din: patternMessage(values.din, DIN_PATTERN, 'Enter a valid 8-digit DIN.'),
    pan: patternMessage(values.pan, PAN_PATTERN, 'Enter a valid PAN, such as ABCDE1234F.'),
    dateOfBirth: birthDateMessage(values.dateOfBirth),
    mobileNumber: patternMessage(values.mobileNumber, PHONE_PATTERN, 'Enter a valid 10-digit mobile number.'),
    email: patternMessage(values.email, EMAIL_PATTERN, 'Enter a valid email address.'),
    residentialAddress: requiredMessage(values.residentialAddress),
  })
}

export function validateSecurityCompliance(values: SecurityCompliance): FieldErrors<SecurityCompliance> {
  return compactErrors<SecurityCompliance>({
    pepDeclaration: yesNoMessage(values.pepDeclaration),
    sanctionsDeclaration: yesNoMessage(values.sanctionsDeclaration),
    legalProceedings: yesNoMessage(values.legalProceedings),
    consent: values.consent ? undefined : 'Confirm the declaration to continue.',
  })
}

export function validateBusinessDetails(values: BusinessDetails): FieldErrors<BusinessDetails> {
  const descriptionLength = values.businessDescription.trim().length

  return compactErrors<BusinessDetails>({
    natureOfBusiness: isChoice(BUSINESS_NATURES, values.natureOfBusiness) ? undefined : 'Select a nature of business.',
    businessDescription:
      descriptionLength < DESCRIPTION_MIN_LENGTH
        ? `Describe your business in at least ${DESCRIPTION_MIN_LENGTH} characters.`
        : descriptionLength > DESCRIPTION_MAX_LENGTH
          ? `Keep the description under ${DESCRIPTION_MAX_LENGTH} characters.`
          : undefined,
    websiteUrl: websiteMessage(values.websiteUrl),
    dateOfIncorporation: pastDateMessage(values.dateOfIncorporation),
    expectedMonthlyVolume: isChoice(EXPECTED_MONTHLY_VOLUMES, values.expectedMonthlyVolume)
      ? undefined
      : 'Select an expected monthly volume.',
    employeeCount: isChoice(EMPLOYEE_COUNTS, values.employeeCount) ? undefined : 'Select an employee count.',
  })
}

export function validateKycDocuments(values: KycDocuments): FieldErrors<KycDocuments> {
  const errors: FieldErrors<KycDocuments> = {}

  for (const key of KYC_DOCUMENT_KEYS) {
    if (!values[key]) {
      errors[key] = `Upload your ${UPLOAD_DOCUMENT_LABELS[key].toLowerCase()}.`
    }
  }

  return errors
}

export function validateAgreementDocuments(values: AgreementDocuments): FieldErrors<AgreementDocuments> {
  const errors: FieldErrors<AgreementDocuments> = {}

  for (const key of AGREEMENT_DOCUMENT_KEYS) {
    if (!values[key]) {
      errors[key] = `Upload your ${UPLOAD_DOCUMENT_LABELS[key].toLowerCase()}.`
    }
  }

  return errors
}

export function validateCancelledChequeDocument(
  values: CancelledChequeDocument,
): FieldErrors<CancelledChequeDocument> {
  return values.cancelledCheque
    ? {}
    : { cancelledCheque: `Upload your ${UPLOAD_DOCUMENT_LABELS.cancelledCheque.toLowerCase()}.` }
}

export function validateAgreementDocument(values: AgreementDocument): FieldErrors<AgreementDocument> {
  return values.agreement
    ? {}
    : { agreement: `Upload your ${UPLOAD_DOCUMENT_LABELS.agreement.toLowerCase()}.` }
}

export function validateUploadFile(file: { size: number; type: string }) {
  if (!(UPLOAD_MIME_TYPES as readonly string[]).includes(file.type)) {
    return 'Upload a PDF, JPG, or PNG file.'
  }

  if (file.size === 0) {
    return 'The selected file is empty.'
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return 'File must be 4 MB or smaller.'
  }

  return undefined
}

export function isUploadDocumentKey(value: string): value is UploadDocumentKey {
  return Object.keys(UPLOAD_DOCUMENT_LABELS).includes(value)
}

export function isOwnedDocumentPathname(pathname: string, applicationId: string) {
  return pathname.startsWith(`onboarding/${applicationId}/`) && pathname.length <= 512
}

export function readText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

function readCode(formData: FormData, name: string) {
  return readText(formData, name).toUpperCase()
}

function readChoice<T extends string>(formData: FormData, name: string, options: readonly T[]): T | '' {
  const value = readText(formData, name)
  return isChoice(options, value) ? value : ''
}

function readYesNo(formData: FormData, name: string): YesNo {
  const value = readText(formData, name)
  return value === 'yes' || value === 'no' ? value : ''
}

function readOwnedPathname(formData: FormData, name: string, applicationId: string) {
  const pathname = readText(formData, name)
  return isOwnedDocumentPathname(pathname, applicationId) ? pathname : ''
}

export function readBasicInformation(formData: FormData): BasicInformation {
  return {
    fullName: readText(formData, 'fullName'),
    phoneNumber: readText(formData, 'phoneNumber'),
    gender: readChoice(formData, 'gender', GENDERS),
    dateOfBirth: readText(formData, 'dateOfBirth'),
    addressLine1: readText(formData, 'addressLine1'),
    addressLine2: readText(formData, 'addressLine2'),
  }
}

export function readCompanyInformation(formData: FormData, applicationId: string): CompanyInformation {
  const hasGstin = readYesNo(formData, 'hasGstin')

  return {
    companyType: readChoice(formData, 'companyType', COMPANY_TYPES),
    cin: readCode(formData, 'cin'),
    companyName: readText(formData, 'companyName'),
    companyEmail: readText(formData, 'companyEmail'),
    registeredAddress: readText(formData, 'registeredAddress'),
    communicationAddress: readText(formData, 'communicationAddress'),
    hasGstin,
    gstin: hasGstin === 'yes' ? readCode(formData, 'gstin') : '',
    declarationPathname:
      hasGstin === 'no' ? readOwnedPathname(formData, 'declarationPathname', applicationId) : '',
    companyPan: readCode(formData, 'companyPan'),
    udyamNumber: readCode(formData, 'udyamNumber'),
  }
}

export function readDirectorInformation(formData: FormData): DirectorInformation {
  return {
    fullName: readText(formData, 'fullName'),
    designation: readChoice(formData, 'designation', DIRECTOR_DESIGNATIONS),
    din: readText(formData, 'din'),
    pan: readCode(formData, 'pan'),
    dateOfBirth: readText(formData, 'dateOfBirth'),
    mobileNumber: readText(formData, 'mobileNumber'),
    email: readText(formData, 'email'),
    residentialAddress: readText(formData, 'residentialAddress'),
  }
}

export function readSecurityCompliance(formData: FormData): SecurityCompliance {
  return {
    pepDeclaration: readYesNo(formData, 'pepDeclaration'),
    sanctionsDeclaration: readYesNo(formData, 'sanctionsDeclaration'),
    legalProceedings: readYesNo(formData, 'legalProceedings'),
    consent: formData.get('consent') === 'true',
  }
}

export function readBusinessDetails(formData: FormData): BusinessDetails {
  return {
    natureOfBusiness: readChoice(formData, 'natureOfBusiness', BUSINESS_NATURES),
    businessDescription: readText(formData, 'businessDescription'),
    websiteUrl: readText(formData, 'websiteUrl'),
    dateOfIncorporation: readText(formData, 'dateOfIncorporation'),
    expectedMonthlyVolume: readChoice(formData, 'expectedMonthlyVolume', EXPECTED_MONTHLY_VOLUMES),
    employeeCount: readChoice(formData, 'employeeCount', EMPLOYEE_COUNTS),
  }
}

export function readKycDocuments(formData: FormData, applicationId: string): KycDocuments {
  return Object.fromEntries(
    KYC_DOCUMENT_KEYS.map((key) => [key, readOwnedPathname(formData, `${key}Pathname`, applicationId)]),
  ) as KycDocuments
}

export function readAgreementDocuments(formData: FormData, applicationId: string): AgreementDocuments {
  return Object.fromEntries(
    AGREEMENT_DOCUMENT_KEYS.map((key) => [key, readOwnedPathname(formData, `${key}Pathname`, applicationId)]),
  ) as AgreementDocuments
}

export function readCancelledChequeDocument(
  formData: FormData,
  applicationId: string,
): CancelledChequeDocument {
  return { cancelledCheque: readOwnedPathname(formData, 'cancelledChequePathname', applicationId) }
}

export function readAgreementDocument(formData: FormData, applicationId: string): AgreementDocument {
  return { agreement: readOwnedPathname(formData, 'agreementPathname', applicationId) }
}
