// Select elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add Task Event
addTaskBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  // Left section (checkbox + text)
  const leftDiv = document.createElement("div");
  leftDiv.className = "d-flex align-items-center";

  //  Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "form-check-input me-2";

  // Task text span
  const span = document.createElement("span");
  span.textContent = taskText;

  // Toggle completed when checkbox changes
  checkbox.addEventListener("change", function () {
    if (checkbox.checked) {
      span.classList.add("completed");
    } else {
      span.classList.remove("completed");
    }
  });

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // --- Buttons Container ---
  const btnGroup = document.createElement("div");

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "btn btn-warning btn-sm me-2";

  editBtn.addEventListener("click", function () {
    const newTask = prompt("Edit task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
      span.textContent = newTask.trim();
    }
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm";

  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  btnGroup.appendChild(editBtn);
  btnGroup.appendChild(deleteBtn);

  // Assemble li
  li.appendChild(leftDiv);
  li.appendChild(btnGroup);

  // Add li to ul
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
