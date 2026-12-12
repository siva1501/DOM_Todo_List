const taskInput = document.getElementById("new-task");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

let draggedItem = null;
loadTasksFromLocalStorage();
// add new task
addButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});
function addTask() {
  const taskText = taskInput.value.trim();
  if (!taskText){
    alert("You must write something to add")
    return;
  };
  const li = document.createElement("li");
  li.className = "task-item";
  li.draggable = true;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", toggleCompleted);

  const span = document.createElement("span");
  span.className = "task-next";
  span.textContent = taskText;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", deleteTask);

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  taskInput.value = "";

  li.addEventListener("dragstart", dragStart);
  li.addEventListener("dragover", dragOver);
  li.addEventListener("drop", drop);
  li.addEventListener("dragend", dragEnd);
  saveTasksToLocalStorage();
}
// Toggle completed
function toggleCompleted(e) {
  const li = e.target.closest("li");
  li.classList.toggle("completed", e.target.checked);
  saveTasksToLocalStorage();
}

// Delete task
function deleteTask(e) {
  const li = e.target.closest("li");
  li.remove();
  saveTasksToLocalStorage();
}
function saveTasksToLocalStorage() {
  const tasks = [];
  taskList.querySelectorAll("li").forEach((li) => {
    const text = li.querySelector("span").textContent;
    const completed = li.classList.contains("completed");
    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function loadTasksFromLocalStorage() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(({ text, completed }) => {
    const li = document.createElement("li");
    li.className = "task-item";
    if (completed) li.classList.add("completed");
    li.draggable = true;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;
    checkbox.addEventListener("change", toggleCompleted);

    const span = document.createElement("span");
    span.className = "task-next";
    span.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", deleteTask);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    li.addEventListener("dragstart", dragStart);
    li.addEventListener("dragover", dragOver);
    li.addEventListener("drop", drop);
    li.addEventListener("dragend", dragEnd);
  });
}

// Drag and drop functions
function dragStart(e) {
  draggedItem = this;
  setTimeout(() => (this.style.display = "none"), 0);
}

function dragOver(e) {
  e.preventDefault();
}

function drop(e) {
  e.preventDefault();
  if (draggedItem !== this) {
    const allItems = [...taskList.querySelectorAll("li")];
    const draggedIndex = allItems.indexOf(draggedItem);
    const targetIndex = allItems.indexOf(this);

    if (draggedIndex < targetIndex) {
      this.after(draggedItem);
    } else {
      this.before(draggedItem);
    }
  }
}

function dragEnd() {
  this.style.display = "flex";
  draggedItem = null;
}
