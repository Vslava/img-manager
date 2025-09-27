/**
 * TypeScript types generated from OpenAPI specification
 * These types ensure consistency between API contract and implementation
 */

export interface Photo {
  id: string;
  filename: string;
  storedFilename: string;
  filePath: string;
  fileUrl: string;
  fileSize: number;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
  width: number;
  height: number;
  aspectRatio: number;
  uploadedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PhotosListResponse {
  photos: Photo[];
  totalCount: number;
}

export interface PhotoUploadResponse {
  uploaded: Photo[];
  failed: Array<{
    filename: string;
    error: string;
  }>;
}

export interface ApiError {
  error: string;
  code: string;
  details?: Record<string, any>;
}
