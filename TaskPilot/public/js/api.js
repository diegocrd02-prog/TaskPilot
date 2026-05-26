const API_URL = 'http://127.0.0.1:8000/api/tasks';

async function getTasks() {
    const response = await fetch(API_URL, {
        headers: {
            'Accept': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error('Error al cargar las tareas');
    }

    return await response.json();
}

async function getTask(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        headers: {
            'Accept': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error('Error al cargar la tarea');
    }

    return await response.json();
}

async function createTask(taskData) {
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

    return await response.json();
}

async function updateTask(id, taskData) {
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

    return await response.json();
}

async function deleteTask(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json'
        }
    });

    if (!response.ok) {
        throw new Error('Error al eliminar la tarea');
    }

    return true;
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

function escapeHtml(text) {
    return String(text ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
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
    if (!dateString) {
        return '';
    }

    const date = new Date(dateString);

    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    });
}