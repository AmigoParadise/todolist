import { Project } from "./project";
import { Todo } from "./todo";

const projects = [];
let activeProject = null;

function addProject(name) {
    const newProject = new Project(name);
    projects.push(newProject);
    return newProject;
}

function setActiveProject(project) {
    activeProject = project;
}

// Fungsi untuk menghapus proyek
function deleteProject(name) {
    const index = projects.findIndex(p => p.name === name);
    // Mencegah penghapusan proyek 'Default' demi keamanan data
    if (index > -1 && name !== 'Default') { 
        projects.splice(index, 1);
        
        // Jika proyek yang dihapus sedang aktif, pindahkan ke proyek 'Default'
        if (activeProject && activeProject.name === name) {
            activeProject = projects[0];
        }
        saveToLocalStorage();
    }
}

function createTodo(title, desc, date, priority, notes) {
    const finalPriority = priority || 'Low';
    const newTodo = new Todo(title, desc, date, finalPriority, notes);

    if (activeProject) {
        activeProject.addTodo(newTodo);
        saveToLocalStorage();
    }
    return newTodo;
}

function saveToLocalStorage() {
    localStorage.setItem('todoListData', JSON.stringify(projects));
}

function loadFromLocalStorage() {
    const data = localStorage.getItem('todoListData');
    if (data) {
        const parsedData = JSON.parse(data);
        projects.length = 0;
        parsedData.forEach(projData => {
            const newProj = new Project(projData.name);
            projData.todos.forEach(t => {
                const newTodo = new Todo(t.title, t.description, t.dueDate, t.priority, t.notes);
                newTodo.id = t.id;
                newTodo.complete = t.complete;
                newProj.addTodo(newTodo);
            });
            projects.push(newProj);
        });
        if (projects.length > 0) activeProject = projects[0];
    } else {
        const defaultProject = addProject('Default');
        activeProject = defaultProject;
    }
}

// English: Ensure deleteProject is only exported once here
// Bahasa Indonesia: Pastikan deleteProject hanya diekspor sekali di sini
export { 
    projects, 
    addProject, 
    activeProject, 
    createTodo, 
    saveToLocalStorage, 
    loadFromLocalStorage, 
    setActiveProject, 
    deleteProject 
};