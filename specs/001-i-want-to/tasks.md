# Tasks: Photo Gallery with Grid Display

**Input**: Design documents from `/specs/001-i-want-to/`  
**Prerequisites**: research.md, data-model.md, contracts/, quickstart.md  
**Tech Stack**: NestJS + React 18+ + TypeScript + SQLite + TypeORM

## Execution Flow (main)
```
1. Load research.md → Extract: NestJS, React 18+, SQLite, TDD approach
2. Load data-model.md → Extract: Photo entity, database schema  
3. Load contracts/ → Extract: 5 API endpoints, Photo/Error schemas
4. Load quickstart.md → Extract: 4 user test scenarios
5. Generate tasks by category:
   → Setup: project init, dependencies, database setup
   → Tests: 5 contract tests, 4 integration tests (TDD)
   → Core: Photo entity, service, controller, file serving
   → Integration: TypeORM, multer, CORS, error handling
   → Polish: unit tests, performance, cleanup
6. Apply parallel execution [P] for independent files
7. Order by dependencies: Setup → Tests → Core → Integration → Polish
8. Validate: All endpoints tested, all entities modeled
```

## Format: `[ID] [P?] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- Include exact file paths in descriptions

## Path Conventions
- **Backend**: `backend/src/`, `backend/test/`
- **Frontend**: `frontend/src/`, `frontend/test/`  
- **Database**: SQLite file at `./data/gallery.db` (relative to backend directory)

## Test Generation Requirements (MANDATORY)
- **Contract-First Testing**: All tests MUST use shared API types from OpenAPI contracts
- **No Local Interfaces**: Never define test-specific types when API contracts exist
- **Type Safety**: All response assertions must use typed interfaces (`as PhotosListResponse`)
- **Shared Types Location**: Backend uses `src/types/api.types.ts`, Frontend uses `src/types/api.ts`
- **Implementation Order**: 1) OpenAPI Contract → 2) Shared Types → 3) Failing Tests → 4) Implementation
- **Test Type Separation**: Contract (schema validation) ≠ Integration (component interaction) ≠ E2E (user workflows)

## Technical Debt Management (MANDATORY)
- **No Hidden TODOs**: Never use "TODO:", "FIXME:", "When X is implemented..." comments in code
- **Tracked Tasks Only**: All technical debt MUST be tracked as concrete tasks (TXXXX format)
- **Task References**: Code comments MUST reference specific tasks ("See T043: Description")
- **Dependencies**: Tasks MUST specify dependencies and context for proper scheduling
- **Phase Planning**: Technical debt organized into phases with clear priorities
- **Rule Reference**: See `.cursor/rules/technical-debt-management.mdc` for detailed guidelines

## Phase 3.1: Setup
- [x] T001 Create monorepo structure with backend/ and frontend/ directories
- [x] T002 [P] Initialize NestJS project with TypeScript in backend/
- [x] T003 [P] Initialize React project with TypeScript in frontend/
- [x] T004 [P] Configure TypeORM with SQLite in backend/src/config/database.config.ts
- [x] T005 [P] Configure ESLint and Prettier for backend/
- [x] T006 [P] Configure ESLint and Prettier for frontend/

## Phase 3.2: Tests First (TDD) ⚠️ MUST COMPLETE BEFORE 3.3
**CRITICAL: These tests MUST be written and MUST FAIL before ANY implementation**
- [x] T007 [P] Contract test GET /api/photos in backend/test/contract/photos-get.spec.ts
- [ ] T008 [P] Contract test POST /api/photos in backend/test/contract/photos-post.spec.ts  
- [ ] T009 [P] Contract test GET /api/photos/{id} in backend/test/contract/photos-get-by-id.spec.ts
- [ ] T010 [P] Contract test DELETE /api/photos/{id} in backend/test/contract/photos-delete.spec.ts
- [ ] T011 [P] Contract test GET /api/uploads/{year}/{month}/{day}/{filename} in backend/test/contract/static-files.spec.ts
- [ ] T012 [P] Integration test photo upload flow in backend/test/integration/upload-flow.spec.ts
- [ ] T013 [P] Integration test grid display in frontend/src/components/PhotoGrid/PhotoGrid.test.tsx
- [ ] T014 [P] Integration test fullscreen view and error handling in frontend/src/components/PhotoModal/PhotoModal.test.tsx
- [ ] T015 [P] Integration test photo deletion in frontend/src/components/PhotoGrid/PhotoGrid.delete.test.tsx

## Phase 3.3: Core Implementation (ONLY after tests are failing)
- [x] T015.0 [P] Create shared API types from OpenAPI schema in backend/src/types/api.types.ts
- [ ] T015.1 [P] Generate TypeScript interfaces from OpenAPI schema in frontend/src/types/api.ts
- [ ] T016 [P] Photo entity implementing Photo interface with TypeORM decorators in backend/src/entities/Photo.entity.ts
- [ ] T017 [P] Photo repository interface in backend/src/repositories/photo.repository.ts
- [ ] T018 PhotoService CRUD operations in backend/src/services/photo.service.ts
- [ ] T019 [P] File validation utilities in backend/src/utils/file-validation.utils.ts
- [ ] T020 [P] Image metadata extraction in backend/src/utils/image-metadata.utils.ts
- [ ] T021 PhotoController with multer integration in backend/src/controllers/photo.controller.ts
- [ ] T022 Static file serving middleware in backend/src/middleware/static-files.middleware.ts
- [ ] T023 [P] PhotoGrid React component in frontend/src/components/PhotoGrid/PhotoGrid.tsx
- [ ] T024 [P] PhotoModal React component with error handling for load failures in frontend/src/components/PhotoModal/PhotoModal.tsx
- [ ] T025 [P] FileUpload React component in frontend/src/components/FileUpload/FileUpload.tsx
- [ ] T026 [P] API client service in frontend/src/services/api.service.ts
- [ ] T026.1 [P] CSS Grid proportional scaling styles with extreme aspect ratio handling in frontend/src/components/PhotoGrid/PhotoGrid.module.css

## Phase 3.4: Integration
- [ ] T027 Database migration for photos table with fileUrl field in backend/src/migrations/001-create-photos.ts
- [ ] T028 Multer configuration for file uploads in backend/src/config/multer.config.ts  
- [ ] T029 Global exception filter in backend/src/filters/global-exception.filter.ts
- [ ] T030 CORS and security middleware in backend/src/main.ts
- [ ] T031 Request logging middleware in backend/src/middleware/logging.middleware.ts
- [ ] T032 React app integration with API in frontend/src/App.tsx
- [ ] T033 Environment configuration for both projects

## Phase 3.5: Polish  
- [ ] T034 [P] Unit tests for PhotoService in backend/test/unit/photo.service.spec.ts
- [ ] T035 [P] Unit tests for file utilities in backend/test/unit/file-utils.spec.ts
- [ ] T036 [P] Unit tests for PhotoGrid component in frontend/src/components/PhotoGrid/PhotoGrid.unit.test.tsx
- [ ] T037 [P] Unit tests for PhotoModal component in frontend/src/components/PhotoModal/PhotoModal.unit.test.tsx
- [ ] T038 Performance tests for upload handling in backend/test/performance/upload-performance.spec.ts
- [ ] T039 Performance tests for grid rendering in frontend/src/components/PhotoGrid/PhotoGrid.performance.test.tsx  
- [ ] T040 [P] API documentation generation from OpenAPI in backend/docs/
- [ ] T041 Code cleanup and remove duplication
- [ ] T042 Run quickstart.md manual testing scenarios

## Phase 3.6: Test Improvements (AFTER Phase 3.4 Integration)
- [ ] T043 Enhance contract test error handling simulation in backend/test/contract/photos-get.spec.ts (depends on T021+T029)
- [ ] T044 Add database connection failure testing in contract tests (depends on T027)
- [ ] T045 Verify CORS headers in contract tests (depends on T030)
- [ ] T046 Add 500 error response schema validation (depends on T021+T029)

## Dependencies
- Setup (T001-T006) before all other phases
- Tests (T007-T015) before implementation (T015.1-T026.1)
- T015.1 (TypeScript types generation) blocks T023, T024, T025, T026 (frontend components using API types)
- T016 (Photo entity) blocks T017, T018, T027
- T018 (PhotoService) blocks T021 (PhotoController)  
- T021 (PhotoController) blocks T030 (main.ts integration)
- T023 (PhotoGrid component) blocks T026.1 (CSS Grid styles)
- T027 (migration) blocks T033 (environment setup)
- Core implementation (T015.1-T026.1) before integration (T027-T033)
- Integration (T027-T033) before polish (T034-T042)
- Test improvements (T043-T046) after integration (T027-T033) is complete

## Parallel Example
```bash
# Launch T007-T011 contract tests together:
Task: "Contract test GET /api/photos in backend/test/contract/photos-get.spec.ts"  
Task: "Contract test POST /api/photos in backend/test/contract/photos-post.spec.ts"
Task: "Contract test GET /api/photos/{id} in backend/test/contract/photos-get-by-id.spec.ts"
Task: "Contract test DELETE /api/photos/{id} in backend/test/contract/photos-delete.spec.ts"
Task: "Contract test GET /api/uploads/{year}/{month}/{day}/{filename} in backend/test/contract/static-files.spec.ts"

# Launch T016, T017, T019, T020 entity/utils together:
Task: "Photo entity with TypeORM decorators in backend/src/entities/Photo.entity.ts"
Task: "Photo repository interface in backend/src/repositories/photo.repository.ts"  
Task: "File validation utilities in backend/src/utils/file-validation.utils.ts"
Task: "Image metadata extraction in backend/src/utils/image-metadata.utils.ts"
```

## Notes
- [P] tasks = different files, no dependencies
- TDD approach: All tests must fail before implementation
- Commit after each task completion
- File uploads limited to 50MB per research.md
- SQLite database with TypeORM for development simplicity
- Grid displays max 10 photos per row per data-model.md
- T026.1 implements proportional scaling CSS per FR-003 requirement with extreme aspect ratio constraints per FR-015
- T015.1 eliminates TypeScript/OpenAPI duplication via automated code generation

## Task Generation Rules
*Applied during analysis*

1. **From Contracts** (openapi.yaml):
   - 5 endpoints → 5 contract test tasks [P]
   - Each endpoint → implementation in PhotoController
   
2. **From Data Model**:
   - Photo entity → TypeORM entity task [P]
   - Database operations → PhotoService task
   - Migration → database migration task
   
3. **From User Stories** (quickstart.md):
   - 4 test scenarios → 4 integration test tasks [P]
   - Frontend components based on user interactions

4. **From Research** (tech stack):
   - NestJS + React 18+ → separate project setup tasks [P]
   - TypeScript + linting → configuration tasks [P]
   - SQLite + TypeORM → database setup tasks

## Validation Checklist
*GATE: All requirements covered*

- [x] All 5 API contracts have corresponding test tasks
- [x] Photo entity has model creation task  
- [x] All contract tests come before implementation
- [x] Parallel tasks are truly independent (different files)
- [x] Each task specifies exact file path
- [x] No [P] task modifies same file as another [P] task
- [x] TDD approach enforced (tests before implementation)
- [x] All quickstart scenarios covered with integration tests
