let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let text = document.getElementById("taskInput").value;
  let category = document.getElementById("category").value;
  let priority = document.getElementById("priority").value;
  let dueDate = document.getElementById("dueDate").value;

  if (text === "") return;

  tasks.push({
    text,
    category,
    priority,
    dueDate,
    completed: false
  });

  document.getElementById("taskInput").value = "";
  saveTasks();
  displayTasks();
}

function displayTasks(filter = "all") {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  let filtered = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  filtered.forEach((task, index) => {
    let li = document.createElement("li");
    li.className = task.priority.toLowerCase();

    li.innerHTML = `
      <strong>${task.text}</strong><br>
      ${task.category} | ${task.dueDate} | ${task.priority}
      <br>
      <button onclick="toggleTask(${index})">✔</button>
      <button onclick="deleteTask(${index})">❌</button>
    `;

    if (task.completed) li.classList.add("completed");

    list.appendChild(li);
  });

  updateProgress();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  displayTasks();
}

function filterTasks(type) {
  displayTasks(type);
}

function searchTask() {
  let search = document.getElementById("search").value.toLowerCase();
  let items = document.querySelectorAll("#taskList li");

  items.forEach(item => {
    item.style.display = item.innerText.toLowerCase().includes(search)
      ? "block"
      : "none";
  });
}

function updateProgress() {
  let completed = tasks.filter(t => t.completed).length;
  let total = tasks.length;

  let percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    Math.round(percent) + "% Completed";
}

displayTasks();