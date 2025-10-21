function initMain() {
  document.title = "Todo List";
  const root = document.querySelector("#root");
  const title = mainTitle();
  const container = mainContainer();
  root!.append(title, container);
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
  const todoTasksContainer = tasksContainer("todo");
  const tasksDoneContainer = tasksContainer("done");
  const inputTaskField = inputTask(todoTasksContainer, tasksDoneContainer);

  const deleteAllTasksBtn = deleteAllTasksButton(
    todoTasksContainer,
    tasksDoneContainer
  );
  const deleteDoneTasksBtn = deleteDoneTasksButton(tasksDoneContainer);

  const deleteButtonsContainer = document.createElement("div");
  deleteButtonsContainer.id = "delete-buttons-container";
  deleteButtonsContainer.append(deleteAllTasksBtn, deleteDoneTasksBtn);

  mainContainer.append(
    inputTaskField,
    todoTasksContainer,
    tasksDoneContainer,
    deleteButtonsContainer
  );
  return mainContainer;
}

function tasksContainer(containerType: string): HTMLElement {
  const tasksContainer = document.createElement("section");
  tasksContainer.id = `${containerType}-tasks-container`;
  const title = document.createElement("h2");
  title.textContent = containerType;
  title.id = `${containerType}-title`;
  tasksContainer.append(title);
  return tasksContainer;
}

function inputTask(
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement
): HTMLInputElement {
  const inputTask = document.createElement("input");
  inputTask.id = "input-task";
  inputTask.setAttribute("placeholder", "Type a task and press Enter to save");

  inputTask.onkeydown = (e) => {
    if (e.key == "Enter" && inputTask.value) {
      e.preventDefault();
      const taskDescription = inputTask.value;
      const singleTask = singleTaskContainer(
        taskDescription,
        todoTasksContainer,
        tasksDoneContainer
      );
      todoTasksContainer.appendChild(singleTask);
    }
  };
  return inputTask;
}

function singleTaskContainer(
  taskDescription: string,
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement
): HTMLDivElement {
  const singleTaskContainer = document.createElement("div");
  singleTaskContainer.classList.add("single-task-container");

  const singleTaskDescription = document.createElement("p");
  singleTaskDescription.textContent = taskDescription;
  singleTaskDescription.classList.add("task-description");

  const doneTaskBtn = doneTaskButton(
    todoTasksContainer,
    tasksDoneContainer,
    singleTaskContainer
  );
  const deleteTaskBtn = deleteTaskButton();
  const editTaskBtn = editTaskButton(singleTaskDescription);
  const btnContainer = document.createElement("div");
  btnContainer.classList.add("buttons-container");
  btnContainer.append(doneTaskBtn, deleteTaskBtn, editTaskBtn);

  singleTaskContainer.append(singleTaskDescription, btnContainer);
  return singleTaskContainer;
}

function doneTaskButton(
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement,
  singleTaskContainer: HTMLDivElement
): HTMLButtonElement {
  let done = false;
  const doneTaskBtn = document.createElement("button");
  doneTaskBtn.classList.add("done-task-btn");
  doneTaskBtn.textContent = "done";
  let editTaskBtn;
  console.log(singleTaskContainer.querySelector("div")); //////

  doneTaskBtn.onclick = () => {
    const doneTask = doneTaskBtn.parentElement?.parentElement;

    if (doneTask) {
      if (!done) {
        singleTaskContainer
          .querySelector(".buttons-container")
          ?.querySelector(".edit-task-btn")
          ?.remove();
        tasksDoneContainer.appendChild(doneTask);
        doneTaskBtn.textContent = "revert";
        done = true;
      } else {
        doneTask.querySelector("div")?.append(editTaskBtn!);

        todoTasksContainer.appendChild(doneTask);
        doneTaskBtn.textContent = "done";
        done = false;
      }
    }
  };
  return doneTaskBtn;
}

function deleteTaskButton(): HTMLButtonElement {
  const deleteTask = document.createElement("button");
  deleteTask.classList.add("delete-task-btn");
  deleteTask.textContent = "🗑️";
  deleteTask.onclick = () => {
    deleteTask.parentElement?.parentElement?.remove();
  };
  return deleteTask;
}

function editTaskButton(taskDescription: HTMLParagraphElement) {
  const taskBeforeEditing = taskDescription.textContent;
  const editTaskBtn = document.createElement("button");
  editTaskBtn.classList.add("edit-task-btn");
  editTaskBtn.textContent = "edit";

  editTaskBtn.onclick = () => {
    taskDescription?.setAttribute("contenteditable", "true");
    taskDescription?.focus();
  };

  taskDescription!.onkeydown = (e) => {
    if (e.key == "Enter") {
      e.preventDefault();
      taskDescription?.blur();
      taskDescription?.setAttribute("contenteditable", "false");
    } else if (e.key == "Escape") {
      e.preventDefault();
      // taskDescription?.textContent = taskBeforeEditing;
      taskDescription?.blur();
      taskDescription?.setAttribute("contenteditable", "false");
    }
  };

  return editTaskBtn;
}

function deleteAllTasksButton(
  todoTasksContainer: HTMLElement,
  tasksDoneContainer: HTMLElement
): HTMLButtonElement {
  const deleteAllTasksBtn = document.createElement("button");
  deleteAllTasksBtn.id = "delete-all-tasks-btn";
  deleteAllTasksBtn.textContent = "🗑️ all";
  deleteAllTasksBtn.onclick = () => {
    todoTasksContainer.innerHTML = "";
    tasksDoneContainer.innerHTML = "";
  };
  return deleteAllTasksBtn;
}

function deleteDoneTasksButton(
  tasksDoneContainer: HTMLElement
): HTMLButtonElement {
  const deleteDoneTasksBtn = document.createElement("button");
  deleteDoneTasksBtn.id = "delete-done-tasks-btn";
  deleteDoneTasksBtn.textContent = "🗑️ done";
  deleteDoneTasksBtn.onclick = () => {
    tasksDoneContainer.innerHTML = "";
  };
  return deleteDoneTasksBtn;
}
initMain();
