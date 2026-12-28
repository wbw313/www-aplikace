
import { Task } from "./task.js";

export class TaskManager {
    constructor() {
        this.tasks = [];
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
        return task;
    }

    getAllTasks() {
        return this.tasks;
    }

    updateTask(id, title, description, priority, dueDate, categoryId) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.update(title, description, priority, dueDate, categoryId);
        }

        return task;
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }

    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.toggleCompleted();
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
