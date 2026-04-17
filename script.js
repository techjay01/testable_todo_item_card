let state = {
  title: "Finish Frontend Task",
  description: "Build a clean and accessible todo card component with proper semantics.",
  priority: "High",
  status: "Pending",
  dueDate: new Date("2026-03-01T18:00"),
};

const card = document.querySelector('[data-testid="test-todo-card"]');
const dot = document.querySelector('[data-testid="test-todo-priority-indicator"]');

const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
const form = document.querySelector('[data-testid="test-todo-edit-form"]');

const titleEl = document.querySelector('[data-testid="test-todo-title"]');
const descEl = document.querySelector('[data-testid="test-todo-description"]');
const dueEl = document.getElementById("due-date");
const priorityEl = document.querySelector('[data-testid="test-todo-priority"]');

const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const statusControl = document.querySelector('[data-testid="test-todo-status-control"]');
const statusText = document.getElementById("status-text");

const timeEl = document.getElementById("time-remaining");
const overdueEl = document.getElementById("overdue");

/* Render */
function render() {
  titleEl.textContent = state.title;
  descEl.textContent = state.description;
  statusText.textContent = state.status;
  statusControl.value = state.status;
  priorityEl.textContent = state.priority;

  card.classList.remove("low", "medium", "high");
  card.classList.add(state.priority.toLowerCase());

  dot.className = "priority-dot"; // reset
  dot.classList.add(state.priority.toLowerCase() + "-dot");

  dueEl.textContent = "Due " + state.dueDate.toDateString();

  if (state.status === "Done") {
    checkbox.checked = true;
    timeEl.textContent = "Completed";
  } else {
    checkbox.checked = false;
  }
}

/* Time */
function updateTime() {
  if (state.status === "Done") return;

  const diff = state.dueDate - new Date();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (diff < 0) {
    overdueEl.textContent = "Overdue";
    overdueEl.classList.add("overdue");

    const overdueMins = Math.abs(mins); 
    const overdueHours = Math.abs(hours); 
    const overdueDays = Math.abs(days);

    if (overdueMins < 60) {
      timeEl.textContent = `Overdue by ${overdueMins} min${overdueMins !== 1 ? "s" : ""}`;
    } else if (overdueHours < 24) {
      timeEl.textContent = `Overdue by ${overdueHours} hour${overdueHours !== 1 ? "s" : ""}`;
    } else {
      timeEl.textContent = `Overdue by ${overdueDays} day${overdueDays !== 1 ? "s" : ""}`;
    }

  } else {
    overdueEl.textContent = "";
    overdueEl.classList.remove("overdue");

    if (mins < 1) {
        timeEl.textContent = "Due now!";
    } else if (mins < 60) { 
        timeEl.textContent = `Due in ${mins} minute${mins !== 1 ? "s" : ""}`;
    } else if (hours < 24) {
        timeEl.textContent = `Due in ${hours} hour${hours !== 1 ? "s" : ""}`;
    } else if (days === 1) {
        timeEl.textContent = "Due tomorrow";
    } else {
        timeEl.textContent = `Due in ${days} days`;
    }
  }
}

setInterval(updateTime, 60000);

/* Status Sync */
function syncStatus(val) {
  state.status = val;

  card.classList.remove("done", "in-progress");

  if (val === "Done") {
    checkbox.checked = true;
    card.classList.add("done");
  } else {
    checkbox.checked = false;
  }

  if (val === "In Progress") {
    card.classList.add("in-progress");
  }

  render();
}

checkbox.onchange = () => {
  syncStatus(checkbox.checked ? "Done" : "Pending");
};

statusControl.onchange = (e) => {
  syncStatus(e.target.value);
};

/* Expand */
document.querySelector('[data-testid="test-todo-expand-toggle"]').onclick = (e) => {
  const expanded = e.target.getAttribute("aria-expanded") === "true";
  e.target.setAttribute("aria-expanded", !expanded);
  document.getElementById("desc").classList.toggle("collapsed");
};

/* Edit Mode */
editBtn.onclick = () => {
  form.hidden = false;

  document.getElementById("edit-title").value = state.title;
  document.getElementById("edit-desc").value = state.description;
  document.getElementById("edit-priority").value = state.priority;
  document.getElementById("edit-date").value = state.dueDate.toISOString().slice(0,16);
};

document.querySelector('[data-testid="test-todo-save-button"]').onclick = () => {
  state.title = document.getElementById("edit-title").value;
  state.description = document.getElementById("edit-desc").value;
  state.priority = document.getElementById("edit-priority").value;
  state.dueDate = new Date(document.getElementById("edit-date").value);

  render();
  updateTime();
  form.hidden = true;

  editBtn.focus(); // RETURN FOCUS 
};

document.querySelector('[data-testid="test-todo-cancel-button"]').onclick = () => {
  form.hidden = true;
  editBtn.focus(); // RETURN FOCUS 
};

/* Delete */
document.querySelector('[data-testid="test-todo-delete-button"]').onclick = () => {
  alert("Delete clicked");
};

render();
updateTime();
