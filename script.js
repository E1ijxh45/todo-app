const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filters = document.getElementById("filters");
const counter = document.getElementById("counter");
const emptyMessage = document.getElementById("emptyMessage");
const clearBtn = document.getElementById("clearBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {
        if (currentFilter === "active" && task.done) return;
        if (currentFilter === "completed" && !task.done) return;

        const li = document.createElement("li");
        li.textContent = task.text;
        li.dataset.index = index;
        if (task.done) li.classList.add("done");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    emptyMessage.hidden = taskList.children.length > 0;

    const left = tasks.filter(function (t) { return !t.done; }).length;
    counter.textContent = left + (left === 1 ? " item left" : " items left");

    document.querySelectorAll("#filters button").forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.filter === currentFilter);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return;

    tasks.push({ text: text, done: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
}

taskList.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li) return;

    const index = Number(li.dataset.index);

    if (event.target.classList.contains("delete-btn")) {
        tasks.splice(index, 1);
    } else {
        tasks[index].done = !tasks[index].done;
    }

    saveTasks();
    renderTasks();
});

filters.addEventListener("click", function (event) {
    const filter = event.target.dataset.filter;
    if (!filter) return;

    currentFilter = filter;
    renderTasks();
});

clearBtn.addEventListener("click", function () {
    tasks = tasks.filter(function (t) { return !t.done; });
    saveTasks();
    renderTasks();
});

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") addTask();
});

renderTasks();