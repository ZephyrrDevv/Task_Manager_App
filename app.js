const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const taskCount = document.getElementById("taskCount");

let storeItem = [];

function TaskFunction() {
  let userTask = taskInput.value;
  if (userTask.trim() === "") return;

  let taskObject = {
    name: userTask,
    completed: false,
  };
  storeItem.push(taskObject);

  localStorage.setItem("tasks", JSON.stringify(storeItem));

  renderUI();
}

function renderUI() {
  taskList.innerHTML = "";
  for (let i = 0; i < storeItem.length; i++) {
    const task = storeItem[i];
    const taskName = document.createElement("li");

    taskName.innerHTML = `<span>${storeItem[i].name}</span>
    <div class="actions">
    <button class="complete-btn">✔</button>
    <button class="delete-btn">✖</button>
    </div>`;

    taskName.dataset.index = i;

    if (storeItem[i].completed) {
      taskName.classList.add("completed");
    }

    taskList.appendChild(taskName);
  }

  taskCount.textContent = storeItem.length;
}

taskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const index = event.target.closest("li").dataset.index;
    storeItem.splice(index, 1);
    localStorage.setItem("tasks", JSON.stringify(storeItem));
    renderUI();
  }
  if (event.target.classList.contains("complete-btn")) {
    const index = event.target.closest("li").dataset.index;
    storeItem[index].completed = !storeItem[index].completed;
    localStorage.setItem("tasks", JSON.stringify(storeItem));
    renderUI();
  }
});

const saved = localStorage.getItem("tasks");
if (saved) {
  storeItem = JSON.parse(saved);
  renderUI();
}

addBtn.onclick = TaskFunction;

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    TaskFunction();
  }
});
