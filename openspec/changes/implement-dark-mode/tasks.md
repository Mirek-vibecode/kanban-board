# Tasks

## 1. Theme State and Control

- [x] 1.1 Add validated local-storage/system preference initialization and root theme application; verify saved, missing, and invalid preference cases (theme-switching; BR-06.01, BR-06.04).
- [x] 1.2 Add a board-level light/dark control with accessible active-state semantics; verify both choices and keyboard activation (theme-switching; BR-06.04).
- [x] 1.3 Persist explicit selections and guard unavailable storage; verify reload restores a saved choice and fallback remains usable (theme-switching; BR-01.05).

## 2. Theme Styling

- [x] 2.1 Extend shared frontend variables and dark overrides for the top bar, board, columns, cards, controls, notices, states, and drag overlay; verify consistent presentation in both themes (BR-06.01, BR-06.04).
- [x] 2.2 Apply dark presentation to task forms and detail dialogs, including inputs and comments; verify text and controls remain readable (BR-06.04).
- [x] 2.3 Audit ReUI/shadcn surfaces for theme inheritance and add targeted compatible overrides if needed; verify the reference board layout and drag feedback remain intact (BR-06.05, BR-06.06).

## 3. Frontend Verification

- [x] 3.1 Add focused tests for system fallback, saved preference, switching, invalid/unavailable storage, and accessible control state; verify the focused test suite passes.
- [x] 3.2 Run the frontend test/build/lint commands and inspect the board in light and dark themes at narrow and desktop widths; verify existing board behavior remains intact (BR-02.04, BR-05.01).

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
