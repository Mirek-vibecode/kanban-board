# Spec Delta

## Purpose

Defines the fixed, navigation-free Phase 1 board layout and its user-visible loading, empty, error, and responsive states.

## ADDED Requirements

### Requirement: Fixed four-column board
The application SHALL present exactly one board with the columns To Do, In Progress, Testing, and Done in that fixed order, and SHALL NOT provide controls to create, rename, reorder, or delete columns.

#### Scenario: Board opens
- **WHEN** the board page loads successfully
- **THEN** all four columns are shown in the fixed order and no sidebar or top/dashboard navigation is present

#### Scenario: Column structure is fixed
- **WHEN** a user inspects available board controls
- **THEN** no column-management controls are exposed

### Requirement: Responsive horizontal board layout
The board SHALL keep all columns in one horizontal row and shall provide horizontal scrolling on narrow viewports instead of wrapping columns.

#### Scenario: Narrow viewport
- **WHEN** the viewport width is narrower than the combined fixed column width
- **THEN** all columns remain in one row and the board scrolls horizontally

### Requirement: Board-level actions and feedback
The board SHALL provide task creation and manual refresh from board-level controls and SHALL show clear loading, empty, error, priority, and per-column count states.

#### Scenario: Board-level controls are available
- **WHEN** the board is displayed
- **THEN** task creation and refresh actions are available outside task cards

#### Scenario: Board state feedback
- **WHEN** loading, an empty column or board, or an operation error occurs
- **THEN** the interface presents a clear corresponding loading, empty, or error state

### Requirement: ReUI visual reference
The board SHALL closely follow the Kanban board with dynamic overlay reference for card presentation, column framing, spacing, typography, hierarchy, drag overlay, and drag feedback, with fixed-column requirements taking precedence.

#### Scenario: Board is compared with reference
- **WHEN** the board is displayed at desktop or narrow viewport width
- **THEN** card, column, spacing, typography, hierarchy, and drag-feedback styling remain consistent and recognizable relative to the required reference

**BR Traceability:** BR-01.03, BR-02.01-BR-02.06, BR-06.01-BR-06.07
