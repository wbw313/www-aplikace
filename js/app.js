
import { TaskManager } from "./taskManager.js";

// Vytvoříme správce úkolů.
// Při spuštění automaticky načte úkoly z localStorage.
const manager = new TaskManager();

// Najdeme formulář a seznam úkolů v HTML.
const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Funkce pro vykreslení úkolů na stránce.
function renderTasks() {
    const tasks = manager.getAllTasks();

    // Nejprve vymažeme současný obsah seznamu.
    taskList.replaceChildren();

    // Pokud nemáme žádné úkoly, zobrazíme zprávu.
    if (tasks.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Zatím nemáte žádné úkoly.";
        taskList.appendChild(message);
        return;
    }

    // Pro každý úkol vytvoříme HTML prvky.
    tasks.forEach(task => {
        const item = document.createElement("div");
        item.className = "task-item";

        // Název úkolu
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Popis úkolu
        const description = document.createElement("p");
        description.textContent = task.description;

        // Priorita úkolu
        const priority = document.createElement("p");
        priority.textContent = "Priorita: " + task.priority;

        // Tlačítko pro změnu stavu dokončení
        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed
            ? "Vrátit mezi aktivní"
            : "Dokončit";

        // Po kliknutí změníme stav a překreslíme seznam.
        completeButton.addEventListener("click", function() {
            manager.toggleTask(task.id);
            renderTasks();
        });

        // Dokončené úkoly vizuálně odlišíme.
        if (task.completed) {
            item.classList.add("completed");
        }

        // Poskládáme jednotlivé prvky úkolu.
        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(priority);
        item.appendChild(completeButton);

        // Přidáme úkol do seznamu.
        taskList.appendChild(item);
    });
}

// Zpracování odeslání formuláře.
form.addEventListener("submit", function(event) {
    // Zabráníme obnovení stránky při odeslání.
    event.preventDefault();

    // Načteme hodnoty formuláře.
    const title = document.getElementById("title").value.trim();
    const description = document.getElementById("description").value.trim();
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value || null;
    const categoryId = document.getElementById("category").value;

    // Zkontrolujeme povinný název.
    if (title === "") {
        alert("Zadejte název úkolu.");
        return;
    }

    // Vytvoříme nový úkol.
    // TaskManager ho automaticky uloží do localStorage.
    manager.addTask(
        title,
        description,
        priority,
        dueDate,
        categoryId
    );

    // Vyčistíme formulář.
    form.reset();

    // Aktualizujeme zobrazený seznam.
    renderTasks();
});

// Při načtení stránky zobrazíme uložené úkoly.
renderTasks();
