
import { Task } from "./task.js";

export class StorageManager {
    constructor() {
        this.storageKey = "mytasks_tasks";
    }

    saveTasks(tasks) {
        const jsonData = JSON.stringify(tasks);
        localStorage.setItem(this.storageKey, jsonData);
    }

    loadTasks() {
        const jsonData = localStorage.getItem(this.storageKey);

        if (jsonData === null) {
            return [];
        }

        try {
            const savedTasks = JSON.parse(jsonData);

            if (!Array.isArray(savedTasks)) {
                return [];
            }

            return savedTasks.map(data => new Task(
                data.id,
                data.title,
                data.description,
                data.priority,
                data.dueDate,
                data.categoryId,
                data.completed
            ));
        } catch (error) {
            console.error("Chyba při načítání úkolů:", error);
            return [];
        }
    }
}
