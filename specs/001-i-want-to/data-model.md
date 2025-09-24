# Data Model: Photo Gallery System

**Feature**: Photo Gallery with Grid Display  
**Database**: SQLite with TypeORM  
**Storage**: Local filesystem + database metadata

## Core Entities

### Photo Entity
**Purpose**: Represents uploaded photo files with associated metadata  
**Storage**: Database record + filesystem file

```typescript
interface Photo {
  // Primary identification
  id: string;                    // UUID v4 primary key
  
  // File information
  filename: string;              // Original filename (sanitized)
  storedFilename: string;        // UUID-based stored filename
  filePath: string;              // Relative path from uploads root
  fileSize: number;              // File size in bytes
  mimeType: string;              // MIME type (image/jpeg, image/png, etc.)
  
  // Image metadata
  width: number;                 // Image width in pixels
  height: number;                // Image height in pixels
  aspectRatio: number;           // Calculated width/height ratio
  
  // Timestamps
  uploadedAt: Date;              // Upload timestamp (for ordering)
  createdAt: Date;               // Record creation timestamp
  updatedAt: Date;               // Record update timestamp
}
```

**Validation Rules**:
- `id`: Required, unique, UUID format
- `filename`: Required, max 255 characters, sanitized for filesystem
- `storedFilename`: Required, unique, UUID + original extension
- `filePath`: Required, follows pattern `/YYYY/MM/DD/uuid.ext`
- `fileSize`: Required, positive integer, reasonable max limit (e.g., 50MB)
- `mimeType`: Required, must be in allowed list: `image/jpeg`, `image/png`, `image/webp`, `image/gif`
- `width`, `height`: Required, positive integers, extracted from image
- `aspectRatio`: Calculated field, `width / height`
- `uploadedAt`: Required, defaults to current timestamp

**State Transitions**:
- `UPLOADING`: File being processed and validated
- `ACTIVE`: Successfully stored and available for display
- `DELETED`: Marked for deletion (soft delete option)

### Gallery Collection (Virtual Entity)
**Purpose**: Logical grouping and ordering of photos for grid display  
**Implementation**: Database query result, not stored entity

```typescript
interface GalleryView {
  photos: Photo[];               // Ordered list of photos
  totalCount: number;            // Total photos in gallery
  gridRows: PhotoRow[];          // Organized rows for display
}

interface PhotoRow {
  photos: Photo[];               // Max 10 photos per row
  rowHeight: number;             // Calculated uniform height
  aspectRatios: number[];        // Individual photo ratios
}
```

**Query Specifications**:
- **Default ordering**: `uploadedAt ASC` (oldest first per requirements)
- **Filtering**: Only `ACTIVE` photos included
- **Pagination**: Support for offset/limit if needed for performance

## Database Schema

### SQLite Table Definition
```sql
CREATE TABLE photos (
    id TEXT PRIMARY KEY,
    filename TEXT NOT NULL,
    stored_filename TEXT UNIQUE NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER NOT NULL CHECK(file_size > 0),
    mime_type TEXT NOT NULL CHECK(mime_type IN ('image/jpeg', 'image/png', 'image/webp', 'image/gif')),
    width INTEGER NOT NULL CHECK(width > 0),
    height INTEGER NOT NULL CHECK(height > 0),
    aspect_ratio REAL NOT NULL CHECK(aspect_ratio > 0),
    uploaded_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_photos_uploaded_at ON photos(uploaded_at);
CREATE INDEX idx_photos_mime_type ON photos(mime_type);
```

### TypeORM Entity Implementation
```typescript
@Entity('photos')
export class PhotoEntity {
  @PrimaryColumn('varchar', { length: 36 })
  id: string;

  @Column('varchar', { length: 255 })
  filename: string;

  @Column('varchar', { length: 255, unique: true })
  storedFilename: string;

  @Column('varchar', { length: 500 })
  filePath: string;

  @Column('integer', { unsigned: true })
  fileSize: number;

  @Column('varchar', { length: 50 })
  mimeType: string;

  @Column('integer', { unsigned: true })
  width: number;

  @Column('integer', { unsigned: true })
  height: number;

  @Column('decimal', { precision: 10, scale: 4 })
  aspectRatio: number;

  @Column('datetime')
  uploadedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  calculateAspectRatio() {
    this.aspectRatio = this.width / this.height;
  }
}
```

## File System Structure

### Directory Organization
```
uploads/
├── 2025/
│   ├── 09/
│   │   ├── 24/
│   │   │   ├── a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg
│   │   │   ├── b2c3d4e5-f6g7-8901-bcde-f23456789012.png
│   │   │   └── ...
│   │   └── 25/
│   │       └── ...
│   └── 10/
│       └── ...
└── thumbnails/ (future enhancement)
    └── 2025/
        └── ...
```

**Path Generation Rules**:
- Base path: `uploads/YYYY/MM/DD/`
- Filename: `${uuid}.${originalExtension}`
- Automatic directory creation on upload
- Thumbnails in parallel structure (future)

## Business Rules & Constraints

### Upload Constraints
- **File types**: JPEG, PNG, WebP, GIF only
- **File size**: Reasonable limit (50MB default, configurable)
- **Duplicates**: Prevented by comparing file hash or metadata
- **Filename sanitization**: Remove unsafe characters, preserve extension

### Grid Display Rules
- **Row organization**: Maximum 10 photos per row
- **Ordering**: Chronological by upload time (oldest first)
- **Scaling**: Proportional to maintain aspect ratios
- **Row height**: Calculated to fit photos uniformly

### Deletion Rules
- **Access**: Anonymous users can delete any photo (per requirements)
- **Process**: Immediate removal from database and filesystem
- **Cleanup**: Orphaned files cleaned up by scheduled task

## Data Access Patterns

### Primary Queries
1. **Get all photos for gallery**: `SELECT * FROM photos ORDER BY uploaded_at ASC`
2. **Get single photo by ID**: `SELECT * FROM photos WHERE id = ?`
3. **Check duplicate by filename**: `SELECT id FROM photos WHERE filename = ?`
4. **Delete photo**: `DELETE FROM photos WHERE id = ?`

### Performance Considerations
- **Index on uploaded_at**: Optimizes gallery loading
- **Index on mime_type**: Supports filtering by image type
- **Batch inserts**: For multiple file uploads
- **Connection pooling**: TypeORM configuration

---

**Model Status**: Complete - Ready for API contract generation  
**Dependencies**: TypeORM entities, SQLite database, file system structure  
**Next Step**: Generate OpenAPI contracts based on data model
