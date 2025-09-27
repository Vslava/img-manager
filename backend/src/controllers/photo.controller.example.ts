import { Controller, Get, Post, Delete, Param, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { PhotosListResponse, Photo, PhotoUploadResponse } from '../types/api.types';

/**
 * Example PhotoController showing how API types from OpenAPI contract
 * are used to ensure type safety between contract and implementation
 */
@Controller('api/photos')
export class PhotoController {
  
  /**
   * GET /api/photos
   * Returns photos list matching OpenAPI contract
   */
  @Get()
  async getPhotos(): Promise<PhotosListResponse> {
    // Implementation will use PhotoService to fetch data
    // Return type enforces OpenAPI contract compliance
    
    const photos: Photo[] = []; // Will be populated by PhotoService
    const totalCount = photos.length;
    
    return {
      photos,
      totalCount
    };
  }

  /**
   * POST /api/photos
   * Upload photos with type-safe response
   */
  @Post()
  @UseInterceptors(FilesInterceptor('files'))
  async uploadPhotos(@UploadedFiles() files: Express.Multer.File[]): Promise<PhotoUploadResponse> {
    // Implementation will process files and return typed response
    
    const uploaded: Photo[] = []; // Will be populated after processing
    const failed: Array<{filename: string, error: string}> = [];
    
    return {
      uploaded,
      failed
    };
  }

  /**
   * GET /api/photos/:id
   * Get single photo with type enforcement
   */
  @Get(':id')
  async getPhotoById(@Param('id') id: string): Promise<Photo> {
    // Return type ensures response matches OpenAPI Photo schema
    // Implementation will use PhotoService to fetch by ID
    throw new Error('Not implemented yet - will return Photo type');
  }

  /**
   * DELETE /api/photos/:id
   * Delete photo with void return (204 status)
   */
  @Delete(':id')
  async deletePhoto(@Param('id') id: string): Promise<void> {
    // Implementation will delete photo
    // Void return matches OpenAPI 204 response
    throw new Error('Not implemented yet');
  }
}

/*
Key Benefits of using shared API types:

1. **Contract Compliance**: TypeScript compiler ensures return types match OpenAPI schema
2. **Refactoring Safety**: Changes to API structure propagate through type system  
3. **IDE Support**: Full autocomplete and type checking
4. **Test Consistency**: Same types used in tests and implementation
5. **Documentation**: Types serve as living documentation of API contract

Example usage in PhotoService:
- async findAll(): Promise<Photo[]>
- async create(photoData: Partial<Photo>): Promise<Photo>
- async findById(id: string): Promise<Photo | null>

Example usage in PhotoEntity (TypeORM):
- Can implement Photo interface or extend it
- Ensures database model matches API contract
*/
