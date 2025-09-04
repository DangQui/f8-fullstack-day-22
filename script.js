const todoForm = document.querySelector(".todo-form");
const todoInput = document.querySelector(".todo-input");
const taskList = document.querySelector(".task-list");

// Tạo mảng để chứa các "task"
const tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

todoForm.onsubmit = (e) => {
  // Ngăn chặn hành vi mặc định của submit
  e.preventDefault();

  // Xử lý kiểm tra người dùng nhập trống
  const taskValue = todoInput.value.trim();
  if (!taskValue) {
    alert("Không được để trống!");
    return;
  }

  // Lấy ra công việc mới từ input
  const newTask = {
    name: taskValue,
    isCompleted: false,
  };

  // Xử lý kiểm tra trùng tên task
  const foundTask = tasks.find(
    (task) => task.name.toLowerCase() === taskValue.toLowerCase()
  );
  if (foundTask) {
    alert(`Tên công việc ${taskValue} đã tồn tại!`);
    todoInput.value = "";
    todoInput.focus();
    return;
  }

  // Thêm task mới vào danh sách
  tasks.unshift(newTask);

  // Lưu lại trong localStorage
  localStorage.setItem("tasks", JSON.stringify(tasks));

  renderTask();

  // Clear input
  todoInput.value = "";

  // Focus input
  todoInput.focus();
};

// Xử lý XSS
function escapeHTML(str) {
  const escape = document.createElement("div");
  escape.textContent = str;
  return escape.innerHTML;
}

// // Hàm xử lý Escape HTML
// function escapeHTML(str) {
//   // const escape = document.querySelector("#escape");
//   const escape = document.createElement("div");
//   escape.textContent = str; // Tự động escape HTML
//   const result = escape.innerHTML; // Lấy ra HTML
//   // escape.innerHTML = "";
//   return result;
// }

// Hàm xử lý Render
function renderTask() {
  if (!tasks.length) {
    taskList.innerHTML = `<li>Danh sách rỗng!</li>`;
    return;
  }

  const html = tasks
    .map((task) => {
      return `<li>
          <span class="task-title">${escapeHTML(task.name)}</span>
          <div class="task-action">
          <button class="task-btn btn-edit">Edit</button>
          <button class="task-btn btn-done">Mark as done</button>
          <button class="task-btn btn-delete">Delete</button>
        </div>
        </li>`;
    })
    .join("");

  taskList.innerHTML = html;
}

renderTask();
