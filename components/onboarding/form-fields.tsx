'use client'

import { ChevronDown, Eye } from 'lucide-react'
import { useId, useState, type ChangeEvent, type ComponentProps, type ReactNode } from 'react'
import { uploadOnboardingDocument } from '@/app/actions/onboarding'
import {
  UPLOAD_ACCEPT,
  UPLOAD_HINT,
  type UploadDocumentKey,
  validateUploadFile,
} from '@/lib/onboarding'
import { cn } from '@/lib/utils'

const fieldClassName =
  'h-11 w-full rounded-lg border border-border bg-card px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50'

export const YES_NO_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
] as const

function errorIdFor(id: string) {
  return `${id}-error`
}

function describedBy(id: string, error?: string) {
  return error ? errorIdFor(id) : undefined
}

type FieldShellProps = {
  id: string
  label: string
  error?: string
  children: ReactNode
}

function FieldShell({ id, label, error, children }: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label} <span className="text-destructive">*</span>
      </label>
      {children}
      {error && (
        <p id={errorIdFor(id)} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

type TextFieldProps = ComponentProps<'input'> & {
  id: string
  label: string
  error?: string
}

export function TextField({ id, label, error, className, ...inputProps }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <input
        id={id}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error)}
        className={cn(fieldClassName, className)}
        {...inputProps}
      />
    </FieldShell>
  )
}

type TextAreaFieldProps = ComponentProps<'textarea'> & {
  id: string
  label: string
  error?: string
}

export function TextAreaField({ id, label, error, className, ...textareaProps }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <textarea
        id={id}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error)}
        className={cn(
          'min-h-32 w-full resize-y rounded-xl border border-border bg-card px-3 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
          className,
        )}
        {...textareaProps}
      />
    </FieldShell>
  )
}

type SelectFieldProps<T extends string> = {
  id: string
  name: string
  label: string
  value: T | ''
  options: readonly T[]
  placeholder: string
  error?: string
  onChange: (value: T) => void
  onBlur?: () => void
}

export function SelectField<T extends string>({
  id,
  name,
  label,
  value,
  options,
  placeholder,
  error,
  onChange,
  onBlur,
}: SelectFieldProps<T>) {
  return (
    <FieldShell id={id} label={label} error={error}>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          required
          onChange={(event) => onChange(event.target.value as T)}
          onBlur={onBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error)}
          className={cn(fieldClassName, 'appearance-none pr-10')}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </FieldShell>
  )
}

type ChoiceCardGroupProps<T extends string> = {
  legend: string
  name: string
  options: readonly { value: T; label: string }[]
  value: T | ''
  error?: string
  onChange: (value: T) => void
  onBlur?: () => void
}

export function ChoiceCardGroup<T extends string>({
  legend,
  name,
  options,
  value,
  error,
  onChange,
  onBlur,
}: ChoiceCardGroupProps<T>) {
  return (
    <fieldset
      className="flex flex-col gap-3"
      onBlur={onBlur}
      aria-describedby={error ? errorIdFor(name) : undefined}
    >
      <legend className="text-sm font-medium text-foreground">
        {legend} <span className="text-destructive">*</span>
      </legend>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isChecked = value === option.value

          return (
            <label
              key={option.value}
              className={cn(
                'flex min-w-28 cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors',
                isChecked
                  ? 'border-brand bg-brand/10 text-foreground'
                  : 'border-border text-muted-foreground hover:border-brand',
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isChecked}
                onChange={() => onChange(option.value)}
                className="size-4 accent-brand"
              />
              {option.label}
            </label>
          )
        })}
      </div>
      {error && (
        <p id={errorIdFor(name)} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </fieldset>
  )
}

type DocumentUploadFieldProps = {
  applicationId: string
  documentKey: UploadDocumentKey
  name: string
  label: string
  uploadLabel?: string
  value: string
  initialPreviewUrl?: string
  error?: string
  onUploaded: (pathname: string) => void
}

export function DocumentUploadField({
  applicationId,
  documentKey,
  name,
  label,
  uploadLabel = 'Choose File',
  value,
  initialPreviewUrl,
  error,
  onUploaded,
}: DocumentUploadFieldProps) {
  const inputId = useId()
  const [fileName, setFileName] = useState('')
  const [previewUrl, setPreviewUrl] = useState(initialPreviewUrl ?? '')
  const [uploadMessage, setUploadMessage] = useState('')
  const [isUploading, setIsUploading] = useState(false)

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.target
    const file = input.files?.[0]

    if (!file) {
      return
    }

    const problem = validateUploadFile(file)

    if (problem) {
      input.value = ''
      setUploadMessage(problem)
      return
    }

    setIsUploading(true)
    setUploadMessage('')

    const formData = new FormData()
    formData.set('applicationId', applicationId)
    formData.set('documentKey', documentKey)
    formData.set('document', file)

    const result = await uploadOnboardingDocument(formData)

    setIsUploading(false)
    input.value = ''

    if (result.status === 'error') {
      setUploadMessage(result.message)
      return
    }

    setFileName(result.fileName)
    setPreviewUrl(result.previewUrl)
    onUploaded(result.pathname)
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-medium text-foreground">
        {label} <span className="text-destructive">*</span>
      </p>
      <input type="hidden" name={name} value={value} />
      <div className="flex flex-wrap items-center gap-3">
        <input
          id={inputId}
          type="file"
          accept={UPLOAD_ACCEPT}
          disabled={isUploading}
          onChange={handleFileChange}
          className="peer sr-only"
        />
        <label
          htmlFor={inputId}
          className="cursor-pointer rounded-lg border border-brand px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand/10 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
        >
          {isUploading ? 'Uploading...' : value ? 'Replace File' : uploadLabel}
        </label>
        {value && previewUrl && (
          <a
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${label}`}
            title="View file"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-brand hover:text-brand focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Eye aria-hidden="true" className="size-4" />
          </a>
        )}
        <span className="min-w-0 truncate text-sm text-muted-foreground">
          {fileName || (value ? 'File uploaded' : 'No file selected')}
        </span>
      </div>
      {uploadMessage && (
        <p role="alert" className="text-sm text-destructive">
          {uploadMessage}
        </p>
      )}
      {error && <p className="text-sm text-destructive">{error}</p>}
      {!uploadMessage && !error && <p className="text-xs text-muted-foreground">{UPLOAD_HINT}</p>}
    </div>
  )
}
