
import { TaskManager } from "./taskManager.js";

// Správce úkolů načte uložená data z localStorage.
const manager = new TaskManager();

// HTML prvky
const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Vykreslení všech úkolů
function renderTasks() {
    const tasks = manager.getAllTasks();

    taskList.replaceChildren();

    // Pokud neexistují žádné úkoly
    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Zatím nemáte žádné úkoly.";
        taskList.appendChild(message);
        return;
    }

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        // Název
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Popis
        const description = document.createElement("p");
        description.textContent = task.description;

        // Priorita
        const priority = document.createElement("p");
        priority.textContent = "Priorita: " + task.priority;

        // Tlačítko pro dokončení úkolu
        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed
            ? "Vrátit mezi aktivní"
            : "Dokončit";

        completeButton.addEventListener("click", function() {
            manager.toggleTask(task.id);
            renderTasks();
        });

        // NOVÉ: Tlačítko pro smazání úkolu
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Smazat";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            const confirmed = confirm(
                "Opravdu chcete smazat úkol: " + task.title + "?"
            );

            if (confirmed) {
                manager.deleteTask(task.id);
                renderTasks();
            }
        });

        // Dokončené úkoly vizuálně odlišíme
        if (task.completed) {
            item.classList.add("completed");
        }

        // Poskládání prvků
        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(priority);
        item.appendChild(completeButton);
        item.appendChild(deleteButton);

        taskList.appendChild(item);
    });
}

// Zpracování formuláře pro nový úkol
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value || null;
    const categoryId = document.getElementById("category").value;

    if (title === "") {
        alert("Zadejte název úkolu.");
        return;
    }

    manager.addTask(
        title,
        description,
        priority,
        dueDate,
        categoryId
    );

    form.reset();
    renderTasks();
});

// Vykreslení při spuštění aplikace
renderTasks();
