// src/todo.js

export class Todo {
    constructor(title, description, dueDate, priority, notes) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.notes = notes;
        this.complete = false;
        
        // PERBAIKAN: Tambahkan () di belakang Date.now
        this.id = Date.now(); 
    }

    toggleComplete(){
        this.complete = !this.complete;
    }
}