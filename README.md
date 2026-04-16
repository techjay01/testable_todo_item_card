# Todo Card Component

A clean, accessible, and responsive Todo / Task Card built with **HTML, CSS, and vanilla JavaScript**.  
This project is designed for component testing, accessibility validation, and frontend UI practice.

---

## Live Features

- Task card UI with modern design
- Priority and status indicators
- Countdown / time-remaining logic (auto-updates)
- Due date formatting
- Completion toggle with visual feedback
- Editable and deletable task actions (dummy handlers)
- Responsive layout (mobile → desktop)
- Fully keyboard accessible

---

## Tech Stack

- HTML5 (semantic structure)
- CSS3 (Flexbox, responsive design)
- Vanilla JavaScript (DOM manipulation + time logic)

---

## Features Breakdown

### Task Card
Displays a single todo item inside a styled card layout.

### Time Remaining
Automatically calculates time left until due date:
- "Due now!"
- "Due in X minutes/hours/days"
- "Overdue by X time"

Updates every 60 seconds.

### Completion Toggle
- Checkbox marks task as complete
- Strikes through title when done
- Updates status to "Done"

### Priority & Status
- Priority badge (e.g. High)
- Status indicator (Pending / Done)

### Tags
Supports multiple category tags like:
- work
- urgent
- design

### Actions
- Edit button (logs to console)
- Delete button (shows alert)

---

## Responsive Design

- Mobile: full-width stacked layout
- Desktop: centered card (max-width 480px)
- No overflow issues on small screens (320px+ supported)

---

## Accessibility

- Semantic HTML (`article`, `time`, `button`, `label`)
- Keyboard navigable (Tab-friendly)
- Focus outlines visible
- ARIA labels on interactive elements
- Screen-reader friendly structure

---

## Testing Attributes

This project includes required `data-testid` attributes for automated testing:

- `test-todo-card`
- `test-todo-title`
- `test-todo-description`
- `test-todo-priority`
- `test-todo-status`
- `test-todo-due-date`
- `test-todo-time-remaining`
- `test-todo-complete-toggle`
- `test-todo-tags`
- `test-todo-edit-button`
- `test-todo-delete-button`

---

## Live Demo

You can view the live project here:  
https://todo-itemcard.netlify.app/

---

## How to Run

1. Clone or download the project  
2. Open the folder in VS Code  
3. Open `index.html` in your browser  
   - OR use the Live Server extension for auto-refresh


---

## Notes

- No frameworks used (pure frontend)
- Time remaining is based on a fixed due date: March 1, 2026 18:00 UTC
- Edit/Delete buttons are placeholders for future backend integration

---

## Purpose

This project is built for:

- Frontend component testing practice
- UI/UX layout skills
- Accessibility compliance practice
- JavaScript DOM + time-based logic

---

## Author

Mbamara Joshua - Jay Tech
