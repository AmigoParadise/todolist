export class Project {
    constructor(name) {
        this.name = name;
        this.todos = [];
    }
    
    addTodo(newTodo) {
        this.todos.push(newTodo);
    }

    deleteTodo(todoId) {
        // Menggunakan != agar fleksibel membandingkan tipe string dan number
        this.todos = this.todos.filter(todo => todo.id != todoId);
    }
}