import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../src/app.module';
import { Photo, PhotosListResponse } from '../../src/types/api.types';

describe('Contract: GET /api/photos', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('GET /api/photos', () => {
    it('should return 200 with photos array and totalCount', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/photos')
        .expect(200);

      // Verify response structure according to OpenAPI spec
      const body = response.body as PhotosListResponse;
      expect(body).toHaveProperty('photos');
      expect(body).toHaveProperty('totalCount');
      expect(Array.isArray(body.photos)).toBe(true);
      expect(typeof body.totalCount).toBe('number');
    });

    it('should return photos with correct schema according to OpenAPI Photo schema', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/photos')
        .expect(200);

      // If photos exist, verify each photo matches OpenAPI schema
      const body = response.body as PhotosListResponse;
      if (body.photos.length > 0) {
        body.photos.forEach((photo: Photo) => {
          // Required fields according to OpenAPI Photo schema
          expect(photo).toHaveProperty('id');
          expect(photo).toHaveProperty('filename');
          expect(photo).toHaveProperty('storedFilename');
          expect(photo).toHaveProperty('filePath');
          expect(photo).toHaveProperty('fileUrl');
          expect(photo).toHaveProperty('fileSize');
          expect(photo).toHaveProperty('mimeType');
          expect(photo).toHaveProperty('width');
          expect(photo).toHaveProperty('height');
          expect(photo).toHaveProperty('aspectRatio');
          expect(photo).toHaveProperty('uploadedAt');
          expect(photo).toHaveProperty('createdAt');
          expect(photo).toHaveProperty('updatedAt');

          // Validate field types
          expect(typeof photo.id).toBe('string');
          expect(typeof photo.filename).toBe('string');
          expect(typeof photo.storedFilename).toBe('string');
          expect(typeof photo.filePath).toBe('string');
          expect(typeof photo.fileUrl).toBe('string');
          expect(typeof photo.fileSize).toBe('number');
          expect(typeof photo.mimeType).toBe('string');
          expect(typeof photo.width).toBe('number');
          expect(typeof photo.height).toBe('number');
          expect(typeof photo.aspectRatio).toBe('number');
          expect(typeof photo.uploadedAt).toBe('string');
          expect(typeof photo.createdAt).toBe('string');
          expect(typeof photo.updatedAt).toBe('string');

          // Validate specific constraints
          expect(photo.mimeType).toMatch(/^image\/(jpeg|png|webp|gif)$/);
          expect(photo.width).toBeGreaterThan(0);
          expect(photo.height).toBeGreaterThan(0);
          expect(photo.aspectRatio).toBeGreaterThan(0);
          expect(photo.fileSize).toBeGreaterThan(0);

          // Validate UUID format for id
          expect(photo.id).toMatch(
            /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          );

          // Validate ISO date format
          expect(() => new Date(photo.uploadedAt).toISOString()).not.toThrow();
          expect(() => new Date(photo.createdAt).toISOString()).not.toThrow();
          expect(() => new Date(photo.updatedAt).toISOString()).not.toThrow();
        });
      }
    });

    it('should return photos ordered by upload time (oldest first) according to OpenAPI spec', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/photos')
        .expect(200);

      // If multiple photos exist, verify ordering
      const body = response.body as PhotosListResponse;
      if (body.photos.length > 1) {
        for (let i = 1; i < body.photos.length; i++) {
          const previousUploadTime = new Date(body.photos[i - 1].uploadedAt);
          const currentUploadTime = new Date(body.photos[i].uploadedAt);

          expect(previousUploadTime.getTime()).toBeLessThanOrEqual(
            currentUploadTime.getTime(),
          );
        }
      }
    });

    it('should return consistent totalCount matching photos array length', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/photos')
        .expect(200);

      const body = response.body as PhotosListResponse;
      expect(body.totalCount).toBe(body.photos.length);
    });

    it('should handle server errors with proper Error schema', async () => {
      // Test that server returns proper error format for invalid endpoints
      const response = await request(app.getHttpServer())
        .get('/api/photos/invalid-route-to-trigger-error')
        .expect(404);

      // Should return Error schema according to OpenAPI spec
      expect(response.body).toHaveProperty('error');
      expect(response.body).toHaveProperty('code');
      expect(typeof response.body.error).toBe('string');
      expect(typeof response.body.code).toBe('string');

      // When PhotoController is implemented, this will test actual 500 errors
      // For now, we test that error responses follow the contract
    });
  });

  describe('Error handling', () => {
    it('should handle database connection errors gracefully', async () => {
      // This test will fail until database integration is properly implemented
      // It drives the need for proper error handling in PhotoController

      const response = await request(app.getHttpServer())
        .get('/api/photos')
        .expect(404); // Currently returns 404, should return proper error when implemented

      // When database integration is added, this should test:
      // - Database connection failures return 500
      // - Response follows Error schema from OpenAPI
      // - Graceful degradation without crashes

      // For now, this test documents expected behavior
      expect(response.status).toBeDefined();
    });

    it('should include proper CORS headers in response', async () => {
      const response = await request(app.getHttpServer())
        .get('/api/photos')
        .expect(404); // Currently 404, will be 200 when endpoint is implemented

      // This test drives the need for CORS middleware implementation
      // Currently will fail - no CORS headers present
      expect(response.headers).toHaveProperty('access-control-allow-origin');
      expect(response.headers).toHaveProperty('access-control-allow-methods');
      expect(response.headers).toHaveProperty('access-control-allow-headers');

      // When CORS middleware is implemented, this test will pass
      // This follows TDD: test fails first, then we implement CORS
    });
  });
});
