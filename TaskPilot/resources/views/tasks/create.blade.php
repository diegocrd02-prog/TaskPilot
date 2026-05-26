<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>TaskPilot | Nueva tarea</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/png" href="{{ asset('img/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>

    <main class="app">
        @include('components.navbar')

        <section class="task-form-section">
            <h2>Crear nueva tarea</h2>

            <form id="createTaskForm">
                <div class="form-group">
                    <label for="title">Título</label>
                    <input 
                        type="text" 
                        id="title" 
                        placeholder="Ej: Estudiar Laravel" 
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="description">Descripción</label>
                    <textarea 
                        id="description" 
                        placeholder="Descripción opcional"
                    ></textarea>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="priority">Prioridad</label>

                        <select id="priority">
                            <option value="low">Baja</option>
                            <option value="medium" selected>Media</option>
                            <option value="high">Alta</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label for="dueDate">Fecha límite</label>
                        <input type="date" id="dueDate">
                    </div>
                </div>

                <div class="form-group">
                    <label for="tags">Etiquetas</label>
                    <input 
                        type="text" 
                        id="tags" 
                        placeholder="Ej: estudio, laravel, frontend"
                    >
                </div>

                <button type="submit">Crear tarea</button>

                <a href="{{ route('tasks.index') }}" class="button-link secondary-link">
                    Cancelar
                </a>
            </form>
        </section>
    </main>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/create-task.js') }}"></script>
</body>
</html>