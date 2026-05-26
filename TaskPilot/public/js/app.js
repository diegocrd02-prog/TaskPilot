const API_URL = 'http://127.0.0.1:8000/api/tasks';

const taskForm = document.getElementById('taskForm');
const taskIdInput = document.getElementById('taskId');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const priorityInput = document.getElementById('priority');
const dueDateInput = document.getElementById('dueDate');
const tagsInput = document.getElementById('tags');

const submitButton = document.getElementById('submitButton');
const cancelEditButton = document.getElementById('cancelEditButton');

const tasksContainer = document.getElementById('tasksContainer');

const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const priorityFilter = document.getElementById('priorityFilter');

const totalTasks = document.getElementById('totalTasks');
const pendingTasks = document.getElementById('pendingTasks');
const completedTasks = document.getElementById('completedTasks');
const highPriorityTasks = document.getElementById('highPriorityTasks');

let tasks = [];

document.addEventListener('DOMContentLoaded', getTasks);

taskForm.addEventListener('submit', handleSubmit);
cancelEditButton.addEventListener('click', resetForm);

searchInput.addEventListener('input', renderTasks);
statusFilter.addEventListener('change', renderTasks);
priorityFilter.addEventListener('change', renderTasks);

async function getTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('Error al cargar las tareas');
        }

        tasks = await response.json();

        renderTasks();
        updateDashboard();
    } catch (error) {
        console.error(error);
        tasksContainer.innerHTML = `
            <p class="empty-message">No se pudieron cargar las tareas.</p>
        `;
    }
}

async function handleSubmit(event) {
    event.preventDefault();

    const taskId = taskIdInput.value;

    const taskData = {
        title: titleInput.value.trim(),
        description: descriptionInput.value.trim(),
        priority: priorityInput.value,
        status: 'pending',
        tags: parseTags(tagsInput.value),
        due_date: dueDateInput.value || null
    };

    if (!taskData.title) {
        alert('El título es obligatorio');
        return;
    }

    if (taskId) {
        await updateTask(taskId, taskData);
    } else {
        await createTask(taskData);
    }
}

async function createTask(taskData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error('Error al crear la tarea');
        }

        resetForm();
        await getTasks();
    } catch (error) {
        console.error(error);
        alert('No se pudo crear la tarea');
    }
}

async function updateTask(id, taskData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error('Error al actualizar la tarea');
        }

        resetForm();
        await getTasks();
    } catch (error) {
        console.error(error);
        alert('No se pudo actualizar la tarea');
    }
}

async function deleteTask(id) {
    const confirmDelete = confirm('¿Seguro que quieres eliminar esta tarea?');

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('Error al eliminar la tarea');
        }

        await getTasks();
    } catch (error) {
        console.error(error);
        alert('No se pudo eliminar la tarea');
    }
}

async function toggleTaskStatus(task) {
    const updatedTask = {
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status === 'completed' ? 'pending' : 'completed',
        tags: task.tags || [],
        due_date: task.due_date
    };

    await updateTask(task.id, updatedTask);
}

function editTask(task) {
    taskIdInput.value = task.id;
    titleInput.value = task.title;
    descriptionInput.value = task.description || '';
    priorityInput.value = task.priority;
    dueDateInput.value = task.due_date || '';

    if (Array.isArray(task.tags)) {
        tagsInput.value = task.tags.join(', ');
    } else {
        tagsInput.value = '';
    }

    submitButton.textContent = 'Actualizar tarea';
    cancelEditButton.classList.remove('hidden');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function renderTasks() {
    const filteredTasks = getFilteredTasks();

    tasksContainer.innerHTML = '';

    if (filteredTasks.length === 0) {
        tasksContainer.innerHTML = `
            <p class="empty-message">No hay tareas para mostrar.</p>
        `;
        updateDashboard();
        return;
    }

    filteredTasks.forEach(task => {
        const taskCard = document.createElement('article');
        taskCard.className = `task-card ${task.status === 'completed' ? 'completed' : ''}`;

        const tagsHtml = Array.isArray(task.tags)
            ? task.tags.map(tag => `<span class="badge">${escapeHtml(tag)}</span>`).join('')
            : '';

        taskCard.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <span class="badge status-${task.status}">
                    ${translateStatus(task.status)}
                </span>
            </div>

            <p class="task-description">
                ${task.description ? escapeHtml(task.description) : 'Sin descripción'}
            </p>

            <div class="task-meta">
                <span class="badge priority-${task.priority}">
                    Prioridad: ${translatePriority(task.priority)}
                </span>

                ${
                    task.due_date
                        ? `<span class="badge">Fecha límite: ${formatDate(task.due_date)}</span>`
                        : ''
                }

                ${tagsHtml}
            </div>

            <div class="task-actions">
                <button class="success" data-action="toggle">
                    ${task.status === 'completed' ? 'Marcar pendiente' : 'Completar'}
                </button>

                <button data-action="edit">
                    Editar
                </button>

                <button class="danger" data-action="delete">
                    Eliminar
                </button>
            </div>
        `;

        taskCard.querySelector('[data-action="toggle"]')
            .addEventListener('click', () => toggleTaskStatus(task));

        taskCard.querySelector('[data-action="edit"]')
            .addEventListener('click', () => editTask(task));

        taskCard.querySelector('[data-action="delete"]')
            .addEventListener('click', () => deleteTask(task.id));

        tasksContainer.appendChild(taskCard);
    });

    updateDashboard();
}

function getFilteredTasks() {
    const searchText = searchInput.value.toLowerCase();
    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;

    return tasks.filter(task => {
        const matchesSearch =
            task.title.toLowerCase().includes(searchText) ||
            (task.description && task.description.toLowerCase().includes(searchText));

        const matchesStatus =
            selectedStatus === 'all' || task.status === selectedStatus;

        const matchesPriority =
            selectedPriority === 'all' || task.priority === selectedPriority;

        return matchesSearch && matchesStatus && matchesPriority;
    });
}

function updateDashboard() {
    totalTasks.textContent = tasks.length;

    pendingTasks.textContent = tasks.filter(task => task.status === 'pending').length;

    completedTasks.textContent = tasks.filter(task => task.status === 'completed').length;

    highPriorityTasks.textContent = tasks.filter(task => task.priority === 'high').length;
}

function resetForm() {
    taskForm.reset();

    taskIdInput.value = '';
    priorityInput.value = 'medium';

    submitButton.textContent = 'Crear tarea';
    cancelEditButton.classList.add('hidden');
}

function parseTags(tagsText) {
    if (!tagsText.trim()) {
        return [];
    }

    return tagsText
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag !== '');
}

function translatePriority(priority) {
    const priorities = {
        low: 'Baja',
        medium: 'Media',
        high: 'Alta'
    };

    return priorities[priority] || priority;
}

function translateStatus(status) {
    const statuses = {
        pending: 'Pendiente',
        completed: 'Completada'
    };

    return statuses[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);

    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}

function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}