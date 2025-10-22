function initMain() {
    document.title = "Todo List";
    const root = document.querySelector("#root");
    const title = generateMainTitle();
    const container = generateMainContainer();
    root.append(title, container);
}
function generateMainTitle() {
    const mainTitle = document.createElement("h1");
    mainTitle.id = "main-title";
    mainTitle.textContent = "Todo List";
    return mainTitle;
}
function generateMainContainer() {
    const mainContainer = document.createElement("main");
    mainContainer.id = "main-container";
    const todoTasksContainer = generateTasksContainer("todo");
    const tasksDoneContainer = generateTasksContainer("done");
    const inputTaskField = generateInputTaskField();
    const deleteAllTasksBtn = generateDeleteAllTasksBtn();
    const deleteDoneTasksBtn = generateDeleteDoneTasksBtn();
    const deleteButtonsContainer = document.createElement("div");
    deleteButtonsContainer.id = "delete-buttons-container";
    deleteButtonsContainer.append(deleteAllTasksBtn, deleteDoneTasksBtn);
    mainContainer.append(inputTaskField, todoTasksContainer, tasksDoneContainer, deleteButtonsContainer);
    return mainContainer;
}
function generateTasksContainer(containerType) {
    const tasksContainer = document.createElement("div");
    tasksContainer.id = `${containerType}-tasks-container`;
    const title = document.createElement("h2");
    title.textContent = containerType;
    title.id = `${containerType}-title`;
    tasksContainer.append(title);
    return tasksContainer;
}
function generateInputTaskField() {
    const inputTask = document.createElement("input");
    inputTask.id = "input-task";
    inputTask.setAttribute("placeholder", "Type a task and press Enter to save");
    return inputTask;
}
function generateDeleteAllTasksBtn() {
    const deleteAllTasksBtn = document.createElement("button");
    deleteAllTasksBtn.id = "delete-all-tasks-btn";
    deleteAllTasksBtn.textContent = "🗑️ all";
    return deleteAllTasksBtn;
}
function generateDeleteDoneTasksBtn() {
    const deleteDoneTasksBtn = document.createElement("button");
    deleteDoneTasksBtn.id = "delete-done-tasks-btn";
    deleteDoneTasksBtn.textContent = "🗑️ done";
    return deleteDoneTasksBtn;
}
initMain();
