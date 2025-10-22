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
      todoTasksContainer!.append(singleTask!);
      inputTask!.value = "";
    }
  };
}

function generateSingleTaskContainer(): HTMLDivElement {
  const singleTask = document.createElement("div");
  singleTask.classList.add("single-task-container");
  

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
    if (!done) {
      singleTask?.querySelector(".edit-task-btn")?.remove();
      document.querySelector("#done-tasks-container")?.append(singleTask!);
      doneTaskBtn.textContent = "return";
      done = true;
    } else {
      const editTaskBtn = generateEditTaskBtn();
      singleTask?.querySelector(".buttons-container")!.append(editTaskBtn);
      document.querySelector("#todo-tasks-container")?.append(singleTask!);
      doneTaskBtn.textContent = "done";
      done = false;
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
  };
}

function activeHandleing(): void {
  handleInputTask();
  generateEditTaskBtn();
  handleDeleteAllTasksBtn();
  handleDeleteDoneTasksBtn();
}

activeHandleing();
