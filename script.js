// ---------- Form Validation ----------
const form = document.getElementById("contactForm");
const error = document.getElementById("formError");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();

  if (name === "" || email === "") {
    error.textContent = "All fields are required!";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    error.textContent = "Please enter a valid email!";
    return;
  }

  error.textContent = "";
  alert("Form submitted successfully!");
  form.reset();
});

// ---------- To-Do List ----------
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskValue = taskInput.value.trim();
  if (taskValue === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `${taskValue} <button onclick="removeTask(this)">Remove</button>`;
  document.getElementById("todo-list").appendChild(li);
  taskInput.value = "";
}

function removeTask(button) {
  button.parentElement.remove();
}