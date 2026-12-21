# Proposal

## Why

A small team needs a locally run Phase 1 Kanban MVP to create and manage tasks without accounts or collaboration features. This change establishes the board behavior and implementation baseline now, while preserving the explicitly deferred features and Phase 1 scope.

## What Changes

- Introduce one fixed-board SPA with exactly four columns: To Do, In Progress, Testing, and Done (BR-01.03, BR-02.01).
- Introduce task CRUD and core task properties, including comments (BR-03.01-BR-03.06, BR-04.01-BR-04.02).
- Introduce drag-and-drop task ordering and cross-column moves with durable persistence, manual refresh, and rollback/error feedback (BR-05.01-BR-05.08).
- Introduce the navigation-free ReUI-style board layout, loading/empty/error feedback, priority indicators, counts, and horizontal narrow-viewport behavior (BR-02.03-BR-02.06, BR-06.01-BR-06.07).
- Deliver a local Spring Boot REST API and React SPA using the selected stack (BR-01.04).
- Explicitly exclude authentication, collaboration, multiple boards, configurable columns, attachments, checklists, subtasks, history, dependencies, time tracking, and production deployment (BR-01.02, BR-01.05, BR-08.01-BR-08.04).

## Capabilities

### New Capabilities
- `board-layout`: Owns the fixed single-board structure, navigation-free layout, horizontal narrow-screen behavior, board-level actions, and visual/feedback states.
- `task-management`: Owns task CRUD, core properties, card/detail presentation, priority and assignee behavior, and due/creation-date handling.
- `task-comments`: Owns comment creation, editing, deletion, timestamps, and card/detail presentation.
- `task-ordering-persistence`: Owns drag-and-drop moves/reorders, overlay and drop behavior, saved state, refresh, rollback, and save feedback.

### Modified Capabilities
- None.

## Impact

- New frontend SPA and backend REST API; no existing application code or main specs are present.
- Frontend: React, TypeScript, Tailwind CSS, shadcn/ReUI, @dnd-kit core/sortable.
- Backend: Spring Boot, Java, Spring Data JPA, H2 file persistence, REST JSON.
- Affected integration surface: `/api` task and comment operations and board ordering state.
- Implementation and tests will be traceable to the relevant BR-xx.yy identifiers.
