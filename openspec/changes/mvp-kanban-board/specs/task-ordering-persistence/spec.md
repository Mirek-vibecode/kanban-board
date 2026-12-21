# Spec Delta

## Purpose

Defines drag-and-drop task moves and reorders, saved board state, refresh, overlay feedback, and failure recovery.

## ADDED Requirements

### Requirement: Drag-and-drop ordering
Users SHALL be able to rearrange tasks within a column and move tasks between columns using drag and drop.

#### Scenario: Reorder within a column
- **WHEN** a user drags a task to a valid position within its current column
- **THEN** the task is placed at the chosen position

#### Scenario: Move between columns
- **WHEN** a user drags a task to a valid position in another column
- **THEN** the task moves to that column and position

#### Scenario: Drop into empty column
- **WHEN** a user drags a task onto an empty destination column
- **THEN** the task is placed in the empty column

### Requirement: Drag overlay and feedback
The application SHALL show a visible overlay representing the dragged task above the board and SHALL provide clear valid-target drag feedback.

#### Scenario: Active drag
- **WHEN** a user starts dragging a task
- **THEN** a task overlay remains visible above the board

### Requirement: Durable ordering persistence
A successful task move or reorder SHALL update the displayed board and saved state without duplication or loss and SHALL remain saved after reopening the application.

#### Scenario: Successful persisted move
- **WHEN** a valid drop is successfully saved
- **THEN** the board displays the task once at the chosen position and reopening the application preserves it

### Requirement: Cancel, invalid drop, and save failure recovery
Cancelling a drag, dropping outside a valid target, or failing to save SHALL restore the task to its previous column and position; save failure SHALL show meaningful feedback.

#### Scenario: Cancel or invalid drop
- **WHEN** a user cancels a drag or drops outside a valid target
- **THEN** the task remains or is restored at its previous column and position

#### Scenario: Save failure
- **WHEN** a valid drop cannot be saved
- **THEN** the board restores the previous position and shows meaningful failure feedback

### Requirement: Manual refresh
Users SHALL be able to manually refresh the board to retrieve saved changes.

#### Scenario: Refresh saved board
- **WHEN** a user invokes refresh
- **THEN** the board retrieves and displays the currently saved task, comment, column, and ordering state

**BR Traceability:** BR-05.01-BR-05.08
