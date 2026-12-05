import { v2 as cloudinary } from 'cloudinary'

export type CloudinaryDocumentMetadata = {
  resource_type: string
  format: string
}

export function isCloudinaryDocumentMetadata(value: unknown): value is CloudinaryDocumentMetadata {
  if (!value || typeof value !== 'object') {
    return false
  }

  const metadata = value as Partial<CloudinaryDocumentMetadata>

  return (
    typeof metadata.resource_type === 'string' &&
    ['image', 'raw', 'video', 'auto'].includes(metadata.resource_type) &&
    typeof metadata.format === 'string' &&
    /^[a-z0-9]{1,10}$/i.test(metadata.format)
  )
}

export function createAuthenticatedDocumentPreviewUrl(
  publicId: string,
  metadata: CloudinaryDocumentMetadata,
) {
  return cloudinary.utils.private_download_url(publicId, metadata.format, {
    resource_type: metadata.resource_type,
    type: 'authenticated',
    expires_at: Math.floor(Date.now() / 1000) + 300,
    attachment: false,
  })
}
