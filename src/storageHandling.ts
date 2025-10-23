export type SingleTaskStorage = {
  id: string;
  description: string;
};

export type TasksStorage = {
  todo: SingleTaskStorage[];
  done: SingleTaskStorage[];
};

export function storageGetTasksStorage(): TasksStorage {
  const tasksStorageString: string = localStorage.getItem("tasksStorage");
  let tasksStorage: TasksStorage;
  if (tasksStorageString) {
    tasksStorage = JSON.parse(tasksStorageString);
    return tasksStorage;
  }
  tasksStorage = { todo: [], done: [] };
  localStorage.setItem("tasksStorage", JSON.stringify(tasksStorage));
  return tasksStorage;
}

function storageAddTodoTask(task: SingleTaskStorage) {
  const tasksStorage = storageGetTasksStorage();
  tasksStorage.todo.push(task);
  storageUpdateTasksStorage(tasksStorage);
}

function storageAddDoneTask(id: string) {
  const tasksStorage = storageGetTasksStorage();
  const task: SingleTaskStorage = tasksStorage.todo.find((t) => t.id == id);
  const updatedTodoList = tasksStorage.todo.filter((t) => t !== task);
  tasksStorage.done.push(task);
  tasksStorage.todo = updatedTodoList;
  storageUpdateTasksStorage(tasksStorage);
}

function storageReturnTaskToTodo(id: string) {
  const tasksStorage = storageGetTasksStorage();
  const task: SingleTaskStorage = tasksStorage.done.find((t) => t.id == id);
  const updatedDoneList = tasksStorage.todo.filter((t) => t !== task);
  tasksStorage.todo.push(task);
  tasksStorage.done = updatedDoneList;
  storageUpdateTasksStorage(tasksStorage);
}

function storageUpdateSingleTask(task: SingleTaskStorage) {
  const tasksStorage = storageGetTasksStorage();
  const updatedTodoList = tasksStorage.todo.filter((t) => t.id !== task.id);
  updatedTodoList.push(task);
  tasksStorage.todo = updatedTodoList;
  storageUpdateTasksStorage(tasksStorage);
}

function storageRemoveSingleTask(id: string) {
  const tasksStorage = storageGetTasksStorage();
  const updatedTodoList = tasksStorage.todo.filter((t) => t.id !== id);
  const updatedDoneList = tasksStorage.done.filter((t) => t.id !== id);
  tasksStorage.todo = updatedTodoList;
  tasksStorage.done = updatedDoneList;
  storageUpdateTasksStorage(tasksStorage);
}

type TasksListName = "todo" | "done";
function storageRemoveSomeTasks(
  removeAll: boolean = false,
  tasksListName?: TasksListName
) {
  let tasksStorage = storageGetTasksStorage();
  if (removeAll) {
    tasksStorage = { todo: [], done: [] };
  } else {
    const updatedList = (tasksStorage[tasksListName] = []);
    tasksStorage[tasksListName] = updatedList;
  }
  storageUpdateTasksStorage(tasksStorage);
}

function storageUpdateTasksStorage(tasksStorage: TasksStorage) {
  localStorage.setItem("tasksStorage", JSON.stringify(tasksStorage));
}

const storageHandling = {
  addToTodo: storageAddTodoTask,
  addToDone: storageAddDoneTask,
  returnTaskToTodo: storageReturnTaskToTodo,
  updateTask: storageUpdateSingleTask,
  removeTask: storageRemoveSingleTask,
  removeSomeTasks: storageRemoveSomeTasks,
};

export default storageHandling;


