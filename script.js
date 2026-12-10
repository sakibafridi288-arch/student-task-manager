const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Load saved tasks on page load
document.addEventListener('DOMContentLoaded', loadTasks);
addTaskBtn.addEventListener('click', addTask);

function addTask() {
    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (text === '') {
        alert('Please enter a task!');
        return;
    }

    const task = {
        id: Date.now(),
        text: text,
        priority: priority,
        completed: false
    };

    createTaskElement(task);
    saveTaskToLocalStorage(task);
    taskInput.value = '';
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.setAttribute('data-id', task.id);
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
        <div>
            <span class="task-text">${task.text}</span>
            <span class="badge ${task.priority}">${task.priority}</span>
        </div>
        <div class="actions">
            <button class="complete-btn" onclick="toggleComplete(${task.id})">Done</button>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `;

    taskList.appendChild(li);
}

function toggleComplete(id) {
    let tasks = getTasksFromLocalStorage();
    tasks = tasks.map(task => {
        if (task.id === id) task.completed = !task.completed;
        return task;
    });
    localStorage.setItem('studentTasks', JSON.stringify(tasks));
    refreshTaskList();
}

function deleteTask(id) {
    let tasks = getTasksFromLocalStorage();
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('studentTasks', JSON.stringify(tasks));
    refreshTaskList();
}

function saveTaskToLocalStorage(task) {
    const tasks = getTasksFromLocalStorage();
    tasks.push(task);
    localStorage.setItem('studentTasks', JSON.stringify(tasks));
}

function getTasksFromLocalStorage() {
    return JSON.parse(localStorage.getItem('studentTasks')) || [];
}

function loadTasks() {
    const tasks = getTasksFromLocalStorage();
    tasks.forEach(task => createTaskElement(task));
}

function refreshTaskList() {
    taskList.innerHTML = '';
    loadTasks();
}