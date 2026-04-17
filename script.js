const dueDate = new Date("2026-03-01T18:00:00Z");
const timeEl = document.getElementById("time-remaining");
const checkbox = document.getElementById("todo-complete");
const card = document.querySelector('[data-testid="test-todo-card"]');
const statusText = document.getElementById("status-text");

function updateTimeRemaining() {
    const now = new Date();
    const diff = dueDate - now;

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    let text = "";

    if (diff < 0) {
        const overdueMinutes = Math.abs(minutes); 
        const overdueHours = Math.abs(hours); 
        const overdueDays = Math.abs(days); 
        
        if (overdueMinutes < 60) { 
            text = `Overdue by ${overdueMinutes} minute${overdueMinutes !== 1 ? "s" : ""}`;
        } else if (overdueHours < 24) { 
            text = `Overdue by ${overdueHours} hour${overdueHours !== 1 ? "s" : ""}`; 
        } else { 
            text = `Overdue by ${overdueDays} day${overdueDays !== 1 ? "s" : ""}`; 
        }

    } else if (minutes < 1) {
        text = "Due now!";
    } else if (minutes < 60) { 
        text = `Due in ${minutes} minute${minutes !== 1 ? "s" : ""}`;
    } else if (hours < 24) {
        text = `Due in ${hours} hour${hours !== 1 ? "s" : ""}`;
    } else if (days === 1) {
        text = "Due tomorrow";
    } else {
        text = `Due in ${days} days`;
    }

    timeEl.textContent = text;
}

updateTimeRemaining();
setInterval(updateTimeRemaining, 60000);

// Checkbox behavior
checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
        card.classList.add("done");
        statusText.textContent = "Done";
    } else {
        card.classList.remove("done");
        statusText.textContent = "Pending";
    }
});

// Buttons
document.querySelector('[data-testid="test-todo-edit-button"]')
    .addEventListener("click", () => {
        console.log("edit clicked");
    });

document.querySelector('[data-testid="test-todo-delete-button"]')
    .addEventListener("click", () => {
        alert("Delete clicked");
    });
