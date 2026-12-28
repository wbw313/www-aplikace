
import { Task } from "./task.js";
import { StorageManager } from "./storageManager.js";

export class TaskManager {
    constructor() {
        this.storage = new StorageManager();
        this.tasks = this.storage.loadTasks();
    }

    save() {
        this.storage.saveTasks(this.tasks);
    }

    addTask(title, description, priority, dueDate, categoryId) {
        const id = crypto.randomUUID();

        const task = new Task(
            id,
            title,
            description,
            priority,
            dueDate,
            categoryId
        );

        this.tasks.push(task);
        this.save();

        return task;
    }

    getAllTasks() {
        return this.tasks;
    }

    updateTask(id, title, description, priority, dueDate, categoryId) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.update(title, description, priority, dueDate, categoryId);
            this.save();
        }

        return task;
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.save();
    }

    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.toggleCompleted();
            this.save();
        }
    }

    getFilteredTasks(status) {
        if (status === "completed") {
            return this.tasks.filter(task => task.completed);
        }

        if (status === "active") {
            return this.tasks.filter(task => !task.completed);
        }

        return this.tasks;
    }
}
