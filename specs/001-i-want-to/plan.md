
# Implementation Plan: Photo Gallery with Grid Display

**Branch**: `001-i-want-to` | **Date**: September 24, 2025 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/home/slavav/Projects/ai/img-manager/specs/001-i-want-to/spec.md`

## Execution Flow (/plan command scope)
```
1. Load feature spec from Input path
   → If not found: ERROR "No feature spec at {path}"
2. Fill Technical Context (scan for NEEDS CLARIFICATION)
   → Detect Project Type from context (web=frontend+backend, mobile=app+api)
   → Set Structure Decision based on project type
3. Fill the Constitution Check section based on the content of the constitution document.
4. Evaluate Constitution Check section below
   → If violations exist: Document in Complexity Tracking
   → If no justification possible: ERROR "Simplify approach first"
   → Update Progress Tracking: Initial Constitution Check
5. Execute Phase 0 → research.md
   → If NEEDS CLARIFICATION remain: ERROR "Resolve unknowns"
6. Execute Phase 1 → contracts, data-model.md, quickstart.md, agent-specific template file (e.g., `CLAUDE.md` for Claude Code, `.github/copilot-instructions.md` for GitHub Copilot, `GEMINI.md` for Gemini CLI, `QWEN.md` for Qwen Code or `AGENTS.md` for opencode).
7. Re-evaluate Constitution Check section
   → If new violations: Refactor design, return to Phase 1
   → Update Progress Tracking: Post-Design Constitution Check
8. Plan Phase 2 → Describe task generation approach (DO NOT create tasks.md)
9. STOP - Ready for /tasks command
```

**IMPORTANT**: The /plan command STOPS at step 7. Phases 2-4 are executed by other commands:
- Phase 2: /tasks command creates tasks.md
- Phase 3-4: Implementation execution (manual or via tools)

## Summary
Photo upload and grid display system allowing users to upload multiple photos, view them in organized grid layout (max 10 per row), click to enlarge in fullscreen, and delete photos. Anonymous access with drag & drop upload interface.

## Technical Context
**Language/Version**: TypeScript/JavaScript (Node.js 18+, modern ES2022+)  
**Primary Dependencies**: NestJS (backend framework), React 18+ (frontend framework)  
**Storage**: SQLite (metadata storage), Local filesystem (photo files)  
**Testing**: Jest (unit/integration testing), React Testing Library (frontend), Test-Driven Development  
**Target Platform**: Web application (Linux server + modern browsers)
**Project Type**: web - determines frontend/backend structure  
**Performance Goals**: Responsive grid rendering, smooth fullscreen transitions  
**Constraints**: Local filesystem storage, anonymous access, proportional photo scaling  
**Scale/Scope**: Small to medium photo galleries, unlimited vertical scrolling

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Initial Check**: Constitution template not populated - proceeding with standard architectural principles:
- TDD mandatory (user specified requirement ✓)
- Library-first approach where applicable ✓
- Clear separation of concerns (frontend/backend) ✓
- Integration testing for API contracts ✓

**Post-Design Check**: Architecture review after Phase 1 design completion:
- ✅ **TDD Compliance**: Test-first approach maintained (contract tests → component tests → implementation)
- ✅ **Separation of Concerns**: Clean frontend/backend boundaries with defined API contracts
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React 18+) with minimal custom abstractions
- ✅ **Testability**: Clear testing strategy with unit, integration, and contract test layers
- ✅ **Simplicity**: Straightforward CRUD operations, no over-engineering detected
- ✅ **Performance**: Local filesystem + SQLite appropriate for scale requirements

**Final Status**: PASS - All architectural decisions align with development best practices

## Project Structure

### Documentation (this feature)
```
specs/001-i-want-to/
├── plan.md              # This file (/plan command output)
├── research.md          # Phase 0 output (/plan command)
├── data-model.md        # Phase 1 output (/plan command)
├── quickstart.md        # Phase 1 output (/plan command)
├── contracts/           # Phase 1 output (/plan command)
└── tasks.md             # Phase 2 output (/tasks command - NOT created by /plan)
```

### Source Code (repository root)
```
# Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure]
```

**Structure Decision**: Option 2 - Web application (frontend + backend detected in Technical Context)

## Phase 0: Outline & Research
1. **Extract unknowns from Technical Context** above:
   - For each NEEDS CLARIFICATION → research task
   - For each dependency → best practices task
   - For each integration → patterns task

2. **Generate and dispatch research agents**:
   ```
   For each unknown in Technical Context:
     Task: "Research {unknown} for {feature context}"
   For each technology choice:
     Task: "Find best practices for {tech} in {domain}"
   ```

3. **Consolidate findings** in `research.md` using format:
   - Decision: [what was chosen]
   - Rationale: [why chosen]
   - Alternatives considered: [what else evaluated]

**Output**: research.md with all NEEDS CLARIFICATION resolved

### Phase 0 → Phase 1 Validation Gate
✅ **Entry Criteria for Phase 1**:
- [ ] All NEEDS CLARIFICATION items resolved in research.md
- [ ] Technology decisions documented with rationale
- [ ] No undefined dependencies remain
- [ ] Technical Context section updated with research findings

## Phase 1: Design & Contracts
*Prerequisites: research.md complete*

1. **Extract entities from feature spec** → `data-model.md`:
   - Entity name, fields, relationships
   - Validation rules from requirements
   - State transitions if applicable

2. **Generate API contracts** from functional requirements:
   - For each user action → endpoint
   - Use standard REST/GraphQL patterns
   - Output OpenAPI/GraphQL schema to `/contracts/`

3. **Generate contract tests** from contracts:
   - One test file per endpoint
   - Assert request/response schemas
   - Tests must fail (no implementation yet)

4. **Extract test scenarios** from user stories:
   - Each story → integration test scenario
   - Quickstart test = story validation steps

5. **Update agent file incrementally** (O(1) operation):
   - Run `.specify/scripts/bash/update-agent-context.sh cursor`
     **IMPORTANT**: Execute it exactly as specified above. Do not add or remove any arguments.
   - If exists: Add only NEW tech from current plan
   - Preserve manual additions between markers
   - Update recent changes (keep last 3)
   - Keep under 150 lines for token efficiency
   - Output to repository root

**Output**: data-model.md, /contracts/*, failing tests, quickstart.md, agent-specific file

### Phase 1 → Phase 2 Validation Gate
✅ **Entry Criteria for Phase 2**:
- [ ] All entities modeled in data-model.md with validation rules
- [ ] Complete OpenAPI specification in /contracts/ 
- [ ] All contract tests written and failing (no implementation yet)
- [ ] Quickstart scenarios cover all functional requirements
- [ ] Post-Design Constitution Check passed
- [ ] Agent-specific context file updated

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
Based on completed Phase 1 artifacts (data-model.md, contracts/, quickstart.md):

1. **Contract Test Tasks**: Generate test files from OpenAPI specification
   - `/api/photos` GET endpoint contract test [P]
   - `/api/photos` POST endpoint contract test [P]
   - `/api/photos/{id}` GET endpoint contract test [P]
   - `/api/photos/{id}` DELETE endpoint contract test [P]
   - Static file serving contract test [P]

2. **Data Model Tasks**: Create TypeORM entities and repositories
   - Photo entity implementation [P]
   - Photo repository with custom queries [P]
   - Database migration scripts [P]
   - Model validation rules [P]

3. **Backend Service Tasks**: Implement business logic following TDD
   - Photo upload service (file processing, validation)
   - Photo retrieval service (gallery ordering)
   - Photo deletion service (cleanup)
   - File serving middleware configuration

4. **Frontend Component Tasks**: React 18+ components with test-first approach
   - PhotoGrid component with responsive layout [P]
   - PhotoUpload component with drag & drop [P]
   - PhotoModal component for fullscreen view [P]
   - Photo deletion functionality [P]

5. **Integration Tasks**: End-to-end workflow validation
   - Upload flow integration test
   - Grid display integration test  
   - Fullscreen modal integration test
   - Delete workflow integration test

**Ordering Strategy**:
1. **Phase A (Parallel)**: Contract tests + Entity models + Component tests
2. **Phase B (Sequential)**: Backend services implementation (tests → code)
3. **Phase C (Sequential)**: Frontend components implementation (tests → code)  
4. **Phase D (Parallel)**: Integration tests + System verification
5. **Phase E**: Quickstart validation + Performance testing

**Task Dependencies**:
- Database schema → Backend services → API endpoints
- API contracts → Frontend service layer → UI components
- Individual components can be developed in parallel
- Integration tests require completed implementations

**Estimated Output**: 
- 28-32 numbered, ordered tasks in tasks.md
- ~60% parallelizable tasks marked [P]
- Clear TDD progression: Red → Green → Refactor
- Functional system after each phase completion

**Quality Gates**:
- All contract tests must fail initially (no implementation)
- All unit tests must pass before integration phase
- Quickstart guide must execute successfully
- Performance benchmarks must be met

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

### Phase 2 → Phase 3 Validation Gate
✅ **Entry Criteria for Phase 3**:
- [ ] Complete tasks.md generated with proper task ordering
- [ ] All dependencies between tasks clearly defined
- [ ] Task count matches complexity estimate (40-50 tasks expected)
- [ ] All functional requirements mapped to specific tasks
- [ ] Parallel tasks properly marked [P] with no conflicts

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)

### Phase 3 → Phase 4 Validation Gate
✅ **Entry Criteria for Phase 4**:
- [ ] All setup tasks (T001-T006) completed successfully
- [ ] All contract tests written and failing as expected
- [ ] Database schema created and migrations ready
- [ ] Project structure established (backend/, frontend/)
- [ ] Development environment configured and verified

**Phase 4**: Implementation (execute tasks.md following constitutional principles)

### Phase 4 → Phase 5 Validation Gate
✅ **Entry Criteria for Phase 5**:
- [ ] All contract tests passing
- [ ] All unit tests passing  
- [ ] All integration tests passing
- [ ] Core functionality implemented (upload, display, fullscreen, delete)
- [ ] Frontend components rendering correctly
- [ ] API endpoints responding properly
- [ ] Database operations working

**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

### Phase 5 Completion Gate  
✅ **Project Completion Criteria**:
- [ ] Full quickstart.md guide executes successfully end-to-end
- [ ] All performance benchmarks met (upload <2s local processing, grid <500ms rendering, fullscreen <200ms transitions)
- [ ] All 15 functional requirements (FR-001 to FR-015) verified working
- [ ] System handles extreme aspect ratios correctly (< 0.1, > 10.0)
- [ ] Error handling working (fullscreen failures, upload errors)
- [ ] Anonymous access and deletion functionality confirmed
- [ ] Ready for production deployment

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | - | No constitutional violations detected |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [x] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Phase 0→1 Validation Gate: PASS (all research completed)
- [x] Post-Design Constitution Check: PASS
- [x] Phase 1→2 Validation Gate: PASS (design artifacts complete)
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented
- [ ] Phase 2→3 Validation Gate: PENDING (/tasks command)
- [ ] Phase 3→4 Validation Gate: PENDING (task execution)
- [ ] Phase 4→5 Validation Gate: PENDING (implementation)
- [ ] Phase 5 Completion Gate: PENDING (final validation)

---
*Based on standard development principles*
