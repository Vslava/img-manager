# API Contracts

This directory contains the API contract specifications for the Photo Gallery system.

## Files

- **`openapi.yaml`**: Complete OpenAPI 3.0 specification for all API endpoints
- **Contract tests**: Generated test files to validate API implementation

## API Overview

### Core Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/photos` | GET | Retrieve all photos for gallery display |
| `/api/photos` | POST | Upload multiple photo files |
| `/api/photos/{id}` | GET | Get single photo metadata |
| `/api/photos/{id}` | DELETE | Delete photo from gallery |
| `/api/uploads/{year}/{month}/{day}/{filename}` | GET | Serve static photo files |

### Request/Response Flow

1. **Upload Flow**: `POST /api/photos` with multipart form data
2. **Gallery Display**: `GET /api/photos` returns ordered photo list
3. **Fullscreen View**: Use `fileUrl` from photo object
4. **Delete Action**: `DELETE /api/photos/{id}` removes photo

### Data Model

All endpoints work with the `Photo` schema containing:
- Unique identification (UUID)
- File information (name, path, size, type)
- Image metadata (dimensions, aspect ratio)
- Timestamps (upload, creation, update)

### Error Handling

Standardized error responses with:
- Human-readable error messages
- Specific error codes
- Additional context in details object

### Testing Strategy

Contract tests validate:
- Request/response schemas match specification
- Status codes are correct
- Error handling follows standards
- File upload/download functionality

---

**Status**: Ready for implementation  
**Next Step**: Generate contract test files from OpenAPI specification
