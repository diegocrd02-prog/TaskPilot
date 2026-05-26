<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>TaskPilot | Tareas</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/png" href="{{ asset('img/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>

    <main class="app">
        @include('components.navbar')

        <header class="app-header">
            <h2>Mis tareas</h2>
            <p>Listado completo de tareas</p>
        </header>

        <section class="filters">
            <input type="text" id="searchInput" placeholder="Buscar tarea...">

            <select id="statusFilter">
                <option value="all">Todas</option>
                <option value="pending">Pendientes</option>
                <option value="completed">Completadas</option>
            </select>

            <select id="priorityFilter">
                <option value="all">Todas las prioridades</option>
                <option value="low">Baja</option>
                <option value="medium">Media</option>
                <option value="high">Alta</option>
            </select>
        </section>

        <section class="tasks-section">
            <div id="tasksContainer" class="tasks-container"></div>
        </section>
    </main>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/tasks.js') }}"></script>
</body>
</html>