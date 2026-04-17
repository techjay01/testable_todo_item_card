# Todo Card Component — Stage 1a (Advanced Interactive Version)

A fully interactive, stateful, and accessible Todo Card built with **HTML, CSS, and vanilla JavaScript** as part of the HNG Internship Frontend Track (Stage 1a).

This project extends the Stage 0 Todo Card into a more app-like component with editing, status control, expand/collapse behavior, and improved state management.

---

## Live Demo

https://todo-itemcard.netlify.app/

---

## What’s New in Stage 1a (vs Stage 0)

This version introduces stateful interactions and richer UI behavior.

### Major Enhancements

- Edit Mode (full update flow)
  - Edit title, description, priority, and due date
  - Save / Cancel functionality
  - Instant UI updates

- Central State Management
  - Single `state` object controls all data
  - Keeps UI consistent and predictable

- Status Control System
  - Pending / In Progress / Done
  - Fully synced with checkbox and UI

- Expand / Collapse Feature
  - Collapsible description section
  - Accessible toggle with ARIA support

- Priority Visual System
  - Dynamic border and indicator dot
  - Color changes based on priority level

- Time Tracking Improvements
  - Shows:
    - Due in X time
    - Overdue by X time
  - Updates every 60 seconds
  - Stops when task is completed

- Overdue Indicator
  - Visual warning for overdue tasks
  - Red accent styling

---

## Key Design Decisions

### Centralized State
All data is managed in a single object:

```js
state = {
  title,
  description,
  priority,
  status,
  dueDate
}

```

This ensures all UI elements stay in sync.

---

## Render + Sync Pattern

- `render()` → updates UI  
- `syncStatus()` → handles state changes  
- `updateTime()` → manages time logic  

This separation improves structure and maintainability.

---

## Accessibility First

- Semantic HTML (`article`, `form`, `button`, `time`)  
- ARIA attributes for expand/collapse  
- Keyboard navigation support  
- `aria-live="polite"` for time updates  

---

## Features Breakdown

### Edit Mode
- Opens editable form  
- Update task details  
- Save or cancel changes  
- Focus returns to Edit button after closing  

---

### Status System
- Checkbox toggles "Done"  
- Dropdown allows manual status updates  
- Fully synchronized UI state  

---

### Expand / Collapse
- Long description is collapsible  
- Improves readability on small screens  

---

### Time Tracking
- Auto-updates every 60 seconds  
- Shows:
  - Due in minutes/hours/days  
  - Overdue status  
  - Completed state  

---

## Known Limitations

- No backend storage (state resets on refresh)  
- Single-card implementation only  
- No form validation  
- No animations for transitions  
- No undo for delete/edit actions  

---

## Accessibility Notes

- All inputs properly labeled  
- Keyboard navigation supported  
- Focus management in edit mode  
- ARIA attributes for interactive controls  
- Screen reader friendly updates  

---

## Responsiveness

- Mobile: 320px fully supported  
- Tablet: 768px optimized layout  
- Desktop: 1024px centered card  

### Responsive Behavior
- Form stacks vertically on mobile  
- Tags wrap naturally  
- No horizontal overflow  

---

## Testing Attributes

### Stage 0 (still preserved)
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

### Stage 1a additions
- `test-todo-edit-form`
- `test-todo-edit-title-input`
- `test-todo-edit-description-input`
- `test-todo-edit-priority-select`
- `test-todo-edit-due-date-input`
- `test-todo-save-button`
- `test-todo-cancel-button`
- `test-todo-status-control`
- `test-todo-priority-indicator`
- `test-todo-expand-toggle`
- `test-todo-collapsible-section`
- `test-todo-overdue-indicator`

---

## Purpose

This project demonstrates:

- Stateful UI development in vanilla JavaScript  
- DOM synchronization patterns  
- Accessibility-first frontend design  
- Interactive component engineering without frameworks  

---

## Author

Mbamara Joshua — Jay Tech  
Frontend Developer | HNG Internship Stage 1a Submission



