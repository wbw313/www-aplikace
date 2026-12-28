
export class Task {
    constructor(id, title, description, priority, dueDate, categoryId, completed = false) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.dueDate = dueDate;
        this.categoryId = categoryId;
        this.completed = completed;
    }

    toggleCompleted() {
        this.completed = !this.completed;
    }

    update(title, description, priority, dueDate, categoryId) {
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.dueDate = dueDate;
        this.categoryId = categoryId;
    }
}
