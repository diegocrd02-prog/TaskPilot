const createTaskForm = document.getElementById('createTaskForm');
const titleInput = document.getElementById('title');
const descriptionInput = document.getElementById('description');
const priorityInput = document.getElementById('priority');
const dueDateInput = document.getElementById('dueDate');
const tagsInput = document.getElementById('tags');

createTaskForm.addEventListener('submit', handleCreateTask);

async function handleCreateTask(event) {
    event.preventDefault();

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

    try {
        await createTask(taskData);
        window.location.href = '/tasks';
    } catch (error) {
        console.error(error);
        alert('No se pudo crear la tarea');
    }
}