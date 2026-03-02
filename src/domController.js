import { format, parseISO } from "date-fns";
import { projects, saveToLocalStorage, activeProject, setActiveProject, deleteProject } from "./todoController";

const calendarIcon = `
<svg style="pointer-events: none" class="icon-calendar" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
</svg>`;

const trashIcon = `<svg style="pointer-events: none" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`;

export function renderProject() {
    const projectContainer = document.getElementById('project-list');
    if (!projectContainer) return;
    projectContainer.innerHTML = '';

    projects.forEach(project => {
        const projectWrapper = document.createElement('div');
        projectWrapper.classList.add('project-item');

        const projectBtn = document.createElement('button');
        projectBtn.textContent = project.name;
        projectBtn.classList.add('project-button');
        if (project === activeProject) projectBtn.classList.add('active-project');

        projectBtn.addEventListener('click', () => {
            setActiveProject(project);
            renderProject();
            renderTodos();
        });

        projectWrapper.appendChild(projectBtn);

        // Menambahkan tombol hapus untuk proyek selain 'Default'
        if (project.name !== 'Default') {
            const delProjBtn = document.createElement('button');
            delProjBtn.innerHTML = trashIcon;
            delProjBtn.classList.add('del-project-btn');
            delProjBtn.onclick = (e) => {
                e.stopPropagation();
                if(confirm(`Hapus project "${project.name}"?`)) {
                    deleteProject(project.name);
                    renderProject();
                    renderTodos();
                }
            };
            projectWrapper.appendChild(delProjBtn);
        }

        projectContainer.appendChild(projectWrapper);
    });
}

export function renderTodos() {
    const todoContainer = document.getElementById('todo-list-container');
    if (!todoContainer || !activeProject) return;
    todoContainer.innerHTML = '';

    activeProject.todos.forEach(todo => {
        let displayDate = "No Date";
        if (todo.dueDate) {
            displayDate = format(parseISO(todo.dueDate), 'MMM do, yyyy');
        }

        const todoItem = document.createElement('div');
        const priorityText = todo?.priority ?? 'Low';
        const priorityClass = priorityText.toLowerCase();

        todoItem.classList.add('todo-item');
        todoItem.classList.add(`priority-${priorityClass}`);
        if (todo.complete) todoItem.classList.add('completed');

        todoItem.innerHTML = `
            <div class="todo-main">
                <div class="todo-info">
                    <input type="checkbox" class="complete-checkbox" data-id="${todo.id}" ${todo.complete ? 'checked' : ''}>
                    <div class="todo-text">
                        <h3 class="todo-title">${todo.title}</h3>
                        <p class="todo-date">${calendarIcon} Due: ${displayDate}</p>
                    </div>
                </div>
                <div class="actions">
                    <button class="details-btn" data-id="${todo.id}">DETAILS</button>
                    <button class="delete-btn" data-id="${todo.id}">${trashIcon}</button>
                </div>
            </div>
            <div class="todo-expanded" id="details-${todo.id}" style="display: none;">
                <p class="todo-desc"><strong>Description:</strong> ${todo.description || 'No description'}</p>
                <p class="todo-notes"><strong>Notes:</strong>${todo.notes || 'None'}</p>
                <button class="edit-btn" data-id="${todo.id}">Edit</button>
            </div>
        `;
        todoContainer.appendChild(todoItem);
    });

    setupDeleteListeners();
    setupCompleteListeners();
    setupEditListeners();
    setupDetailsListeners();
}

function setupCompleteListeners() {
    const checkboxes = document.querySelectorAll('.complete-checkbox');
    checkboxes.forEach(cb => {
        cb.onchange = (e) => {
            const id = e.target.getAttribute('data-id');
            const todo = activeProject.todos.find(t => t.id == id);
            if (todo) {
                todo.toggleComplete();
                saveToLocalStorage();
                renderTodos();
            }
        };
    });
}

function setupDeleteListeners() {
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.onclick = (e) => {
            // FIX: Menggunakan e.currentTarget agar ID tetap terbaca meskipun ikon diklik
            const id = e.currentTarget.getAttribute('data-id');
            if (id) {
                activeProject.deleteTodo(id);
                saveToLocalStorage();
                renderTodos();
            }
        };
    });
}

export let editingTodoId = null;

function setupEditListeners() {
    const editBtns = document.querySelectorAll('.edit-btn');
    editBtns.forEach(btn => {
        btn.onclick = (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const todo = activeProject.todos.find(t => t.id == id);
            if (todo) {
                document.getElementById('todo-title').value = todo.title;
                document.getElementById('todo-desc').value = todo.description;
                document.getElementById('todo-date').value = todo.dueDate;
                document.getElementById('todo-priority').value = todo.priority;
                editingTodoId = id;
                document.querySelector('#todo-form button').textContent = "Update Todo";
            }
        };
    });
}

function setupDetailsListeners() {
    document.querySelectorAll('.details-btn').forEach(btn => {
        btn.onclick = (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const details = document.getElementById(`details-${id}`);
            details.style.display = details.style.display === 'none' ? 'block' : 'none';
        };
    });
}

export function setEditingTodoId(val) { editingTodoId = val; }