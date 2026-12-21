# Tasks

## 1. Project Scaffolding

- [x] 1.1 Create backend/ Spring Boot Maven scaffold and verify it starts on port 8080 (BR-01.04)
- [x] 1.2 Create frontend/ Vite React TypeScript scaffold and verify it serves on port 5173 (BR-01.04)
- [x] 1.3 Configure Tailwind, shadcn/ReUI dependencies, and the /api Vite proxy to http://localhost:8080; verify a same-origin API request succeeds (BR-06.05)
- [x] 1.4 Configure non-committed H2 file persistence and development seed data; verify seeded data survives a backend restart (BR-05.05)
- [x] 1.5 Document local start, test, and data-directory commands and verify them from repository instructions (BR-01.04)

## 2. Fixed Board and Persistence Model

- [x] 2.1 Implement fixed column identifiers and exactly-one-board initialization; verify no column management API or UI exists (BR-01.03, BR-02.01-BR-02.02)
- [x] 2.2 Implement task/comment JPA entities and migrations or schema initialization; verify required fields and relationships (BR-03.02, BR-04.02)
- [x] 2.3 Implement seed data for the fixed columns and representative tasks/comments; verify exactly four columns and seed loading (BR-02.01)
- [x] 2.4 Implement REST board/task/comment DTO validation and meaningful errors; verify invalid priority/title/comment requests fail safely (BR-03.03, BR-03.01, BR-04.01)

## 3. Task and Comment APIs

- [x] 3.1 Implement task list/detail/create/update/delete endpoints and verify CRUD tests pass (BR-03.01)
- [x] 3.2 Implement server-managed read-only creation dates and supported task properties; verify API and persistence tests (BR-03.02-BR-03.05)
- [x] 3.3 Implement comment create/update/delete endpoints and server timestamps; verify comment tests (BR-04.01-BR-04.02)
- [x] 3.4 Implement board refresh payload with task summaries, latest-comment preview, counts, and full task/comment details; verify contract tests (BR-03.06, BR-06.02)

## 4. Board Layout and Task UI

- [x] 4.1 Build the navigation-free fixed-column board shell and ReUI-aligned card/column styling; verify exactly four columns and no prohibited navigation (BR-02.01-BR-02.02, BR-02.05-BR-02.06)
- [x] 4.2 Implement one-row horizontal scrolling on narrow viewports; verify columns do not wrap (BR-02.03-BR-02.04)
- [x] 4.3 Add board-level task creation and refresh controls; verify both actions are accessible from the board (BR-02.06)
- [x] 4.4 Build task cards and details for supported properties and latest-comment preview; verify full comments are available in details (BR-03.02-BR-03.06)
- [x] 4.5 Implement priority indicators, per-column counts, loading/empty/error states, and accessible feedback; verify visual and interaction states (BR-06.02-BR-06.04)
- [x] 4.6 Install/adapt @reui/c-kanban-2 dynamic-overlay presentation; verify card, column, spacing, typography, hierarchy, overlay, and drag feedback match the reference closely (BR-06.05-BR-06.07)

## 5. Drag-and-Drop and Persistence

- [x] 5.1 Integrate @dnd-kit/core and @dnd-kit/sortable for within-column and cross-column dragging; verify reorders and moves (BR-05.01)
- [x] 5.2 Implement the visible drag overlay and valid-target feedback; verify overlay behavior during active drag (BR-05.02)
- [x] 5.3 Implement drop positioning, including empty destination columns; verify positions and no task loss/duplication (BR-05.03-BR-05.04)
- [x] 5.4 Implement optimistic update plus transactional saved state; verify successful moves survive reopening (BR-05.04-BR-05.05)
- [x] 5.5 Implement cancel, invalid-drop, and save-failure rollback and feedback; verify previous position restoration (BR-05.06-BR-05.07)
- [x] 5.6 Implement manual refresh retrieval and render authoritative saved state; verify refresh integration (BR-05.08)

## 6. Quality and Integration

- [x] 6.1 Add focused backend tests for fixed-board behavior, task/comment CRUD, validation, ordering persistence, and failures; verify test suite passes (BR-01.03, BR-03.01-BR-03.06, BR-04.01-BR-04.02, BR-05.01-BR-05.08)
- [x] 6.2 Add focused frontend tests for fixed layout, task forms/details/comments, loading/empty/error states, and refresh; verify test suite passes (BR-02.01-BR-02.06, BR-03.01-BR-03.06, BR-04.01-BR-04.02)
- [x] 6.3 Run local end-to-end validation of CRUD, comments, drag/reorder, refresh, restart persistence, narrow viewport, and failure rollback; verify the MVP acceptance flow passes (BR-05.01-BR-05.08, BR-06.01-BR-06.07)
- [x] 6.4 Verify Phase 1 exclusions are not exposed and the application remains local/private; verify no auth/collaboration/public-deployment features are added (BR-01.02, BR-01.04-BR-01.05, BR-08.01-BR-08.04)

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
