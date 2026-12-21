# Spec Delta

## Purpose

Defines task comment creation, editing, deletion, timestamps, and presentation within task details and card previews.

## ADDED Requirements

### Requirement: Task comment CRUD
The application SHALL allow a user to add, edit, and delete comments for a task.

#### Scenario: Add comment
- **WHEN** a user submits a valid comment on a task
- **THEN** the comment is saved and displayed in task details

#### Scenario: Edit comment
- **WHEN** a user edits an existing comment
- **THEN** the updated comment is saved and displayed

#### Scenario: Delete comment
- **WHEN** a user deletes an existing comment
- **THEN** the comment is removed from task details and card previews

### Requirement: Comment timestamps
The application SHALL record a creation timestamp for each comment.

#### Scenario: Comment creation
- **WHEN** a comment is successfully created
- **THEN** its creation timestamp is stored and available in task details

### Requirement: Comment preview
The latest comment SHALL be available as a card preview while the complete comment set SHALL remain available in task details.

#### Scenario: Task card with comments
- **WHEN** a task has one or more comments
- **THEN** the card shows a preview of the latest comment

#### Scenario: Task card without comments
- **WHEN** a task has no comments
- **THEN** the card does not show a comment preview

**BR Traceability:** BR-04.01-BR-04.02, BR-03.06
