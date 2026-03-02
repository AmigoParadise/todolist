import './style.css';
import { renderProject, renderTodos, editingTodoId, setEditingTodoId } from "./domController";
import { createTodo, loadFromLocalStorage, addProject, saveToLocalStorage, activeProject } from "./todoController";

loadFromLocalStorage();
renderProject();
renderTodos();

const form = document.getElementById('todo-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('todo-title').value;
    const desc = document.getElementById('todo-desc').value;
    const date = document.getElementById('todo-date').value;
    const priority = document.getElementById('todo-priority').value;
    const notes = document.getElementById('todo-notes').value;

    if (editingTodoId) {
        // MODE EDIT: Memperbarui data yang sudah ada
        const todoToUpdate = activeProject.todos.find(t => t.id == editingTodoId);
        if (todoToUpdate) {
            todoToUpdate.title = title;
            todoToUpdate.description = desc;
            todoToUpdate.dueDate = date;
            todoToUpdate.priority = priority;
            todoToUpdate.notes = notes;
        }
        setEditingTodoId(null);
        document.querySelector('#todo-form button').textContent = "Add Todo";
    } else {
        // MODE TAMBAH: Membuat data baru
        createTodo(title, desc, date, priority, notes);
    }

    saveToLocalStorage();
    renderTodos();
    form.reset();
});

const addProjectBtn = document.getElementById('add-project-btn');
addProjectBtn.addEventListener('click', () => {
    const projectName = document.getElementById('new-project-name').value;
    if (projectName) {
        addProject(projectName);
        saveToLocalStorage();
        renderProject();
        document.getElementById('new-project-name').value = '';
    }
});