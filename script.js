const inputTask = document.querySelector(".task");
const submitBtn = document.querySelector(".submit");
const tasksList = document.querySelector(".tasks");
const clearBtn = document.querySelector(".clearBtn");

const createTemplate = (task) => {
  return `
    <li id="${task}">
      ${task}
      <div class="buttons">
        <button value="update" id="${task}">
          <i class="fa fa-check-square-o"></i>
        </button>
        <button value="remove" id="${task}">
          <i class="fa fa-trash"></i>
        </button>
      </div>
    </li>
  `;
};

const getTasks = () => {
  let storage = localStorage.getItem("tasks");

  if (!storage) {
    localStorage.setItem("tasks", JSON.stringify([]));
    return;
  }

  const tasks = JSON.parse(storage);

  if (tasks.length) {
    tasks.forEach((task) => {
      tasksList.innerHTML += createTemplate(task);
    });
    clearBtn.classList.remove("disable");
  }
};

const updateStorage = () => {
  const taskElements = tasksList.querySelectorAll("li");
  const tasks = [];

  taskElements.forEach((item) => tasks.push(item.id));
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const addTask = () => {
  const task = inputTask.value.trim();

  if (task) {
    tasksList.innerHTML += createTemplate(task);
    inputTask.value = "";
    clearBtn.classList.remove("disable");
    updateStorage();
  }
};

const updateTask = (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const taskId = btn.id;
  const task = tasksList.querySelector("#" + taskId);

  if (btn.value === "remove") {
    tasksList.removeChild(task);
  }

  if (btn.value === "update") {
    inputTask.value = taskId;
    tasksList.removeChild(task);
  }

  if (!tasksList.children.length) {
    clearBtn.classList.add("disable");
  }

  updateStorage();
};

const clearTaskList = () => {
  tasksList.innerHTML = "";
  clearBtn.classList.add("disable");
  updateStorage();
};

submitBtn.addEventListener("click", addTask);
tasksList.addEventListener("click", updateTask);
clearBtn.addEventListener("click", clearTaskList);
window.addEventListener("load", getTasks);
