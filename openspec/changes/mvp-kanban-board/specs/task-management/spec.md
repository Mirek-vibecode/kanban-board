# Spec Delta

## Purpose

Defines task CRUD and the core task properties shown in cards and task details for the Phase 1 single-user board.

## ADDED Requirements

### Requirement: Task CRUD
The application SHALL allow a user to create, view, edit, and delete tasks.

#### Scenario: Create task
- **WHEN** a user submits a task with a title
- **THEN** the task is created and displayed in the selected or default board column

#### Scenario: Create task without title
- **WHEN** a user submits a task without a title
- **THEN** the task is not created and meaningful validation feedback is shown

#### Scenario: Edit and delete task
- **WHEN** a user edits or deletes an existing task
- **THEN** the saved task changes or removal are reflected on the board

### Requirement: Core task properties
Each task SHALL have a mandatory title and MAY contain description, priority, assignee name, due date, and labels; creation date SHALL be recorded automatically and displayed read-only.

#### Scenario: Supported priority
- **WHEN** a user sets task priority
- **THEN** only Low, Medium, High, or Critical can be selected

#### Scenario: Free-text assignee
- **WHEN** a user enters an assignee
- **THEN** the assignee is stored and displayed as free-text without requiring a user account

#### Scenario: Creation date is read-only
- **WHEN** a task is created or viewed
- **THEN** the creation date is recorded automatically and cannot be edited

### Requirement: Task card presentation
Task cards SHALL display title, priority, due date, labels, and a preview of the latest comment when comments exist; full comments SHALL be available in task details.

#### Scenario: Card summary
- **WHEN** a task with priority, due date, labels, and comments is displayed
- **THEN** the card presents the required summary fields and latest-comment preview

#### Scenario: Task details
- **WHEN** a user opens task details
- **THEN** the full supported task properties and comments are available

**BR Traceability:** BR-03.01-BR-03.06
