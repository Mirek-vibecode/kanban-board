# Design

## Context

The frontend is a React TypeScript SPA using Tailwind CSS, shadcn UI, ReUI Kanban components, and existing CSS variables in `frontend/src/App.css` and `frontend/src/index.css`. The application currently has a fixed light appearance and a board-level top bar.

See `proposal.md` for motivation. The user-visible contract is in `specs/theme-switching/spec.md`.

## Goals / Non-Goals

**Goals:**
- Provide explicit light/dark selection from a board-level control.
- Apply theme changes consistently to board, cards, columns, top bar, notices, states, and dialogs.
- Preserve an explicit user preference locally and initialize from the system preference otherwise.
- Keep existing task and drag-and-drop behavior unchanged.

**Non-Goals:**
- Backend/API changes or server-side theme storage.
- Automatic synchronization across devices or tabs.
- Additional theme choices beyond light and dark.
- Authentication, accounts, or production infrastructure.

## Decisions

- Use a single React theme state in the application root and set a `dark` class on the application document root. **Rationale:** existing Tailwind setup already defines a `.dark` custom variant and variables. **Alternative:** isolate a provider component, but that would add indirection without current need.
- Read the saved preference from browser local storage, validate it, and fall back to `matchMedia('(prefers-color-scheme: dark)')` for first visit. **Rationale:** this satisfies persistence and system defaults while remaining local-only. **Alternative:** always default light would ignore the system preference and is less accessible.
- Store only explicit user selections. Initial system-derived theme is not persisted unless the user chooses it. **Rationale:** later system changes should continue to apply until the user makes an explicit choice.
- Add the theme control to the existing top bar. **Rationale:** it is a board-level control and avoids a prohibited navigation/header structure. **Alternative:** add a settings surface, which is unnecessary for one two-option setting.
- Extend shared CSS variables and add dark overrides rather than rewriting component structure. **Rationale:** most surfaces already use variables or can be mapped to them, preserving existing layout and ReUI patterns. **Alternative:** component-specific overrides would be harder to keep consistent.
- Add or update frontend tests around initial fallback, switching, persistence, and control accessibility. **Rationale:** these are externally observable behaviors and catch regressions.

## Risks / Trade-offs

- Some hard-coded light colors in `App.css` may not have dark equivalents. → Audit and convert affected surfaces to shared variables or explicit dark overrides.
- Third-party/ReUI component internals may not inherit every application variable. → Test the rendered board and dialogs and add targeted compatible overrides.
- `localStorage` can throw or be unavailable. → Guard reads/writes and fall back to system preference/light theme.
- Multiple open tabs may retain stale preferences. → Out of scope for this change; storage synchronization is not required.

## Migration Plan

- No data migration or deployment change is required.
- Rollback consists of removing the theme control/state and reverting styling overrides; task data and APIs remain untouched.

## Open Questions

None.
