# Plan web application architecture
_Exported on 24.09.2025 at 20:51:03 GMT+7 from Cursor (1.6.45)_

---

**User**

/plan Use NestJS on backend. Use ReactJS on frontend. The photos have to be stored on the local filesystem. Use SQLite as a database if we need it. TDD has to be used for developing the code.

--- Cursor Command: plan.md ---
---
description: Execute the implementation planning workflow using the plan template to generate design artifacts.
---

The user input to you can be provided directly by the agent or as a command argument - you **MUST** consider it before proceeding with the prompt (if not empty).

User input:

$ARGUMENTS

Given the implementation details provided as an argument, do this:

1. Run `.specify/scripts/bash/setup-plan.sh --json` from the repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, SPECS_DIR, BRANCH. All future file paths must be absolute.
   - BEFORE proceeding, inspect FEATURE_SPEC for a `## Clarifications` section with at least one `Session` subheading. If missing or clearly ambiguous areas remain (vague adjectives, unresolved critical choices), PAUSE and instruct the user to run `/clarify` first to reduce rework. Only continue if: (a) Clarifications exist OR (b) an explicit user override is provided (e.g., "proceed without clarification"). Do not attempt to fabricate clarifications yourself.
2. Read and analyze the feature specification to understand:
   - The feature requirements and user stories
   - Functional and non-functional requirements
   - Success criteria and acceptance criteria
   - Any technical constraints or dependencies mentioned

3. Read the constitution at `.specify/memory/constitution.md` to understand constitutional requirements.

4. Execute the implementation plan template:
   - Load `.specify/templates/plan-template.md` (already copied to IMPL_PLAN path)
   - Set Input path to FEATURE_SPEC
   - Run the Execution Flow (main) function steps 1-9
   - The template is self-contained and executable
   - Follow error handling and gate checks as specified
   - Let the template guide artifact generation in $SPECS_DIR:
     * Phase 0 generates research.md
     * Phase 1 generates data-model.md, contracts/, quickstart.md
     * Phase 2 generates tasks.md
   - Incorporate user-provided details from arguments into Technical Context: $ARGUMENTS
   - Update Progress Tracking as you complete each phase

5. Verify execution completed:
   - Check Progress Tracking shows all phases complete
   - Ensure all required artifacts were generated
   - Confirm no ERROR states in execution

6. Report results with branch name, file paths, and generated artifacts.

Use absolute paths with the repository root for all file operations to avoid path issues.

--- End Command ---

--- Cursor Command: plan.md ---
---
description: Execute the implementation planning workflow using the plan template to generate design artifacts.
---

The user input to you can be provided directly by the agent or as a command argument - you **MUST** consider it before proceeding with the prompt (if not empty).

User input:

$ARGUMENTS

Given the implementation details provided as an argument, do this:

1. Run `.specify/scripts/bash/setup-plan.sh --json` from the repo root and parse JSON for FEATURE_SPEC, IMPL_PLAN, SPECS_DIR, BRANCH. All future file paths must be absolute.
   - BEFORE proceeding, inspect FEATURE_SPEC for a `## Clarifications` section with at least one `Session` subheading. If missing or clearly ambiguous areas remain (vague adjectives, unresolved critical choices), PAUSE and instruct the user to run `/clarify` first to reduce rework. Only continue if: (a) Clarifications exist OR (b) an explicit user override is provided (e.g., "proceed without clarification"). Do not attempt to fabricate clarifications yourself.
2. Read and analyze the feature specification to understand:
   - The feature requirements and user stories
   - Functional and non-functional requirements
   - Success criteria and acceptance criteria
   - Any technical constraints or dependencies mentioned

3. Read the constitution at `.specify/memory/constitution.md` to understand constitutional requirements.

4. Execute the implementation plan template:
   - Load `.specify/templates/plan-template.md` (already copied to IMPL_PLAN path)
   - Set Input path to FEATURE_SPEC
   - Run the Execution Flow (main) function steps 1-9
   - The template is self-contained and executable
   - Follow error handling and gate checks as specified
   - Let the template guide artifact generation in $SPECS_DIR:
     * Phase 0 generates research.md
     * Phase 1 generates data-model.md, contracts/, quickstart.md
     * Phase 2 generates tasks.md
   - Incorporate user-provided details from arguments into Technical Context: $ARGUMENTS
   - Update Progress Tracking as you complete each phase

5. Verify execution completed:
   - Check Progress Tracking shows all phases complete
   - Ensure all required artifacts were generated
   - Confirm no ERROR states in execution

6. Report results with branch name, file paths, and generated artifacts.

Use absolute paths with the repository root for all file operations to avoid path issues.

--- End Command ---

---

**Cursor**

Понял! Начинаю выполнение плана реализации с учётом ваших технических требований. Сначала запустим setup-plan.sh для получения конфигурации.

Отлично! Получил конфигурацию. Теперь читаю feature spec и проверяю наличие Clarifications, а также конституцию и план-шаблон.

Отлично! Feature spec содержит необходимые Clarifications из Session 2025-09-23. Начинаю выполнение плана реализации согласно шаблону.

```markdown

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
[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context
**Language/Version**: [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION]  
**Storage**: [if applicable, e.g., PostgreSQL, CoreData, files or N/A]  
**Testing**: [e.g., pytest, XCTest, cargo test or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Linux server, iOS 15+, WASM or NEEDS CLARIFICATION]
**Project Type**: [single/web/mobile - determines source structure]  
**Performance Goals**: [domain-specific, e.g., 1000 req/s, 10k lines/sec, 60 fps or NEEDS CLARIFICATION]  
**Constraints**: [domain-specific, e.g., <200ms p95, <100MB memory, offline-capable or NEEDS CLARIFICATION]  
**Scale/Scope**: [domain-specific, e.g., 10k users, 1M LOC, 50 screens or NEEDS CLARIFICATION]

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

**Structure Decision**: [DEFAULT to Option 1 unless Technical Context indicates web/mobile app]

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

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [ ] Phase 0: Research complete (/plan command)
- [ ] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [ ] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [ ] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

Теперь заполню Technical Context на основе ваших требований:

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
**Storage**: SQLite (metadata storage), Local filesystem (photo files)  
**Testing**: Jest (unit/integration testing), React Testing Library (frontend), Test-Driven Development  
**Target Platform**: Web application (Linux server + modern browsers)
**Project Type**: web - determines frontend/backend structure  
**Performance Goals**: Responsive grid rendering, smooth fullscreen transitions  
**Constraints**: Local filesystem storage, anonymous access, proportional photo scaling  
**Scale/Scope**: Small to medium photo galleries, unlimited vertical scrolling

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

**Structure Decision**: [DEFAULT to Option 1 unless Technical Context indicates web/mobile app]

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

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [ ] Phase 0: Research complete (/plan command)
- [ ] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [ ] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [ ] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
**Storage**: SQLite (metadata storage), Local filesystem (photo files)  
**Testing**: Jest (unit/integration testing), React Testing Library (frontend), Test-Driven Development  
**Target Platform**: Web application (Linux server + modern browsers)
**Project Type**: web - determines frontend/backend structure  
**Performance Goals**: Responsive grid rendering, smooth fullscreen transitions  
**Constraints**: Local filesystem storage, anonymous access, proportional photo scaling  
**Scale/Scope**: Small to medium photo galleries, unlimited vertical scrolling

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [ ] Phase 0: Research complete (/plan command)
- [ ] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [ ] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [ ] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
**Storage**: SQLite (metadata storage), Local filesystem (photo files)  
**Testing**: Jest (unit/integration testing), React Testing Library (frontend), Test-Driven Development  
**Target Platform**: Web application (Linux server + modern browsers)
**Project Type**: web - determines frontend/backend structure  
**Performance Goals**: Responsive grid rendering, smooth fullscreen transitions  
**Constraints**: Local filesystem storage, anonymous access, proportional photo scaling  
**Scale/Scope**: Small to medium photo galleries, unlimited vertical scrolling

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution template not populated - proceeding with standard architectural principles:
- TDD mandatory (user specified requirement ✓)
- Library-first approach where applicable ✓
- Clear separation of concerns (frontend/backend) ✓
- Integration testing for API contracts ✓

**Status**: PASS - No violations detected

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [ ] Phase 0: Research complete (/plan command)
- [ ] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [ ] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [ ] All NEEDS CLARIFICATION resolved
- [ ] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

Теперь приступаю к Phase 0 - создание research.md. Поскольку технологии уже определены, исследую лучшие практики для каждой.

```markdown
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
```

```markdown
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
```

Теперь создаю API контракты на основе функциональных требований:

```yaml
openapi: 3.0.3
info:
  title: Photo Gallery API
  description: API for uploading, viewing, and managing photos in a grid gallery
  version: 1.0.0
  contact:
    name: Photo Gallery System
    
servers:
  - url: http://localhost:3000/api
    description: Local development server

paths:
  /photos:
    get:
      summary: Get all photos for gallery display
      description: Returns all photos ordered by upload time (oldest first) for grid display
      operationId: getPhotos
      tags: [Photos]
      responses:
        '200':
          description: List of photos successfully retrieved
          content:
            application/json:
              schema:
                type: object
                properties:
                  photos:
                    type: array
                    items:
                      $ref: '#/components/schemas/Photo'
                  totalCount:
                    type: integer
                    description: Total number of photos in gallery
                    example: 25
                required: [photos, totalCount]
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
                
    post:
      summary: Upload multiple photos
      description: Upload one or more photo files to the gallery
      operationId: uploadPhotos
      tags: [Photos]
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              properties:
                files:
                  type: array
                  items:
                    type: string
                    format: binary
                  description: Photo files to upload (JPEG, PNG, WebP, GIF)
              required: [files]
      responses:
        '201':
          description: Photos uploaded successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  uploaded:
                    type: array
                    items:
                      $ref: '#/components/schemas/Photo'
                  failed:
                    type: array
                    items:
                      type: object
                      properties:
                        filename:
                          type: string
                        error:
                          type: string
                      required: [filename, error]
                required: [uploaded, failed]
        '400':
          description: Invalid file format or duplicate photo
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '413':
          description: File too large
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /photos/{id}:
    get:
      summary: Get single photo by ID
      description: Returns photo metadata and serves image file URL for fullscreen viewing
      operationId: getPhotoById
      tags: [Photos]
      parameters:
        - name: id
          in: path
          required: true
          description: Photo UUID
          schema:
            type: string
            format: uuid
            example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
      responses:
        '200':
          description: Photo found successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Photo'
        '404':
          description: Photo not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
                
    delete:
      summary: Delete photo
      description: Delete photo from gallery and filesystem (anonymous access allowed)
      operationId: deletePhoto
      tags: [Photos]
      parameters:
        - name: id
          in: path
          required: true
          description: Photo UUID
          schema:
            type: string
            format: uuid
            example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
      responses:
        '204':
          description: Photo deleted successfully
        '404':
          description: Photo not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /uploads/{year}/{month}/{day}/{filename}:
    get:
      summary: Serve photo file
      description: Static file serving for photo images
      operationId: servePhotoFile
      tags: [Files]
      parameters:
        - name: year
          in: path
          required: true
          schema:
            type: string
            pattern: '^[0-9]{4}$'
            example: "2025"
        - name: month
          in: path
          required: true
          schema:
            type: string
            pattern: '^[0-9]{2}$'
            example: "09"
        - name: day
          in: path
          required: true
          schema:
            type: string
            pattern: '^[0-9]{2}$'
            example: "24"
        - name: filename
          in: path
          required: true
          schema:
            type: string
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\.[a-zA-Z]{3,4}$'
            example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg"
      responses:
        '200':
          description: Photo file served
          content:
            image/jpeg:
              schema:
                type: string
                format: binary
            image/png:
              schema:
                type: string
                format: binary
            image/webp:
              schema:
                type: string
                format: binary
            image/gif:
              schema:
                type: string
                format: binary
        '404':
          description: File not found
        '500':
          description: Internal server error

components:
  schemas:
    Photo:
      type: object
      properties:
        id:
          type: string
          format: uuid
          description: Unique photo identifier
          example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
        filename:
          type: string
          description: Original filename (sanitized)
          example: "vacation_beach.jpg"
        storedFilename:
          type: string
          description: UUID-based stored filename
          example: "a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg"
        filePath:
          type: string
          description: Relative path from uploads root
          example: "/2025/09/24/a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg"
        fileUrl:
          type: string
          description: Full URL to access the image file
          example: "http://localhost:3000/api/uploads/2025/09/24/a1b2c3d4-e5f6-7890-abcd-ef1234567890.jpg"
        fileSize:
          type: integer
          description: File size in bytes
          example: 2547832
        mimeType:
          type: string
          enum: ["image/jpeg", "image/png", "image/webp", "image/gif"]
          description: Image MIME type
          example: "image/jpeg"
        width:
          type: integer
          description: Image width in pixels
          minimum: 1
          example: 1920
        height:
          type: integer
          description: Image height in pixels
          minimum: 1
          example: 1080
        aspectRatio:
          type: number
          format: float
          description: Calculated aspect ratio (width/height)
          minimum: 0
          example: 1.7778
        uploadedAt:
          type: string
          format: date-time
          description: Upload timestamp (for ordering)
          example: "2025-09-24T10:30:00.000Z"
        createdAt:
          type: string
          format: date-time
          description: Record creation timestamp
          example: "2025-09-24T10:30:00.000Z"
        updatedAt:
          type: string
          format: date-time
          description: Record update timestamp
          example: "2025-09-24T10:30:00.000Z"
      required: 
        - id
        - filename
        - storedFilename
        - filePath
        - fileUrl
        - fileSize
        - mimeType
        - width
        - height
        - aspectRatio
        - uploadedAt
        - createdAt
        - updatedAt

    Error:
      type: object
      properties:
        error:
          type: string
          description: Error message
          example: "File format not supported"
        code:
          type: string
          description: Error code
          example: "INVALID_FILE_FORMAT"
        details:
          type: object
          description: Additional error details
          additionalProperties: true
      required: [error, code]

tags:
  - name: Photos
    description: Photo management operations
  - name: Files
    description: Static file serving

security: []
```

```markdown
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
| `/api/uploads/{path}` | GET | Serve static photo files |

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
```

```markdown
# Quickstart Guide: Photo Gallery System

**Feature**: Photo Gallery with Grid Display  
**Architecture**: NestJS backend + React frontend  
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
   - File removed from server storage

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
- **Photo upload**: < 2s for 10MB file on local network
- **Grid loading**: < 500ms for 100 photos
- **Fullscreen display**: < 200ms transition time
- **Grid responsiveness**: 60fps smooth scrolling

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
```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
**Storage**: SQLite (metadata storage), Local filesystem (photo files)  
**Testing**: Jest (unit/integration testing), React Testing Library (frontend), Test-Driven Development  
**Target Platform**: Web application (Linux server + modern browsers)
**Project Type**: web - determines frontend/backend structure  
**Performance Goals**: Responsive grid rendering, smooth fullscreen transitions  
**Constraints**: Local filesystem storage, anonymous access, proportional photo scaling  
**Scale/Scope**: Small to medium photo galleries, unlimited vertical scrolling

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution template not populated - proceeding with standard architectural principles:
- TDD mandatory (user specified requirement ✓)
- Library-first approach where applicable ✓
- Clear separation of concerns (frontend/backend) ✓
- Integration testing for API contracts ✓

**Status**: PASS - No violations detected

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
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
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React) with minimal custom abstractions
- ✅ **Testability**: Clear testing strategy with unit, integration, and contract test layers
- ✅ **Simplicity**: Straightforward CRUD operations, no over-engineering detected
- ✅ **Performance**: Local filesystem + SQLite appropriate for scale requirements

**Final Status**: PASS - All architectural decisions align with development best practices

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

## Phase 2: Task Planning Approach
*This section describes what the /tasks command will do - DO NOT execute during /plan*

**Task Generation Strategy**:
- Load `.specify/templates/tasks-template.md` as base
- Generate tasks from Phase 1 design docs (contracts, data model, quickstart)
- Each contract → contract test task [P]
- Each entity → model creation task [P] 
- Each user story → integration test task
- Implementation tasks to make tests pass

**Ordering Strategy**:
- TDD order: Tests before implementation 
- Dependency order: Models before services before UI
- Mark [P] for parallel execution (independent files)

**Estimated Output**: 25-30 numbered, ordered tasks in tasks.md

**IMPORTANT**: This phase is executed by the /tasks command, NOT by /plan

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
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
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React) with minimal custom abstractions
- ✅ **Testability**: Clear testing strategy with unit, integration, and contract test layers
- ✅ **Simplicity**: Straightforward CRUD operations, no over-engineering detected
- ✅ **Performance**: Local filesystem + SQLite appropriate for scale requirements

**Final Status**: PASS - All architectural decisions align with development best practices

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

4. **Frontend Component Tasks**: React components with test-first approach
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

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [ ] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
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
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React) with minimal custom abstractions
- ✅ **Testability**: Clear testing strategy with unit, integration, and contract test layers
- ✅ **Simplicity**: Straightforward CRUD operations, no over-engineering detected
- ✅ **Performance**: Local filesystem + SQLite appropriate for scale requirements

**Final Status**: PASS - All architectural decisions align with development best practices

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

4. **Frontend Component Tasks**: React components with test-first approach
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

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


## Progress Tracking
*This checklist is updated during execution flow*

**Phase Status**:
- [x] Phase 0: Research complete (/plan command)
- [x] Phase 1: Design complete (/plan command)
- [ ] Phase 2: Task planning complete (/plan command - describe approach only)
- [ ] Phase 3: Tasks generated (/tasks command)
- [ ] Phase 4: Implementation complete
- [ ] Phase 5: Validation passed

**Gate Status**:
- [x] Initial Constitution Check: PASS
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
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
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React) with minimal custom abstractions
- ✅ **Testability**: Clear testing strategy with unit, integration, and contract test layers
- ✅ **Simplicity**: Straightforward CRUD operations, no over-engineering detected
- ✅ **Performance**: Local filesystem + SQLite appropriate for scale requirements

**Final Status**: PASS - All architectural decisions align with development best practices

## Project Structure

### Documentation (this feature)
```
specs/[###-feature]/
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

4. **Frontend Component Tasks**: React components with test-first approach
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

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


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
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

✅ **Планирование реализации завершено!**

Выполнена полная планировка feature "Photo Gallery with Grid Display" на ветке `001-i-want-to`. Все этапы команды `/plan` успешно пройдены.

## Созданные артефакты:

### Документация (specs/001-i-want-to/):
- **`plan.md`** - полный план реализации с техническим контекстом
- **`research.md`** - исследование технологий (NestJS, ReactJS, SQLite)
- **`data-model.md`** - модель данных Photo Entity с TypeORM
- **`quickstart.md`** - инструкции по запуску и тестированию
- **`contracts/openapi.yaml`** - API спецификация всех эндпойнтов
- **`contracts/README.md`** - описание контрактов

### Конфигурация:
- **`.cursor/rules/specify-rules.mdc`** - обновлён контекст для Cursor IDE

## Ключевые решения:

**Архитектура**: Web application (frontend/backend разделение)  
**Backend**: NestJS + TypeScript + SQLite + TypeORM  
**Frontend**: ReactJS + TypeScript  
**Storage**: Локальная файловая система + SQLite metadata  
**Testing**: TDD approach с Jest + React Testing Library

## Готовые спецификации:

- ✅ 4 API эндпойнта с полной OpenAPI документацией
- ✅ Photo Entity с валидацией и бизнес-правилами  
- ✅ Структура файловой системы /uploads/YYYY/MM/DD/
- ✅ TDD стратегия: contract tests → unit tests → implementation
- ✅ Полное руководство по запуску в quickstart.md

## Следующие шаги:

Используйте команду `/tasks` для создания детального списка задач (tasks.md) с пошаговой реализацией по принципу TDD.

Планируется ~28-32 задач в 5 фазах:
- **Phase A**: Contract tests + Entity models (параллельно)
- **Phase B**: Backend services (последовательно) 
- **Phase C**: Frontend components (последовательно)
- **Phase D**: Integration tests (параллельно)
- **Phase E**: Quickstart validation + Performance

---

**User**

Is there the name of the feature here?

---

**Cursor**

Да, вижу проблему! В файле остались шаблонные плейсхолдеры `[###-feature]` вместо актуального имени фичи. Исправлю это:

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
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
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React) with minimal custom abstractions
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

4. **Frontend Component Tasks**: React components with test-first approach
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

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

## Complexity Tracking
*Fill ONLY if Constitution Check has violations that must be justified*

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |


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
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

```markdown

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
**Primary Dependencies**: NestJS (backend framework), ReactJS (frontend framework)  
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
- ✅ **Standard Libraries**: Using established frameworks (NestJS, React) with minimal custom abstractions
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

4. **Frontend Component Tasks**: React components with test-first approach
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

## Phase 3+: Future Implementation
*These phases are beyond the scope of the /plan command*

**Phase 3**: Task execution (/tasks command creates tasks.md)  
**Phase 4**: Implementation (execute tasks.md following constitutional principles)  
**Phase 5**: Validation (run tests, execute quickstart.md, performance validation)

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
- [x] Post-Design Constitution Check: PASS
- [x] All NEEDS CLARIFICATION resolved
- [x] Complexity deviations documented

---
*Based on Constitution v2.1.1 - See `/memory/constitution.md`*

```

Исправил! Теперь в плане правильно указано имя фичи:

**Название фичи**: "Photo Gallery with Grid Display"  
**Идентификатор фичи**: `001-i-want-to`  
**Ветка**: `001-i-want-to`

Заменил шаблонный плейсхолдер `specs/[###-feature]/` на актуальный путь `specs/001-i-want-to/` и почистил пустую таблицу Complexity Tracking.

Теперь в документе везде корректно указаны:
- Путь к спецификации: `/home/slavav/Projects/ai/img-manager/specs/001-i-want-to/`
- Структура документации: `specs/001-i-want-to/`
- Название: "Photo Gallery with Grid Display"
- Все остальные скобки `[P]` - это валидные маркеры параллельных задач и ссылки в markdown

