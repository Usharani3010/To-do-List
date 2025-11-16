// Show Popup Message
function showPopup(message, color) {
    const popup = document.getElementById("popup");
    popup.innerText = message;
    popup.style.background = color;
    popup.style.right = "20px";

    setTimeout(() => {
        popup.style.right = "-400px";
    }, 2000);
}

// Add Task
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        showPopup("Please enter a task!", "#ff4fa1");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = `${taskText} 
        <button class="delete-btn" onclick="deleteTask(this)">Delete</button>`;

    document.getElementById("taskList").appendChild(li);

    showPopup("Task Added ✔", "#7b2cbf");

    taskInput.value = "";
}

// Delete Task
function deleteTask(button) {
    let taskName = button.parentElement.innerText.replace("Delete", "").trim();

    button.parentElement.remove();

    // Show Deleted Message
    showPopup(`Task Deleted: ${taskName}`, "#d4006e");

    // Show Removed Message after 1 sec
    setTimeout(() => {
        showPopup("Task Removed ✔", "#ff4fa1");
    }, 1000);
}
