let taskId = 0;

function initMain() {
  document.title = "Todo List";
  const root = document.querySelector("#root");
  if (root) {
    const title = mainTitle();
    const container = mainContainer();
    root.append(title, container);
  } else {
    console.log("Root tag not found");
  }
}

function mainTitle(): HTMLHeadingElement {
  const mainTitle = document.createElement("h1");
  mainTitle.id = "main-title";
  mainTitle.textContent = "Todo List";
  return mainTitle;
}

function mainContainer(): HTMLElement {
  const mainContainer = document.createElement("main");
  mainContainer.id = "main-container";
  const todoTasksContainer = todoTasks();
  const tasksDoneContainer = tasksDone();
  const input = inputTask(todoTasksContainer, tasksDoneContainer);
  mainContainer.append(input, todoTasksContainer, tasksDoneContainer);
  return mainContainer;
}

function todoTasks(): HTMLElement {
  const todoTasksContainer = document.createElement("section");
  todoTasksContainer.id = "todo-tasks-container";
  const title = document.createElement("h2");
  title.textContent = "Todo";
  title.id = "todo-title";
  todoTasksContainer.appendChild(title);
  return todoTasksContainer;
}
function tasksDone(): HTMLElement {
  const tasksDoneContainer = document.createElement("section");
  tasksDoneContainer.id = "tasks-done-container";
  const title = document.createElement("h2");
  title.textContent = "Done";
  title.id = "done-title";
  tasksDoneContainer.appendChild(title);
  return tasksDoneContainer;
}

function inputTask(
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement
): HTMLInputElement {
  const inputTask = document.createElement("input");
  inputTask.id = "input-task";
  inputTask.setAttribute("placeholder", "Type a task and press Enter to save");
  inputTask.addEventListener("keydown", (e) => {
    const taskDescription = e.key == "Enter" ? inputTask.value : false;
    if (taskDescription) {
      const singleTask = singleTaskContainer(
        taskDescription,
        todoTasksContainer,
        tasksDoneContainer
      );

      if (todoTasksContainer) {
        todoTasksContainer.appendChild(singleTask);
      }
    }
  });

  return inputTask;
}

function singleTaskContainer(
  taskDescription: string,
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement
) {
  const singleTaskContainer = document.createElement("div");
  singleTaskContainer.classList.add("single-task-container");
  singleTaskContainer.id = String(taskId);
  taskId++;

  const singleTaskDescription = document.createElement("p");
  singleTaskDescription.textContent = taskDescription;
  singleTaskDescription.classList.add("task-description");

  const doneTask = doneTaskBtn(todoTasksContainer, tasksDoneContainer);
  const deleteTask = deleteTaskBtn();
  const btnContainer = document.createElement("div");
  btnContainer.append(doneTask, deleteTask);

  singleTaskContainer.append(singleTaskDescription, btnContainer);
  return singleTaskContainer;
}

function doneTaskBtn(
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement
): HTMLButtonElement {
  let done = false;

  const doneTask = document.createElement("button");
  doneTask.classList.add("done-task-btn");
  doneTask.textContent = "done";

  doneTask.onclick = () => {
    const taskToDone = doneTask.parentElement?.parentElement;

    if (taskToDone) {
      if (!done) {
        tasksDoneContainer.appendChild(taskToDone);
        doneTask.textContent = "revert";
        done = true;
      } else {
        todoTasksContainer.appendChild(taskToDone);
        doneTask.textContent = "done";
        done = false;
      }
    }
  };
  return doneTask;
}

function deleteTaskBtn(): HTMLButtonElement {
  const deleteTask = document.createElement("button");
  deleteTask.classList.add("delete-task-btn");
  deleteTask.textContent = "🗑️";
  deleteTask.onclick = () => {
    const taskTodeleted = deleteTask.parentElement?.parentElement;
    taskTodeleted?.remove();
  };
  return deleteTask;
}

initMain();
