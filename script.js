const dueDate = new Date("2026-03-01T18:00:00Z");
const timeEl = document.getElementById("timeRemaining");

function updateTime() {
  const now = new Date();
  const diff = dueDate - now;

  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  let text = "";

  if (diff < 0) {
    text = `Overdue by ${Math.abs(hours)} hours`;
  } else if (minutes < 1) {
    text = "Due now!";
  } else if (hours < 24) {
    text = `Due in ${hours} hours`;
  } else if (days === 1) {
    text = "Due tomorrow";
  } else {
    text = `Due in ${days} days`;
  }

  timeEl.textContent = text;
}

updateTime();
setInterval(updateTime, 60000);

// Checkbox
const checkbox = document.getElementById("todoCheck");
const card = document.querySelector("article");
const status = document.getElementById("statusText");

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    card.classList.add("completed");
    status.textContent = "Done";
  } else {
    card.classList.remove("completed");
    status.textContent = "Pending";
  }
});

// Buttons
document.querySelector('[data-testid="test-todo-edit-button"]')
  .addEventListener("click", () => console.log("edit clicked"));

document.querySelector('[data-testid="test-todo-delete-button"]')
  .addEventListener("click", () => alert("Delete clicked"));