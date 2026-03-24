const modal = document.querySelector(".modal");
const form = document.getElementById("task-form");
const title = document.getElementById("title");
const desc = document.getElementById("desc");
const date = document.getElementById("date");

let editing = null;
let activeColumn = null;

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".create-task").forEach(btn => {
    btn.addEventListener("click", (e) => {
      activeColumn = e.target.parentElement.querySelector(".task-list").dataset.column;
      openModal();
    });
  });

  document.getElementById("cancel").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => e.target === modal && closeModal());
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    save();
  });

  setupDragDrop();
});

function save() {
  const titleVal = title.value.trim();
  const descVal = desc.value.trim();
  const dateVal = date.value;

  if (!titleVal) return;

  if (editing) {
    editing.querySelector(".task-title").textContent = titleVal;
    editing.querySelector(".task-description").textContent = descVal;
    editing.querySelector(".task-date").textContent = dateVal || "No date";
  } else {
    const task = document.createElement("li");
    task.className = "task";
    task.draggable = true;
    task.innerHTML = `
      <h4 class="task-title">${titleVal}</h4>
      <p class="task-description">${descVal}</p>
      <small class="task-date">${dateVal || "No date"}</small>
      <div class="task-actions">
        <button class="btn btn-delete edit">✏️ Edit</button>
        <button class="btn btn-delete delete">🗑️ Delete</button>
      </div>
    `;
    document.querySelector(`[data-column="${activeColumn}"]`).appendChild(task);
    setupTask(task);
  }

  updateCount();
  closeModal();
  form.reset();
}

function setupTask(task) {
  task.addEventListener("dragstart", () => task.classList.add("dragging"));
  task.addEventListener("dragend", () => task.classList.remove("dragging"));

  task.querySelector(".delete").addEventListener("click", () => {
    task.remove();
    updateCount();
  });

  task.querySelector(".edit").addEventListener("click", () => {
    const dateEl = task.querySelector(".task-date");
    title.value = task.querySelector(".task-title").textContent;
    desc.value = task.querySelector(".task-description").textContent;
    date.value = dateEl.textContent === "No date" ? "" : dateEl.textContent;
    editing = task;
    openModal();
  });
}

function setupDragDrop() {
  document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", (e) => {
      e.preventDefault();
      const dragging = document.querySelector(".dragging");
      if (dragging && list !== dragging.parentElement) {
        list.appendChild(dragging);
        updateCount();
      }
    });
  });
}

function openModal() {
  form.reset();
  editing = null;
  modal.classList.add("active");
}

function closeModal() {
  modal.classList.remove("active");
  form.reset();
}

function updateCount() {
  document.querySelectorAll(".column").forEach(col => {
    const count = col.querySelectorAll(".task").length;
    col.querySelector(".task-count").textContent = count;
  });
}