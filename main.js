function initMain() {
    document.title = "Todo List";
    var root = document.querySelector("#root");
    var title = mainTitle();
    var container = mainContainer();
    root.append(title, container);
}
function mainTitle() {
    var mainTitle = document.createElement("h1");
    mainTitle.id = "main-title";
    mainTitle.textContent = "Todo List";
    return mainTitle;
}
function mainContainer() {
    var mainContainer = document.createElement("main");
    mainContainer.id = "main-container";
    var todoTasksContainer = tasksContainer("todo");
    var tasksDoneContainer = tasksContainer("done");
    var inputTaskField = inputTask(todoTasksContainer, tasksDoneContainer);
    var deleteAllTasksBtn = deleteAllTasksButton(todoTasksContainer, tasksDoneContainer);
    var deleteDoneTasksBtn = deleteDoneTasksButton(tasksDoneContainer);
    var deleteButtonsContainer = document.createElement("div");
    deleteButtonsContainer.id = "delete-buttons-container";
    deleteButtonsContainer.append(deleteAllTasksBtn, deleteDoneTasksBtn);
    mainContainer.append(inputTaskField, todoTasksContainer, tasksDoneContainer, deleteButtonsContainer);
    return mainContainer;
}
function tasksContainer(containerType) {
    var tasksContainer = document.createElement("section");
    tasksContainer.id = "".concat(containerType, "-tasks-container");
    var title = document.createElement("h2");
    title.textContent = containerType;
    title.id = "".concat(containerType, "-title");
    tasksContainer.append(title);
    return tasksContainer;
}
function inputTask(todoTasksContainer, tasksDoneContainer) {
    var inputTask = document.createElement("input");
    inputTask.id = "input-task";
    inputTask.setAttribute("placeholder", "Type a task and press Enter to save");
    inputTask.onkeydown = function (e) {
        if (e.key == "Enter" && inputTask.value) {
            e.preventDefault();
            var taskDescription = inputTask.value;
            var singleTask = singleTaskContainer(taskDescription, todoTasksContainer, tasksDoneContainer);
            todoTasksContainer.appendChild(singleTask);
        }
    };
    return inputTask;
}
function singleTaskContainer(taskDescription, todoTasksContainer, tasksDoneContainer) {
    var singleTaskContainer = document.createElement("div");
    singleTaskContainer.classList.add("single-task-container");
    var singleTaskDescription = document.createElement("p");
    singleTaskDescription.textContent = taskDescription;
    singleTaskDescription.classList.add("task-description");
    var doneTaskBtn = doneTaskButton(todoTasksContainer, tasksDoneContainer, singleTaskContainer);
    var deleteTaskBtn = deleteTaskButton();
    var editTaskBtn = editTaskButton(singleTaskDescription);
    var btnContainer = document.createElement("div");
    btnContainer.classList.add("buttons-container");
    btnContainer.append(doneTaskBtn, deleteTaskBtn, editTaskBtn);
    singleTaskContainer.append(singleTaskDescription, btnContainer);
    return singleTaskContainer;
}
function doneTaskButton(todoTasksContainer, tasksDoneContainer, singleTaskContainer) {
    var done = false;
    var doneTaskBtn = document.createElement("button");
    doneTaskBtn.classList.add("done-task-btn");
    doneTaskBtn.textContent = "done";
    var editTaskBtn;
    console.log(singleTaskContainer.querySelector("div")); //////
    doneTaskBtn.onclick = function () {
        var _a, _b, _c, _d;
        var doneTask = (_a = doneTaskBtn.parentElement) === null || _a === void 0 ? void 0 : _a.parentElement;
        if (doneTask) {
            if (!done) {
                (_c = (_b = singleTaskContainer
                    .querySelector(".buttons-container")) === null || _b === void 0 ? void 0 : _b.querySelector(".edit-task-btn")) === null || _c === void 0 ? void 0 : _c.remove();
                tasksDoneContainer.appendChild(doneTask);
                doneTaskBtn.textContent = "revert";
                done = true;
            }
            else {
                (_d = doneTask.querySelector("div")) === null || _d === void 0 ? void 0 : _d.append(editTaskBtn);
                todoTasksContainer.appendChild(doneTask);
                doneTaskBtn.textContent = "done";
                done = false;
            }
        }
    };
    return doneTaskBtn;
}
function deleteTaskButton() {
    var deleteTask = document.createElement("button");
    deleteTask.classList.add("delete-task-btn");
    deleteTask.textContent = "🗑️";
    deleteTask.onclick = function () {
        var _a, _b;
        (_b = (_a = deleteTask.parentElement) === null || _a === void 0 ? void 0 : _a.parentElement) === null || _b === void 0 ? void 0 : _b.remove();
    };
    return deleteTask;
}
function editTaskButton(taskDescription) {
    var taskBeforeEditing = taskDescription.textContent;
    var editTaskBtn = document.createElement("button");
    editTaskBtn.classList.add("edit-task-btn");
    editTaskBtn.textContent = "edit";
    editTaskBtn.onclick = function () {
        taskDescription === null || taskDescription === void 0 ? void 0 : taskDescription.setAttribute("contenteditable", "true");
        taskDescription === null || taskDescription === void 0 ? void 0 : taskDescription.focus();
    };
    taskDescription.onkeydown = function (e) {
        if (e.key == "Enter") {
            e.preventDefault();
            taskDescription === null || taskDescription === void 0 ? void 0 : taskDescription.blur();
            taskDescription === null || taskDescription === void 0 ? void 0 : taskDescription.setAttribute("contenteditable", "false");
        }
        else if (e.key == "Escape") {
            e.preventDefault();
            // taskDescription?.textContent = taskBeforeEditing;
            taskDescription === null || taskDescription === void 0 ? void 0 : taskDescription.blur();
            taskDescription === null || taskDescription === void 0 ? void 0 : taskDescription.setAttribute("contenteditable", "false");
        }
    };
    return editTaskBtn;
}
function deleteAllTasksButton(todoTasksContainer, tasksDoneContainer) {
    var deleteAllTasksBtn = document.createElement("button");
    deleteAllTasksBtn.id = "delete-all-tasks-btn";
    deleteAllTasksBtn.textContent = "🗑️ all";
    deleteAllTasksBtn.onclick = function () {
        todoTasksContainer.innerHTML = "";
        tasksDoneContainer.innerHTML = "";
    };
    return deleteAllTasksBtn;
}
function deleteDoneTasksButton(tasksDoneContainer) {
    var deleteDoneTasksBtn = document.createElement("button");
    deleteDoneTasksBtn.id = "delete-done-tasks-btn";
    deleteDoneTasksBtn.textContent = "🗑️ done";
    deleteDoneTasksBtn.onclick = function () {
        tasksDoneContainer.innerHTML = "";
    };
    return deleteDoneTasksBtn;
}
initMain();
