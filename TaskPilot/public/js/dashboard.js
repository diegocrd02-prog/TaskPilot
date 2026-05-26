const totalTasks = document.getElementById('totalTasks');
const pendingTasks = document.getElementById('pendingTasks');
const completedTasks = document.getElementById('completedTasks');
const highPriorityTasks = document.getElementById('highPriorityTasks');
const latestTasksContainer = document.getElementById('latestTasksContainer');

document.addEventListener('DOMContentLoaded', loadDashboard);

async function loadDashboard() {
    try {
        const tasks = await getTasks();

        totalTasks.textContent = tasks.length;
        pendingTasks.textContent = tasks.filter(task => task.status === 'pending').length;
        completedTasks.textContent = tasks.filter(task => task.status === 'completed').length;
        highPriorityTasks.textContent = tasks.filter(task => task.priority === 'high').length;

        renderLatestTasks(tasks.slice(0, 3));
    } catch (error) {
        console.error(error);
        latestTasksContainer.innerHTML = `
            <p class="empty-message">No se pudo cargar el dashboard.</p>
        `;
    }
}

function renderLatestTasks(tasks) {
    latestTasksContainer.innerHTML = '';

    if (tasks.length === 0) {
        latestTasksContainer.innerHTML = `
            <p class="empty-message">No hay tareas todavía.</p>
        `;
        return;
    }

    tasks.forEach(task => {
        const article = document.createElement('article');
        article.className = `task-card ${task.status === 'completed' ? 'completed' : ''}`;

        article.innerHTML = `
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
            </div>
        `;

        latestTasksContainer.appendChild(article);
    });
}