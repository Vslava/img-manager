# Quickstart Guide: Photo Gallery System

**Feature**: Photo Gallery with Grid Display  
**Architecture**: NestJS backend + React 18+ frontend  
**Database**: SQLite + Local filesystem

## Prerequisites

- Node.js 18+ and npm
- Git
- Modern browser (Chrome, Firefox, Safari, Edge)
- Basic knowledge of TypeScript/JavaScript

## Quick Setup (5 minutes)

### 1. Clone and Install
```bash
# Clone repository
git clone <repository-url>
cd img-manager

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install
```

### 2. Environment Setup
```bash
# Backend environment (backend/.env)
NODE_ENV=development
PORT=3000
DB_PATH=./data/gallery.db
UPLOADS_PATH=./uploads
MAX_FILE_SIZE=52428800  # 50MB in bytes

# Frontend environment (frontend/.env)
REACT_APP_API_URL=http://localhost:3000/api
```

### 3. Initialize Database
```bash
# From backend directory
npm run db:migrate
# Creates SQLite database with photo schema
```

### 4. Start Development Servers
```bash
# Terminal 1: Backend (from backend/)
npm run start:dev
# Starts NestJS server on http://localhost:3000

# Terminal 2: Frontend (from frontend/)  
npm start
# Starts React dev server on http://localhost:3001
```

### 5. Verify Installation
Open browser to `http://localhost:3001` and verify:
- ✅ Gallery page loads with empty state
- ✅ Upload area is visible and responsive
- ✅ No console errors

## User Journey Testing

### Test Scenario 1: Photo Upload
1. **Prepare test images**: Use 3-5 photos (JPEG/PNG, various sizes)
2. **Navigate**: Go to `http://localhost:3001`
3. **Upload via drag & drop**: 
   - Drag photos to upload area
   - Verify upload progress indicators
   - Wait for completion confirmation
4. **Expected result**: Photos appear in grid layout

### Test Scenario 2: Grid Display
1. **Verify grid layout**:
   - Maximum 10 photos per row
   - Photos scaled proportionally
   - Older photos appear first (left to right, top to bottom)
2. **Test responsiveness**:
   - Resize browser window
   - Verify grid adapts to screen size
   - Check mobile breakpoints

### Test Scenario 3: Fullscreen View
1. **Click any photo** in grid
2. **Verify fullscreen behavior**:
   - Photo displays centered and enlarged
   - Background dimmed/overlayed
   - Navigation controls visible
3. **Test close methods**:
   - Click close button (X)
   - Press ESC key
   - Click outside photo area
4. **Expected result**: Return to grid view

### Test Scenario 4: Photo Deletion
1. **Select photo** to delete (hover/right-click menu)
2. **Confirm deletion** action
3. **Verify removal**:
   - Photo disappears from grid immediately
   - Grid reflows to fill gap
   - File removed from local filesystem storage

## API Testing

### Manual API Tests
```bash
# Test photo upload
curl -X POST \
  http://localhost:3000/api/photos \
  -F "files=@/path/to/photo1.jpg" \
  -F "files=@/path/to/photo2.png"

# Test gallery retrieval
curl http://localhost:3000/api/photos

# Test single photo
curl http://localhost:3000/api/photos/{photo-id}

# Test file serving
curl http://localhost:3000/api/uploads/2025/09/24/photo-uuid.jpg

# Test photo deletion
curl -X DELETE http://localhost:3000/api/photos/{photo-id}
```

### Expected API Responses
- **Upload success**: `201` with uploaded photo objects
- **Gallery list**: `200` with photos array ordered by uploadedAt
- **Single photo**: `200` with complete photo metadata
- **File serving**: `200` with image binary data
- **Delete success**: `204` with no content

## Automated Testing

### Run Test Suites
```bash
# Backend unit tests
cd backend
npm test

# Backend integration tests  
npm run test:e2e

# Frontend component tests
cd frontend
npm test

# Full system test (both servers running)
npm run test:system
```

### Test Coverage Targets
- ✅ API contract tests: All endpoints covered
- ✅ Unit tests: Services, components, utilities
- ✅ Integration tests: Upload flow, database operations
- ✅ E2E tests: Complete user journeys

## Performance Benchmarks

### Expected Performance
*Note: Performance targets are for local development environment. Internet upload speeds depend on connection bandwidth.*

- **Photo upload**: < 2s for 10MB file on local network (application processing time only)
- **Grid loading**: < 500ms for 100 photos (UI rendering time)
- **Fullscreen display**: < 200ms transition time (modal display)
- **Grid responsiveness**: 60fps smooth scrolling (client-side performance)

### Load Testing
```bash
# Upload performance test
npm run test:upload-load

# Grid display performance  
npm run test:grid-performance

# Memory usage monitoring
npm run test:memory-profile
```

## Troubleshooting

### Common Issues

**Upload fails with "File too large"**
- Check MAX_FILE_SIZE in backend/.env
- Verify available disk space
- Test with smaller files first

**Grid photos not displaying**
- Check uploads directory permissions
- Verify static file serving configuration
- Check browser network tab for 404s

**Database connection errors**
- Ensure data directory exists and is writable
- Run database migrations: `npm run db:migrate`
- Check SQLite file permissions

**Frontend API connection fails**
- Verify backend server is running on port 3000
- Check REACT_APP_API_URL in frontend/.env
- Test API endpoints directly with curl

### Development Tools

**Useful Development Commands**
```bash
# Reset database (clears all photos)
npm run db:reset

# Clear upload directory
npm run uploads:clear

# Generate sample data
npm run db:seed

# View database contents
npm run db:inspect
```

**Browser DevTools**
- Network tab: Monitor API calls and file uploads
- Console: Check for JavaScript errors
- Application tab: Inspect local storage usage
- Performance tab: Profile rendering performance

## Next Steps

After successful quickstart:

1. **Review Architecture**: Study data-model.md and research.md
2. **Examine Contracts**: Review API specifications in contracts/
3. **Run Full Test Suite**: Ensure all automated tests pass
4. **Customize Configuration**: Adjust limits and settings as needed
5. **Deploy Preparation**: Review deployment checklist

---

**Quickstart Status**: Complete functional verification  
**Time Required**: ~10 minutes setup + testing  
**Next Phase**: Development task execution following TDD approach
