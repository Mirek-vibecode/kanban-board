# Design

## Context

The repository is a starter; no application code or existing specs are present. See proposal.md for motivation and scope. Requirements.txt is authoritative for behavior and technology-stack.yaml is authoritative for implementation choices.

## Goals / Non-Goals

**Goals:**
- Provide an empty frontend/backend scaffold, then the fixed-column Phase 1 Kanban MVP.
- Implement task CRUD, comments, drag ordering/persistence, refresh, and the required ReUI-aligned presentation.
- Keep persistent H2 file storage so data survives application restarts.
- Use optimistic frontend updates with rollback and meaningful save feedback.
- Keep implementation and tests traceable to BR IDs.

**Non-Goals:**
- Authentication, authorization, accounts, collaboration, multi-board or configurable-column behavior.
- Attachments, checklists, subtasks, history, dependencies, effort/time tracking, production deployment, or public exposure.
- Replacing the Phase 1 fixed data model with a configurable/generalized board system.

## Decisions

### Single SPA and REST API
Build a React TypeScript SPA and Spring Boot REST API under frontend/ and backend/. The frontend will use /api and Vite proxying to the local backend; alternatives such as server-rendered pages or GraphQL were rejected because the selected stack specifies a React SPA and REST JSON.

### Fixed board model
Represent the four allowed columns as a fixed enum/code list and seed exactly one board. Column identifiers shall not be user-created or mutable. The API can attach tasks to one of the fixed columns, but shall not expose create/rename/reorder/delete column operations (BR-01.03, BR-02.01-BR-02.02).

### Persistence
Use Spring Data JPA with H2 file storage under a non-committed data directory. Persist tasks, comments, column membership, and task position. H2 memory storage was rejected because it would not meet reopen persistence (BR-05.05). Development seed data may initialize the single board and representative tasks.

### Task and comment model
Use separate task and comment records. A task requires title and may store description, priority, assignee name, creation date, due date, and labels. Creation date is server-managed/read-only. Comments have task ownership, body, and server-managed creation timestamp. The API validates required fields and supported priorities (BR-03.01-BR-03.06, BR-04.01-BR-04.02).

### Drag-and-drop and optimistic UI
Use @dnd-kit/core and @dnd-kit/sortable for within-column and cross-column ordering. Keep a task overlay above the board during active drags. The frontend may apply optimistic position/state changes, but a failed save or cancelled/invalid drop restores the prior snapshot. A board-position save should be transactional so partial moves cannot duplicate or lose tasks (BR-05.01-BR-05.07).

### Manual refresh and failure feedback
Provide board-level refresh and fetch authoritative saved state. Loading, empty, error, and operation-failure states shall be explicit. Failed saves shall provide meaningful feedback rather than silently reverting (BR-05.07-BR-05.08, BR-06.03).

### UI implementation
Use Tailwind CSS, shadcn/ui, and the ReUI @reui/c-kanban-2 dynamic-overlay pattern. Adapt that pattern to the fixed columns and required task properties, while preserving recognizable card, column, spacing, typography, hierarchy, overlay, and drag feedback (BR-06.05-BR-06.07).

### Testing
Plan focused backend and frontend tests around fixed-column/board behavior, task/comment CRUD and validation, persisted moves/reorders, rollback on failed save, refresh, and narrow-layout behavior. Tests should name or otherwise trace the relevant BR IDs.

## Risks / Trade-offs

- ReUI registry/component APIs may change → Mitigation: initialize frontend first, inspect current registry instructions, and isolate the board adapter.
- Optimistic drag updates plus transactional persistence can be complex → Mitigation: snapshot state, send a complete or targeted position update atomically, and restore snapshot on failure.
- H2 file storage and local data directories may be accidentally committed or deleted → Mitigation: keep data in a non-committed directory and document local data handling.
- Narrow viewport horizontal scrolling may conflict with drag hit targets → Mitigation: test scrolling and drag targets together and retain one horizontal board row.

## Migration Plan

This is a greenfield MVP. No data migration is required. A local H2 file data directory may be created on first startup and development seed data applied when appropriate. Rollback of an implementation change is repository/version control based; persisted Phase 1 local data should not be deleted automatically.

## Open Questions

None. The phase 1 requirements and stack provide sufficient scope for planning.
