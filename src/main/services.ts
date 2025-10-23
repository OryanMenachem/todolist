import storageHandling from "../storageHandling.js";
import type { SingleTaskStorage } from "../storageHandling.js";
import { storageGetTasksStorage } from "../storageHandling.js";

function initTodoTasksContainer() {
  const tasksTodo = storageGetTasksStorage().todo;
  const todoTasksContainer = document.querySelector<HTMLDivElement>(
    "#todo-tasks-container"
  );

  if (!tasksTodo) {
    return;
  }

  for (const task of tasksTodo) {
    const singleTask = generateSingleTaskContainer();
    singleTask.id = task.id;
    singleTask.querySelector<HTMLParagraphElement>(
      ".task-description"
    ).textContent = task.description;
    todoTasksContainer.append(singleTask);
  }
}

function initDoneTasksContainer() {
  const tasksDone = storageGetTasksStorage().done;
  const doneTasksContainer = document.querySelector<HTMLDivElement>(
    "#done-tasks-container"
  );
  if (!tasksDone) {
    return;
  }
  for (const task of tasksDone) {
    const singleTask = generateSingleTaskContainer();
    singleTask.id = task.id;
    singleTask.querySelector<HTMLParagraphElement>(
      ".task-description"
    ).textContent = task.description;
    singleTask
      .querySelector(".buttons-container")
      .querySelector(".edit-task-btn")
      .remove();
    singleTask
      .querySelector(".buttons-container")
      .querySelector(".done-task-btn").textContent = "return";
    doneTasksContainer.append(singleTask);
  }
}

function handleInputTask(): void {
  const inputTask = document.querySelector<HTMLInputElement>("#input-task");
  const todoTasksContainer = document.querySelector<HTMLDivElement>(
    "#todo-tasks-container"
  );

  inputTask!.onkeydown = (e) => {
    if (e.key == "Enter" && inputTask!.value.trim()) {
      e.preventDefault();
      const singleTask = generateSingleTaskContainer();
      const taskDescription =
        singleTask.querySelector<HTMLParagraphElement>(".task-description");
      taskDescription!.textContent = inputTask!.value.trim();

      const task: SingleTaskStorage = {
        id: singleTask.id,
        description: taskDescription.textContent,
      };
      storageHandling.addToTodo(task);

      todoTasksContainer!.append(singleTask!);
      inputTask!.value = "";
    }
  };
}

function generateSingleTaskContainer(): HTMLDivElement {
  const singleTask = document.createElement("div");
  singleTask.classList.add("single-task-container");
  singleTask.id = crypto.randomUUID();
  const taskDescription = document.createElement("p");
  taskDescription.classList.add("task-description");

  const doneTaskBtn = generateDoneTaskBtn();
  const deleteTaskBtn = generateDeleteTaskBtn();
  const editTaskBtn = generateEditTaskBtn();
  const btnContainer = document.createElement("div");
  btnContainer.classList.add("buttons-container");
  btnContainer.append(doneTaskBtn, deleteTaskBtn, editTaskBtn);

  singleTask.append(taskDescription, btnContainer);
  return singleTask;
}

function generateDoneTaskBtn(): HTMLButtonElement {
  const doneTaskBtn = document.createElement("button");
  doneTaskBtn.classList.add("done-task-btn");
  doneTaskBtn.textContent = "done";

  let done = false;
  doneTaskBtn.onclick = () => {
    const singleTask = doneTaskBtn.parentElement?.parentElement;
    const id = singleTask.id;
    if (!done) {
      singleTask?.querySelector(".edit-task-btn")?.remove();
      document.querySelector("#done-tasks-container")?.append(singleTask!);
      doneTaskBtn.textContent = "return";
      done = true;

      storageHandling.addToDone(id);
    } else {
      const editTaskBtn = generateEditTaskBtn();
      singleTask?.querySelector(".buttons-container")!.append(editTaskBtn);
      document.querySelector("#todo-tasks-container")?.append(singleTask!);
      doneTaskBtn.textContent = "done";
      done = false;
      storageHandling.returnTaskToTodo(id);
    }
  };
  return doneTaskBtn;
}

function generateDeleteTaskBtn(): HTMLButtonElement {
  const deleteTaskBtn = document.createElement("button");
  deleteTaskBtn.classList.add("delete-task-btn");
  deleteTaskBtn.textContent = "🗑️";
  deleteTaskBtn.onclick = () => {
    const singleTask = deleteTaskBtn.parentElement?.parentElement;
    singleTask!.remove();

    const id = singleTask.id;
    storageHandling.removeTask(id);
  };
  return deleteTaskBtn;
}

function generateEditTaskBtn(): HTMLButtonElement {
  const editTaskBtn = document.createElement("button");
  editTaskBtn.classList.add("edit-task-btn");
  editTaskBtn.textContent = "✏️";
  editTaskBtn.onclick = () => {
    const singleTask = editTaskBtn.parentElement?.parentElement;
    const taskDescription =
      singleTask?.querySelector<HTMLParagraphElement>(".task-description");
    const taskDescriptionBeforeEditing = taskDescription.textContent;
    taskDescription?.setAttribute("contenteditable", "true");
    taskDescription!.focus();

    taskDescription.onkeydown = (e) => {
      if (e.key == "Enter" || e.key == "Escape") {
        if (e.key == "Enter") {
          const task: SingleTaskStorage = {
            id: singleTask.id,
            description: taskDescription.textContent,
          };
          storageHandling.updateTask(task);
        }

        if (e.key == "Escape") {
          taskDescription!.textContent = taskDescriptionBeforeEditing;
        }
        e.preventDefault();
        taskDescription.blur();
        taskDescription.setAttribute("contenteditable", "false");
      }
    };
  };
  return editTaskBtn;
}

function handleDeleteAllTasksBtn(): void {
  const deleteAllTasksBtn = document.querySelector<HTMLButtonElement>(
    "#delete-all-tasks-btn"
  );
  deleteAllTasksBtn!.onclick = () => {
    document
      .querySelector("#todo-tasks-container")!
      .querySelectorAll(".single-task-container")!
      .forEach((task) => task.remove());

    document
      .querySelector("#done-tasks-container")!
      .querySelectorAll(".single-task-container")!
      .forEach((task) => task.remove());

    storageHandling.removeSomeTasks(true);
  };
}

function handleDeleteDoneTasksBtn(): void {
  const deleteAllTasksBtn = document.querySelector<HTMLButtonElement>(
    "#delete-done-tasks-btn"
  );
  deleteAllTasksBtn!.onclick = () => {
    document
      .querySelector("#done-tasks-container")!
      .querySelectorAll(".single-task-container")!
      .forEach((task) => task.remove());

    storageHandling.removeSomeTasks(null, "done");
  };
}

function activeHandleing(): void {
  initTodoTasksContainer();
  initDoneTasksContainer();
  handleInputTask();
  generateEditTaskBtn();
  handleDeleteAllTasksBtn();
  handleDeleteDoneTasksBtn();
}

activeHandleing();
