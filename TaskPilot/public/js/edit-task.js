const editTaskForm = document.getElementById('editTaskForm');

const taskIdInput = document.getElementById('taskId');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const priorityInput = document.getElementById('priority');
const statusInput = document.getElementById('status');
const dueDateInput = document.getElementById('dueDate');
const tagsInput = document.getElementById('tags');

const taskId = taskIdInput.value;

document.addEventListener('DOMContentLoaded', loadTask);
editTaskForm.addEventListener('submit', handleUpdateTask);

async function loadTask() {
    if (!taskId) {
        alert('No se encontró la tarea');
        window.location.href = '/tasks';
        return;
    }

    try {
        const task = await getTask(taskId);

        titleInput.value = task.title;
        descriptionInput.value = task.description || '';
        priorityInput.value = task.priority;
        statusInput.value = task.status;
        dueDateInput.value = task.due_date || '';
        tagsInput.value = Array.isArray(task.tags) ? task.tags.join(', ') : '';
    } catch (error) {
        console.error(error);
        alert('No se pudo cargar la tarea');
        window.location.href = '/tasks';
    }
}

async function handleUpdateTask(event) {
    event.preventDefault();

    const taskData = {
        title: titleInput.value.trim(),
        description: descriptionInput.value.trim(),
        priority: priorityInput.value,
        status: statusInput.value,
        tags: parseTags(tagsInput.value),
        due_date: dueDateInput.value || null
    };

    if (!taskData.title) {
        alert('El título es obligatorio');
        return;
    }

    try {
        await updateTask(taskId, taskData);
        window.location.href = '/tasks';
    } catch (error) {
        console.error(error);
        alert('No se pudo actualizar la tarea');
    }
}