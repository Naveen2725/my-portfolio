
// GET HTML ELEMENTS

let todoForm = document.getElementById("todoForm");

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let taskCount = document.getElementById("taskCount");

let emptyMessage = document.getElementById("emptyMessage");


// LOAD SAVED TASKS

let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }

} catch (error) {
    tasks = [];
}


// SAVE TASKS

function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));

}


// ADD NEW TASK

todoForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let taskName = taskInput.value.trim();

    if (taskName === "") {

        alert("Please enter a task!");

        taskInput.focus();

        return;

    }

    let newTask = {

        name: taskName,

        completed: false

    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

});


// DISPLAY TASKS

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        // CREATE LIST ITEM

        let li = document.createElement("li");


        // CREATE CHECKBOX

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;


        // CHECK TASK

        checkbox.addEventListener("change", function() {

            tasks[index].completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // CREATE TASK TEXT

        let span = document.createElement("span");

        span.textContent = task.name;


        // COMPLETED DESIGN

        if (task.completed) {

            li.classList.add("completed");

        }


        // CREATE DELETE BUTTON

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete-btn";


        // DELETE TASK

        deleteBtn.addEventListener("click", function() {

            tasks.splice(index, 1);

            saveTasks();

            displayTasks();

        });


        // ADD ELEMENTS TO LIST

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // COUNT REMAINING TASKS

    let remaining = tasks.filter(function(task) {

        return task.completed === false;

    }).length;


    taskCount.textContent = remaining + " tasks left";


    // EMPTY MESSAGE

    if (tasks.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";

    }

}


// DISPLAY SAVED TASKS WHEN PAGE OPENS

displayTasks();
