
import { TaskManager } from "./taskManager.js";
import { Category } from "./category.js";

// Správce úkolů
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
const formHeading = document.getElementById("form-heading");
const submitButton = document.getElementById("submit-button");
const cancelButton = document.getElementById("cancel-button");

// ID úkolu, který právě upravujeme
// null znamená vytváření nového úkolu
let editingTaskId = null;

// Český formát data
function formatDate(dateString) {
    if (!dateString) {
        return "Bez termínu";
    }

    const [year, month, day] = dateString.split("-");
    return `${Number(day)}. ${Number(month)}. ${year}`;
}

// Kontrola prošlého termínu
function isOverdue(task) {
    if (!task.dueDate || task.completed) {
        return false;
    }

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return task.dueDate < `${year}-${month}-${day}`;
}

// Vyčištění formuláře a návrat do režimu přidávání
function resetForm() {
    editingTaskId = null;
    form.reset();

    formHeading.textContent = "Nový úkol";
    submitButton.textContent = "Přidat úkol";
    cancelButton.hidden = true;
}

// Zahájení úpravy existujícího úkolu
function startEditing(task) {
    editingTaskId = task.id;

    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description;
    document.getElementById("priority").value = task.priority;
    document.getElementById("dueDate").value = task.dueDate || "";
    document.getElementById("category").value = task.categoryId;

    formHeading.textContent = "Upravit úkol";
    submitButton.textContent = "Uložit změny";
    cancelButton.hidden = false;

    formHeading.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Vykreslení úkolů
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

        // Název
        const title = document.createElement("h3");
        title.textContent = task.title;

        // Popis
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

        // Termín
        const dueDate = document.createElement("p");
        const overdue = isOverdue(task);

        dueDate.textContent = overdue
            ? "Po termínu: " + formatDate(task.dueDate)
            : "Termín: " + formatDate(task.dueDate);

        if (overdue) {
            dueDate.classList.add("overdue");
            item.classList.add("task-overdue");
        }

        // Tlačítko Dokončit
        const completeButton = document.createElement("button");

        completeButton.textContent = task.completed
            ? "Vrátit mezi aktivní"
            : "Dokončit";

        completeButton.addEventListener("click", function() {
            manager.toggleTask(task.id);
            renderTasks();
        });

        // NOVÉ: Tlačítko Upravit
        const editButton = document.createElement("button");
        editButton.textContent = "Upravit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", function() {
            startEditing(task);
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

                // Pokud mažeme právě upravovaný úkol,
                // vrátíme formulář do výchozího stavu.
                if (editingTaskId === task.id) {
                    resetForm();
                }

                renderTasks();
            }
        });

        if (task.completed) {
            item.classList.add("completed");
        }

        // Štítky
        const labels = document.createElement("div");
        labels.className = "task-labels";
        labels.appendChild(priority);
        labels.appendChild(categoryLabel);

        // Sestavení úkolu
        item.appendChild(title);
        item.appendChild(description);
        item.appendChild(labels);
        item.appendChild(dueDate);
        item.appendChild(completeButton);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        taskList.appendChild(item);
    });
}

// Odeslání formuláře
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

    if (editingTaskId !== null) {
        // Úprava existujícího úkolu
        manager.updateTask(
            editingTaskId,
            title,
            description,
            priority,
            dueDate,
            categoryId
        );
    } else {
        // Vytvoření nového úkolu
        manager.addTask(
            title,
            description,
            priority,
            dueDate,
            categoryId
        );
    }

    resetForm();
    renderTasks();
});

// Zrušení úpravy
cancelButton.addEventListener("click", resetForm);

// První vykreslení úkolů
renderTasks();
