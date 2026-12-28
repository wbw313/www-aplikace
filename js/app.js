
import { TaskManager } from "./taskManager.js";

// Vytvoříme správce úkolů
const manager = new TaskManager();

// Najdeme formulář a seznam úkolů v HTML
const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Funkce pro vykreslení úkolů na stránce
function renderTasks() {
    const tasks = manager.getAllTasks();

    // Nejprve vymažeme současný obsah seznamu
    taskList.replaceChildren();

    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Zatím nemáte žádné úkoly.";
        taskList.appendChild(message);
        return;
    }

    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        const priority = document.createElement("p");
        priority.textContent = "Priorita: " + task.priority;

        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(priority);

        taskList.appendChild(item);
    });
}

// Zpracování odeslání formuláře
form.addEventListener("submit", function(event) {
    // Zabráníme obnovení stránky
    event.preventDefault();

    // Načteme hodnoty formuláře
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value || null;
    const categoryId = document.getElementById("category").value;

    // Kontrola názvu úkolu
    if (title === "") {
        alert("Zadejte název úkolu.");
        return;
    }

    // Vytvoření nového úkolu
    manager.addTask(
        title,
        description,
        priority,
        dueDate,
        categoryId
    );

    // Vyčistíme formulář
    form.reset();

    // Aktualizujeme seznam úkolů
    renderTasks();
});

// Vykreslíme uložené úkoly při spuštění aplikace
renderTasks();
