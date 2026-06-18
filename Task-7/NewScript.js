
const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const themeBtn = document.getElementById("themeBtn");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressBar = document.getElementById("progressBar");

let tasks = [];
let currentFilter = "all";

/* Load Tasks */

window.onload = () => {
    const storedTasks = localStorage.getItem("tasks");

    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }

    renderTasks();
};

/* Save Tasks */

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

/* Add Task */

addTaskBtn.addEventListener("click", () => {

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task.");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        dueDate: dueDate.value,
        priority: priority.value,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    dueDate.value = "";
});

/* Render Tasks */

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(
            task => task.completed
        );
    }

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(
            task => !task.completed
        );
    }

    const keyword =
        searchInput.value.toLowerCase();

    filteredTasks =
        filteredTasks.filter(task =>
            task.title
                .toLowerCase()
                .includes(keyword)
        );

    filteredTasks.forEach(task => {

        const card =
            document.createElement("div");

        card.classList.add("task-card");

        card.classList.add(
            task.priority.toLowerCase()
        );

        if (task.completed) {
            card.classList.add("completed");
        }

        card.innerHTML = `
            <div class="task-title">
                ${task.title}
            </div>

            <div class="task-info">
                Due Date:
                ${task.dueDate || "Not Set"}
            </div>

            <div class="task-info">
                Priority:
                ${task.priority}
            </div>

            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})">

                    ${task.completed
                        ? "Undo"
                        : "Complete"}

                </button>

                <button
                    class="edit-btn"
                    onclick="editTask(${task.id})">

                    Edit

                </button>

                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})">

                    Delete

                </button>

            </div>
        `;

        taskList.appendChild(card);
    });

    updateStats();
}

/* Toggle Complete */

function toggleTask(id) {

    tasks.forEach(task => {

        if (task.id === id) {
            task.completed =
                !task.completed;
        }

    });

    saveTasks();
    renderTasks();
}

/* Delete */

function deleteTask(id) {

    tasks =
        tasks.filter(
            task => task.id !== id
        );

    saveTasks();
    renderTasks();
}

/* Edit */

function editTask(id) {

    const task =
        tasks.find(
            task => task.id === id
        );

    const newTitle =
        prompt(
            "Edit Task",
            task.title
        );

    if (
        newTitle !== null &&
        newTitle.trim() !== ""
    ) {
        task.title = newTitle;

        saveTasks();
        renderTasks();
    }
}

/* Search */

searchInput.addEventListener(
    "keyup",
    renderTasks
);

/* Filter Buttons */

document
.querySelectorAll(".filter-btn")
.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            currentFilter =
                btn.dataset.filter;

            renderTasks();
        }
    );

});

/* Update Statistics */

function updateStats() {

    const total =
        tasks.length;

    const completed =
        tasks.filter(
            task => task.completed
        ).length;

    const pending =
        total - completed;

    totalTasks.textContent =
        total;

    completedTasks.textContent =
        completed;

    pendingTasks.textContent =
        pending;

    let percentage = 0;

    if (total > 0) {
        percentage =
            Math.round(
                (completed / total) * 100
            );
    }

    progressBar.style.width =
        percentage + "%";

    progressBar.textContent =
        percentage + "%";
}

/* Dark Mode */

themeBtn.addEventListener(
    "click",
    () => {

        document.body
            .classList
            .toggle("dark");

    }
);