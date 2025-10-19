var taskId = 0;
function initMain() {
    document.title = "Todo List";
    var root = document.querySelector("#root");
    if (root) {
        var title = mainTitle();
        var container = mainContainer();
        root.append(title, container);
    }
    else {
        console.log("Root tag not found");
    }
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
    var todoTasksContainer = todoTasks();
    var tasksDoneContainer = tasksDone();
    var input = inputTask(todoTasksContainer, tasksDoneContainer);
    mainContainer.append(input, todoTasksContainer, tasksDoneContainer);
    return mainContainer;
}
function todoTasks() {
    var todoTasksContainer = document.createElement("section");
    todoTasksContainer.id = "todo-tasks-container";
    var title = document.createElement("h2");
    title.textContent = "Todo";
    title.id = "todo-title";
    todoTasksContainer.appendChild(title);
    return todoTasksContainer;
}
function tasksDone() {
    var tasksDoneContainer = document.createElement("section");
    tasksDoneContainer.id = "tasks-done-container";
    var title = document.createElement("h2");
    title.textContent = "Done";
    title.id = "done-title";
    tasksDoneContainer.appendChild(title);
    return tasksDoneContainer;
}
function inputTask(todoTasksContainer, tasksDoneContainer) {
    var inputTask = document.createElement("input");
    inputTask.id = "input-task";
    inputTask.setAttribute("placeholder", "Type a task and press Enter to save");
    inputTask.addEventListener("keydown", function (e) {
        var taskDescription = e.key == "Enter" ? inputTask.value : false;
        if (taskDescription) {
            var singleTask = singleTaskContainer(taskDescription, todoTasksContainer, tasksDoneContainer);
            if (todoTasksContainer) {
                todoTasksContainer.appendChild(singleTask);
            }
        }
    });
    return inputTask;
}
function singleTaskContainer(taskDescription, todoTasksContainer, tasksDoneContainer) {
    var singleTaskContainer = document.createElement("div");
    singleTaskContainer.classList.add("single-task-container");
    singleTaskContainer.id = String(taskId);
    taskId++;
    var singleTaskDescription = document.createElement("p");
    singleTaskDescription.textContent = taskDescription;
    singleTaskDescription.classList.add("task-description");
    var doneTask = doneTaskBtn(todoTasksContainer, tasksDoneContainer);
    var deleteTask = deleteTaskBtn();
    var btnContainer = document.createElement("div");
    btnContainer.append(doneTask, deleteTask);
    singleTaskContainer.append(singleTaskDescription, btnContainer);
    return singleTaskContainer;
}
function doneTaskBtn(todoTasksContainer, tasksDoneContainer) {
    var done = false;
    var doneTask = document.createElement("button");
    doneTask.classList.add("done-task-btn");
    doneTask.textContent = "done";
    doneTask.onclick = function () {
        var _a;
        var taskToDone = (_a = doneTask.parentElement) === null || _a === void 0 ? void 0 : _a.parentElement;
        if (taskToDone) {
            if (!done) {
                tasksDoneContainer.appendChild(taskToDone);
                doneTask.textContent = "revert";
                done = true;
            }
            else {
                todoTasksContainer.appendChild(taskToDone);
                doneTask.textContent = "done";
                done = false;
            }
        }
    };
    return doneTask;
}
function deleteTaskBtn() {
    var deleteTask = document.createElement("button");
    deleteTask.classList.add("delete-task-btn");
    deleteTask.textContent = "🗑️";
    deleteTask.onclick = function () {
        var _a;
        var taskTodeleted = (_a = deleteTask.parentElement) === null || _a === void 0 ? void 0 : _a.parentElement;
        taskTodeleted === null || taskTodeleted === void 0 ? void 0 : taskTodeleted.remove();
    };
    return deleteTask;
}
initMain();
