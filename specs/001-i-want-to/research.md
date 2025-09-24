# Research: Photo Gallery Technology Stack

**Date**: September 24, 2025  
**Feature**: Photo Gallery with Grid Display  
**Context**: Web application with file upload, grid display, fullscreen viewing

## Technology Decisions

### Backend Framework: NestJS
**Decision**: Use NestJS with TypeScript  
**Rationale**: 
- Strong TypeScript support matches frontend language
- Built-in decorators for API validation and documentation
- Modular architecture perfect for photo service + gallery service separation
- Excellent file upload handling with multer integration
- Built-in testing utilities support TDD requirements

**Alternatives considered**:
- Express.js: Too minimal, would require extensive setup
- Fastify: Good performance but less ecosystem for file handling
- Koa: Similar to Express limitations

### Frontend Framework: ReactJS  
**Decision**: React 18+ with TypeScript, Create React App or Vite  
**Rationale**:
- Component-based architecture ideal for photo grid + modal components
- Virtual DOM efficient for large photo grids
- Rich ecosystem for image handling (lazy loading, optimization)
- React Testing Library aligns with TDD approach
- Hooks provide clean state management for grid/modal interactions

**Alternatives considered**:
- Vue.js: Good but less ecosystem for image handling
- Vanilla JS: Too much boilerplate for complex grid interactions
- Angular: Overkill for this scope

### Database: SQLite
**Decision**: SQLite with TypeORM integration  
**Rationale**:
- Zero-config database perfect for local development
- File-based storage matches photo filesystem approach
- TypeORM provides type-safe queries and migrations
- Sufficient performance for photo metadata (filename, upload date, dimensions)
- Easy backup and deployment

**Alternatives considered**:
- PostgreSQL: Overkill for simple metadata storage
- File-based JSON: No query capabilities, hard to scale

### File Storage: Local Filesystem
**Decision**: Structured directory approach with UUID filenames  
**Rationale**:
- Simple and reliable for local deployments
- Direct serving through static file middleware
- Organized by upload date: /uploads/YYYY/MM/DD/uuid.ext
- Preserves original extensions for proper MIME handling

**Alternatives considered**:
- Cloud storage: Adds complexity and costs
- Database BLOB: Poor performance for large files

### Testing Strategy: TDD with Jest
**Decision**: Jest + React Testing Library + Supertest  
**Rationale**:
- Jest native to both NestJS and React ecosystems
- Supertest for API endpoint testing
- React Testing Library for user-behavior focused frontend tests
- Test-first approach as explicitly required

**Key Testing Patterns**:
- API contract tests before implementation
- Component behavior tests before UI implementation
- Integration tests for file upload flow
- E2E tests for complete user journeys

## Implementation Patterns

### Photo Upload Flow
- Multer middleware for multipart handling
- File validation (type, size) at API boundary
- UUID generation for unique filenames
- Metadata extraction and database storage
- Organized filesystem structure

### Grid Display Architecture
- Lazy loading for performance
- Responsive CSS Grid (10 column max)
- Progressive image loading
- Intersection Observer for viewport optimization

### Fullscreen Modal Pattern
- Portal-based modal for z-index control
- Keyboard event handling (ESC key)
- Click-outside detection
- Image pre-loading for smooth transitions

### Error Handling Strategy
- Global error boundaries in React
- NestJS exception filters
- User-friendly error messages
- Failed upload recovery

## Performance Considerations

### Image Optimization
- Generate thumbnails on upload
- WebP format conversion where supported
- Proper cache headers for static serving
- Progressive JPEG for large images

### Frontend Performance
- Virtual scrolling for large galleries
- Image lazy loading
- Component memoization
- Code splitting for modal components

## Security Measures

### File Upload Security
- MIME type validation
- File size limits
- Filename sanitization
- Directory traversal prevention

### Access Control
- Anonymous read access as specified
- Rate limiting for uploads
- CSRF protection
- Input sanitization

## Development Workflow

### TDD Implementation Order
1. Write API contract tests (upload, list, delete endpoints)
2. Write component unit tests (PhotoGrid, PhotoModal)
3. Implement backend services to pass API tests
4. Implement frontend components to pass unit tests
5. Integration tests for full upload-to-display flow
6. E2E tests for user journey validation

### Project Structure Standards
- Separate backend/frontend directories
- Service-based backend architecture
- Component-based frontend structure
- Shared TypeScript types package
- Consistent naming conventions

---

**Research Status**: Complete - All technology choices validated with rationale
**Next Phase**: Design data models and API contracts based on research findings
