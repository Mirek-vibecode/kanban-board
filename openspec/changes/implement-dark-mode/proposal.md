# Proposal

## Why

The Kanban board currently presents one fixed visual theme. Users need an accessible way to switch the interface between light and dark presentation while preserving the board's existing layout and interactions (BR-06.01, BR-06.04).

## What Changes

- Add a board-level control that switches between light and dark themes.
- Apply the selected theme consistently to the board, task cards, columns, controls, and dialogs.
- Preserve the user's selected theme across application visits in the local browser.
- Default to the system color preference when no saved preference exists, with light and dark explicitly selectable.

## Capabilities

### New Capabilities

- `theme-switching`: Allows a user to select and persist an application light/dark theme and applies that selection consistently across the Kanban interface.

### Modified Capabilities

- None.

## Impact

- Frontend React state and application root theme attributes/classes.
- Frontend styling variables and dark-mode overrides for Kanban and dialog surfaces.
- Browser local storage for the theme preference.
- Frontend tests for initial selection, switching, persistence, and accessible control state.
- No backend/API, task, or persistence behavior changes.
