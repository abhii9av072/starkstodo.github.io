// Get elements
const input = document.getElementById("work");
const addBtn = document.getElementById("btn-to-add-todo");
const list = document.querySelector(".list");

// Add Task
addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;
  li.classList.add("todo-item");

  // Click to toggle 'done'
  li.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // Append task
  list.appendChild(li);

  // Clear input
  input.value = "";
});

// Press Enter to add task
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});
