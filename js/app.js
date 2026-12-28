
import { TaskManager } from "./taskManager.js";
import { Category } from "./category.js";

// Správce úkolů načte uložená data z localStorage.
const manager = new TaskManager();

// Předdefinované kategorie
const categories = [
    new Category("school", "Škola", "#2563eb"),
    new Category("work", "Práce", "#16a34a"),
    new Category("personal", "Osobní", "#9333ea")
];

// České názvy priorit
const priorityLabels = {
    low: "Nízká",
    medium: "Střední",
    high: "Vysoká"
};

// HTML prvky
const form = document.getElementById("task-form");
const taskList = document.getElementById("task-list");

// Formátování data na český zápis
function formatDate(dateString) {
    if (!dateString) {
        return "Bez termínu";
    }

    const [year, month, day] = dateString.split("-");

    return `${Number(day)}. ${Number(month)}. ${year}`;
}

// Kontrola, zda je úkol po termínu
function isOverdue(task) {
    if (!task.dueDate || task.completed) {
        return false;
    }

    // Dnešní datum ve formátu YYYY-MM-DD
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const todayString = `${year}-${month}-${day}`;

    return task.dueDate < todayString;
}

// Vykreslení všech úkolů
function renderTasks() {
    const tasks = manager.getAllTasks();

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

        // Název úkolu
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Popis úkolu
        const description = document.createElement("p");
        description.textContent = task.description;

        // Priorita
        const priority = document.createElement("span");
        priority.className = `priority priority-${task.priority}`;
        priority.textContent =
            (priorityLabels[task.priority] || task.priority) + " priorita";

        // Kategorie
        const category = categories.find(
            category => category.id === task.categoryId
        );

        const categoryLabel = document.createElement("span");
        categoryLabel.className = "category-label";
        categoryLabel.textContent = category ? category.name : "Neznámá";

        if (category) {
            categoryLabel.style.backgroundColor = category.color;
        }

        // Termín dokončení
        const dueDate = document.createElement("p");
        const overdue = isOverdue(task);

        dueDate.textContent = overdue
            ? "Po termínu: " + formatDate(task.dueDate)
            : "Termín: " + formatDate(task.dueDate);

        if (overdue) {
            dueDate.classList.add("overdue");
            item.classList.add("task-overdue");
        }

        // Tlačítko Dokončit / Vrátit mezi aktivní
        const completeButton = document.createElement("button");
        completeButton.textContent = task.completed
            ? "Vrátit mezi aktivní"
            : "Dokončit";

        completeButton.addEventListener("click", function() {
            manager.toggleTask(task.id);
            renderTasks();
        });

        // Tlačítko Smazat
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

        // Dokončené úkoly
        if (task.completed) {
            item.classList.add("completed");
        }

        // Sestavení karty úkolu
        const labels = document.createElement("div");
        labels.className = "task-labels";
        labels.appendChild(priority);
        labels.appendChild(categoryLabel);

        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(labels);
        item.appendChild(dueDate);
        item.appendChild(completeButton);
        item.appendChild(deleteButton);

        taskList.appendChild(item);
    });
}

// Zpracování formuláře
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

// Vykreslení uložených úkolů při spuštění
renderTasks();
