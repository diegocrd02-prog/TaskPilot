const tasksContainer = document.getElementById('tasksContainer');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const priorityFilter = document.getElementById('priorityFilter');

let tasks = [];

document.addEventListener('DOMContentLoaded', loadTasks);

searchInput.addEventListener('input', renderTasks);
statusFilter.addEventListener('change', renderTasks);
priorityFilter.addEventListener('change', renderTasks);

async function loadTasks() {
    try {
        tasks = await getTasks();
        renderTasks();
    } catch (error) {
        console.error(error);
        tasksContainer.innerHTML = `
            <p class="empty-message">No se pudieron cargar las tareas.</p>
        `;
    }
}

function renderTasks() {
    const filteredTasks = getFilteredTasks();

    tasksContainer.innerHTML = '';

    if (filteredTasks.length === 0) {
        tasksContainer.innerHTML = `
            <p class="empty-message">No hay tareas para mostrar.</p>
        `;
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

                <a class="button-link" href="/tasks/${task.id}/edit">
                    Editar
                </a>

                <button class="danger" data-action="delete">
                    Eliminar
                </button>
            </div>
        `;

        taskCard.querySelector('[data-action="toggle"]')
            .addEventListener('click', () => toggleTaskStatus(task));

        taskCard.querySelector('[data-action="delete"]')
            .addEventListener('click', () => handleDeleteTask(task.id));

        tasksContainer.appendChild(taskCard);
    });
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

async function toggleTaskStatus(task) {
    const updatedTask = {
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status === 'completed' ? 'pending' : 'completed',
        tags: task.tags || [],
        due_date: task.due_date
    };

    try {
        await updateTask(task.id, updatedTask);
        await loadTasks();
    } catch (error) {
        console.error(error);
        alert('No se pudo cambiar el estado de la tarea');
    }
}

async function handleDeleteTask(id) {
    const confirmDelete = confirm('¿Seguro que quieres eliminar esta tarea?');

    if (!confirmDelete) {
        return;
    }

    try {
        await deleteTask(id);
        await loadTasks();
    } catch (error) {
        console.error(error);
        alert('No se pudo eliminar la tarea');
    }
}