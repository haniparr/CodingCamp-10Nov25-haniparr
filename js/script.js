let todos = localStorage.getItem("todos")
  ? JSON.parse(localStorage.getItem("todos"))
  : [];

const taskInput = document.getElementById("task");
const dueDateInput = document.getElementById("due-date");

function addTodo() {
  if (taskInput.value === "" || dueDateInput.value === "") {
    alert("Please enter a task.");
  } else {
    const newTodo = {
      id: todos.length + 1,
      task: taskInput.value,
      dueDate: dueDateInput.value,
      completed: false,
    };
    todos.push(newTodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    taskInput.value = "";
    dueDateInput.value = "";
    renderTodos();
  }
}

function editTodo(id) {
  taskInput.value = todos[id].task;
  dueDateInput.value = todos[id].dueDate;
  document.getElementById("add-btn").style.display = "none";
  document.getElementById("update-btn").style.display = "inline-block";
  document
    .getElementById("update-btn")
    .addEventListener("click", function updateTodo() {
      todos[id].task = taskInput.value;
      todos[id].dueDate = dueDateInput.value;
      localStorage.setItem("todos", JSON.stringify(todos));
      taskInput.value = "";
      dueDateInput.value = "";
      document.getElementById("add-btn").style.display = "inline-block";
      document.getElementById("update-btn").style.display = "none";
      renderTodos();
      this.removeEventListener("click", updateTodo);
    });
}

function renderTodos() {
  const totalTasks = document.getElementById("total-tasks");
  totalTasks.innerText = todos.length;
  const completedTasks = document.getElementById("completed-tasks");
  const pendingTasks = document.getElementById("pending-tasks");
  const progressBar = document.getElementById("progress");
  const completedCount = todos.filter((todo) => todo.completed).length;
  completedTasks.innerText = completedCount;
  pendingTasks.innerText = todos.length - completedCount;
  const progressPercent = todos.length
    ? Math.round((completedCount / todos.length) * 100)
    : 0;
  progressBar.innerText = progressPercent + "%";
  const progressBarElement = document.querySelector(".progress-bar");
  progressBarElement.style.width = progressPercent + "%";
  progressBarElement.setAttribute("aria-valuenow", progressPercent);
  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";
  todos.forEach((todo, id) => {
    todoList.innerHTML += `
      <tbody class="mb-2">
        <td class=" px-4 py-2">${todo.task}</td>
        <td class=" px-4 py-2">${todo.dueDate}</td>
        <td class=" px-4 py-2">
        ${todo.completed ? "Completed" : "Pending"}
        <td class=" px-4 py-2 flex gap-2  items-center">
          <button
            class="bg-green-500 text-white p-1 rounded flex justify-center items-center"
            onclick="
              todos[${id}].completed = !todos[${id}].completed;
              localStorage.setItem('todos', JSON.stringify(todos));
              renderTodos();
            "
          >
            ${
              todo.completed
                ? `<i class='bx bx-check text-2xl'  style='color:#ffffff'  ></i> `
                : `<i class='bx bx-x text-2xl'  style='color:#ffffff'  ></i> `
            }
          </button> 
          <button class="bg-blue-500 text-white p-1 rounded flex justify-center items-center" onclick="editTodo(${id})"> 
          <i class='bx bx-pencil text-2xl'  style='color:#ffffff'  ></i> 
          </button>
          <button
            class="bg-red-500 text-white p-1 rounded flex justify-center items-center"
            onclick="deleteTodo(${id})"
          >
          <i class='bx bx-trash text-2xl'  style='color:#ffffff'  ></i>
          </span>
          </button>
        </td>
      </tbody>
    `;
  });
}

renderTodos();

function deleteAllTodo() {
  todos = [];
  renderTodos();
  localStorage.setItem("todos", JSON.stringify(todos));
}

function deleteTodo(id) {
  todos.splice(id, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
}

function filterTodos() {
  const filter = document.getElementById("filter").value;
  let filteredTodos = [];
  if (filter === "all") {
    filteredTodos = todos;
  } else if (filter === "completed") {
    filteredTodos = todos.filter((todo) => todo.completed);
  } else if (filter === "pending") {
    filteredTodos = todos.filter((todo) => !todo.completed);
  } else if (filter === "date") {
    filteredTodos = todos
      .slice()
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  } else if (filter === "name") {
    filteredTodos = todos.slice().sort((a, b) => a.task.localeCompare(b.task));
  }

  const todoList = document.getElementById("todo-list");
  todoList.innerHTML = "";
  filteredTodos.forEach((todo, id) => {
    todoList.innerHTML += `
      <tbody class="mb-2">
        <td class=" px-4 py-2">${todo.task}</td>
        <td class=" px-4 py-2">${todo.dueDate}</td>
        <td class=" px-4 py-2">
        ${todo.completed ? "Completed" : "Pending"}
        <td class=" px-4 py-2">
          <button
            class="bg-green-500 text-white px-2 py-1 rounded"
            onclick="
              todos[${id}].completed = !todos[${id}].completed;
              localStorage.setItem('todos', JSON.stringify(todos));
              renderTodos();
            "
          >
            ${todo.completed ? "Mark as Pending" : "Mark as Completed"}
          </button> 
          <button
            class="bg-red-500 text-white px-2 py-1 rounded"
            onclick="deleteTodo(${id})"
          >
            Delete
          </button>
        </td>
      </tbody>
    `;
  });
}

function totalTasks() {
  document.getElementById("total-tasks").innerText = todos.length;
}
