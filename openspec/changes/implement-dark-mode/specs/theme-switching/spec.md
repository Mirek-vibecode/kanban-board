# Spec Delta

## Purpose

Provide consistent, accessible light and dark presentations of the Kanban board and persist the user's explicit theme choice locally.

## ADDED Requirements

### Requirement: Theme selection control
The application SHALL provide a board-level control that allows the user to choose light or dark theme and SHALL expose the active selection to assistive technology.

#### Scenario: Switch from light to dark
- **WHEN** the application is in light theme and the user activates the control to select dark theme
- **THEN** the application applies dark theme across the board, cards, columns, controls, and dialogs
- **AND** the control reports dark theme as active

#### Scenario: Switch from dark to light
- **WHEN** the application is in dark theme and the user activates the control to select light theme
- **THEN** the application applies light theme across the board, cards, columns, controls, and dialogs
- **AND** the control reports light theme as active

The requirement supports consistent styling and accessible interaction states (BR-06.01 and BR-06.04).

### Requirement: Theme preference initialization
The application SHALL use an explicitly saved theme preference when present and SHALL otherwise use the operating system's preferred color scheme.

#### Scenario: Saved preference exists
- **WHEN** the application starts and a valid saved light or dark preference exists
- **THEN** the application applies that preference

#### Scenario: No saved preference exists
- **WHEN** the application starts and no saved preference exists
- **THEN** the application applies the operating system's preferred light or dark scheme

The requirement supports readable, consistent UI presentation (BR-06.01 and BR-06.04).

### Requirement: Theme preference persistence
The application SHALL persist an explicitly selected light or dark theme in browser local storage and SHALL restore it on later application visits.

#### Scenario: User selects a theme
- **WHEN** the user explicitly selects light or dark theme
- **THEN** the selected theme is retained when the application is reloaded or reopened

#### Scenario: Stored preference is invalid or unavailable
- **WHEN** the saved preference is not a supported theme or browser local storage is unavailable
- **THEN** the application continues to operate using the operating system preference or light theme fallback

This behavior is local to the frontend; it does not introduce backend or task data changes (BR-01.05).
