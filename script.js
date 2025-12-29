let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

const viewPanel = document.getElementById("view");
const editPanel = document.getElementById("edit");
const deletePanel = document.getElementById("delete");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function toggle(id) {
  document.querySelectorAll(".panel").forEach(p => p.style.display = "none");
  document.getElementById(id).style.display = "block";
  render();
}

function addTask() {
  const name = document.getElementById("taskInput").value;
  const date = document.getElementById("taskDate").value;
  const time = document.getElementById("taskTime").value;

  if (!name || !date || !time) {
    alert("Fill all fields");
    return;
  }

  tasks.push({
    name,
    target: `${date} ${time}`,
    created: new Date().toLocaleString()
  });

  save();
  document.getElementById("taskInput").value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskTime").value = "";
  alert("Task Added");
}

function render() {
  viewPanel.innerHTML = "<h3>Task Dashboard</h3>";
  editPanel.innerHTML = `
    <h3>Update Task</h3>
    <input id="editTitle" placeholder="Updated title">
    <input id="editDate" type="date">
    <input id="editTime" type="time">
  `;
  deletePanel.innerHTML = "<h3>Delete Tasks</h3>";

  tasks.forEach((t, i) => {
    viewPanel.innerHTML += `
      <div class="task">
        <b>${t.name}</b>
        <small>Target: ${t.target}</small>
        <small>Created: ${t.created}</small>
      </div>`;

    editPanel.innerHTML += `
      <div class="task">
        ${t.name}
        <span onclick="loadEdit(${i})">✏ Modify</span>
      </div>`;

    deletePanel.innerHTML += `
      <div class="task">
        ${t.name}
        <span class="del" onclick="removeTask(${i})">🗑 Delete</span>
      </div>`;
  });
}

function loadEdit(i) {
  editIndex = i;
  document.getElementById("editTitle").value = tasks[i].name;
  const parts = tasks[i].target.split(" ");
  document.getElementById("editDate").value = parts[0];
  document.getElementById("editTime").value = parts[1];

  if (!document.getElementById("saveEditBtn")) {
    editPanel.innerHTML += `<button id="saveEditBtn" onclick="updateTask()">Save Changes</button>`;
  }
}

function updateTask() {
  tasks[editIndex].name = document.getElementById("editTitle").value;
  tasks[editIndex].target =
    document.getElementById("editDate").value +
    " " +
    document.getElementById("editTime").value;

  save();
  render();
}

function removeTask(i) {
  tasks.splice(i, 1);
  save();
  render();
}
function toast(msg){
  const t=document.getElementById("toast");
  t.innerText=msg;
  t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2000);
}
