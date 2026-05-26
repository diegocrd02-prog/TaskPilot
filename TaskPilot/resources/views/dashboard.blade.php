<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>TaskPilot | Dashboard</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/png" href="{{ asset('img/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>

    <main class="app">
        @include('components.navbar')

        <header class="app-header">
            <h2>Dashboard</h2>
            <p>Resumen general de tus tareas</p>
        </header>

        <section class="dashboard">
            <div class="stat">
                <span id="totalTasks">0</span>
                <p>Total</p>
            </div>

            <div class="stat">
                <span id="pendingTasks">0</span>
                <p>Pendientes</p>
            </div>

            <div class="stat">
                <span id="completedTasks">0</span>
                <p>Completadas</p>
            </div>

            <div class="stat">
                <span id="highPriorityTasks">0</span>
                <p>Alta prioridad</p>
            </div>
        </section>

        <section class="tasks-section">
            <h2>Últimas tareas</h2>

            <div id="latestTasksContainer" class="tasks-container"></div>
        </section>
    </main>

    <script src="{{ asset('js/api.js') }}"></script>
    <script src="{{ asset('js/dashboard.js') }}"></script>
</body>
</html>