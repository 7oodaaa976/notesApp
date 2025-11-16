let userInput = document.getElementById("userInput");
let addBtn = document.getElementById("addBtn");
let searchInput = document.getElementById("searchInput");
let select = document.getElementById("select");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displaySelectedElements();

function captureUser() {
  const desc = userInput.value.trim();
  if (!desc) {
    Swal.fire({
      title: "Warning",
      text: "Task description cannot be empty",
      icon: "warning",
    });
    return;
  }

  let task = {
    taskDesc: desc,
    isCompleted: false,
  };

  tasks.push(task);
  updateLocalStorage();
  displaySelectedElements();
  userInput.value = "";

  Swal.fire({
    title: "Good job!",
    text: `u added ${desc}`,
    icon: "success",
  });
}

function display(arr) {
  let cart = "";
  for (let i = 0; i < arr.length; i++) {
    cart += `               
    <div class="task my-4 text-white d-flex justify-content-between align-items-center ${
      arr[i].isCompleted ? "bg-danger" : ""
    }">
      <div class="d-flex align-items-center ms-4">
        <i onclick="check(${getGlobalIndex(
          arr[i]
        )})" class="fas fa-check-circle fs-3 text-white" title="complete?"></i>
        <h3 class="ms-4 ${
          arr[i].isCompleted ? "text-decoration-line-through" : ""
        }">${arr[i].taskDesc}</h3>
      </div>
      <i onclick="removeTask(${getGlobalIndex(
        arr[i]
      )})" class="fas fa-trash-alt fs-3 me-4 text-danger ${
      arr[i].isCompleted ? "text-white" : ""
    }"></i>
    </div>
    `;
  }
  document.getElementById("tasksShow").innerHTML = cart;
}

addBtn.addEventListener("click", function () {
  captureUser();
});

function check(i) {
  if (i < 0 || i >= tasks.length) return;
  tasks[i].isCompleted = !tasks[i].isCompleted;
  updateLocalStorage();
  displaySelectedElements();
  console.log(tasks[i]);
}

function removeTask(i) {
  if (i < 0 || i >= tasks.length) return;
  tasks.splice(i, 1);
  updateLocalStorage();
  displaySelectedElements();
}

function updateLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

searchInput.oninput = function (e) {
  let searchValue = e.target.value.toLowerCase();
  let searchArr = [];

  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].taskDesc.toLowerCase().includes(searchValue)) {
      searchArr.push(tasks[i]);
    }
  }
  display(searchArr);
};

select.onchange = displaySelectedElements;

function displaySelectedElements() {
  let selectedValue = select.value;
  switch (selectedValue) {
    case "all":
      display(tasks);
      break;
    case "completed":
      let completedValues = tasks.filter(function (e) {
        return e.isCompleted == true;
      });
      display(completedValues);
      break;
    case "unCompleted":
      let unCompletedValues = tasks.filter((e) => e.isCompleted == false);
      display(unCompletedValues);
      break;
    default:
      display(tasks);
  }
}

 function getGlobalIndex(item) {
  return tasks.findIndex(
    (t) => t.taskDesc === item.taskDesc && t.isCompleted === item.isCompleted
  );
}
