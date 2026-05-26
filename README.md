# TaskPilot

TaskPilot es una aplicación web sencilla para gestionar tareas, desarrollada con **Laravel** en el backend y **Vanilla JavaScript** en el frontend.

El proyecto permite crear, listar, editar, completar, filtrar y eliminar tareas. Está pensado como una app pequeña para practicar un CRUD completo usando una API REST en Laravel y una interfaz web sin frameworks de JavaScript.

---

## Tecnologías utilizadas

- Laravel
- PHP
- MySQL o SQLite
- Blade
- Vanilla JavaScript
- HTML5
- CSS3

---

## Funcionalidades

- Ver un dashboard con resumen de tareas.
- Listar todas las tareas.
- Crear nuevas tareas.
- Editar tareas existentes.
- Marcar tareas como completadas o pendientes.
- Eliminar tareas.
- Filtrar tareas por estado.
- Filtrar tareas por prioridad.
- Buscar tareas por texto.
- Añadir etiquetas a las tareas.
- Asignar fecha límite.
- Clasificar tareas por prioridad: baja, media o alta.

---

## Estructura principal del proyecto

```txt
TaskPilot/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── Api/
│   │           └── TaskController.php
│   └── Models/
│       └── Task.php
├── database/
│   ├── migrations/
│   │   └── create_tasks_table.php
│   └── seeders/
│       └── TaskSeeder.php
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── dashboard.js
│   │   ├── tasks.js
│   │   ├── create-task.js
│   │   └── edit-task.js
│   └── img/
│       └── logo.png
├── resources/
│   └── views/
│       ├── dashboard.blade.php
│       ├── partials/
│       │   └── navbar.blade.php
│       └── tasks/
│           ├── index.blade.php
│           ├── create.blade.php
│           └── edit.blade.php
├── routes/
│   ├── api.php
│   └── web.php
├── .env
└── README.md
```

---

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/diegocrd02-prog/TaskPilot
```

Entra en la carpeta del proyecto:

```bash
cd taskpilot
```

Instala las dependencias de PHP:

```bash
composer install
```

Copia el archivo de entorno:

```bash
cp .env.example .env
```

En Windows también puedes usar:

```bash
copy .env.example .env
```

Genera la clave de Laravel:

```bash
php artisan key:generate
```

---

## Archivo `.env`

El archivo `.env` debe estar en la raíz del proyecto:

```txt
TaskPilot/
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── .env
└── artisan
```

Ejemplo recomendado usando **SQLite**:

```env
APP_NAME=TaskPilot
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://127.0.0.1:8000

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MAIL_MAILER=log
MAIL_HOST=127.0.0.1
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="taskpilot@example.com"
MAIL_FROM_NAME="${APP_NAME}"

VITE_APP_NAME="${APP_NAME}"
```

Después de crear o modificar el `.env`, ejecuta:

```bash
php artisan key:generate
```

---

## Configuración de la base de datos

Puedes usar SQLite o MySQL.

### Opción 1: SQLite

En el archivo `.env`, configura:

```env
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
```

Crea el archivo de base de datos:

```bash
type nul > database\database.sqlite
```

En Linux o macOS:

```bash
touch database/database.sqlite
```

Ejecuta las migraciones:

```bash
php artisan migrate
```

---

### Opción 2: MySQL

Crea una base de datos llamada:

```txt
taskpilot
```

Configura el archivo `.env` así:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=taskpilot
DB_USERNAME=root
DB_PASSWORD=
```

Ejecuta las migraciones:

```bash
php artisan migrate
```

---

## Datos de prueba

El proyecto puede incluir un seeder con tareas de ejemplo.

Ejecuta:

```bash
php artisan db:seed
```

O ejecuta migraciones y seeders juntos:

```bash
php artisan migrate --seed
```

---

## Ejecutar el proyecto

Levanta el servidor de Laravel:

```bash
php artisan serve
```

Abre el navegador en:

```txt
http://127.0.0.1:8000
```

---

## Rutas web

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Dashboard principal |
| GET | `/tasks` | Listado de tareas |
| GET | `/tasks/create` | Formulario para crear tarea |
| GET | `/tasks/{id}/edit` | Formulario para editar tarea |

---

## Rutas API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/tasks` | Obtener todas las tareas |
| POST | `/api/tasks` | Crear una nueva tarea |
| GET | `/api/tasks/{task}` | Obtener una tarea concreta |
| PUT/PATCH | `/api/tasks/{task}` | Actualizar una tarea |
| DELETE | `/api/tasks/{task}` | Eliminar una tarea |

---

## Modelo de datos

La tabla `tasks` contiene los siguientes campos:

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | bigint | Identificador único |
| `title` | string | Título de la tarea |
| `description` | text | Descripción opcional |
| `priority` | enum | Prioridad: `low`, `medium`, `high` |
| `status` | enum | Estado: `pending`, `completed` |
| `tags` | json | Etiquetas de la tarea |
| `due_date` | date | Fecha límite |
| `created_at` | timestamp | Fecha de creación |
| `updated_at` | timestamp | Fecha de actualización |

---

## Ejemplo de tarea en JSON

```json
{
    "title": "Estudiar Laravel",
    "description": "Crear una API REST para gestionar tareas",
    "priority": "high",
    "status": "pending",
    "tags": ["backend", "laravel"],
    "due_date": "2026-05-30"
}
```

---

## Funcionamiento general

El proyecto utiliza Laravel para servir las vistas Blade y también para exponer una API REST.

Las vistas Blade cargan archivos JavaScript desde la carpeta `public/js`. Estos scripts usan `fetch()` para comunicarse con la API:

```js
fetch('/api/tasks')
```

La lógica principal queda separada así:

- `api.js`: funciones reutilizables para conectar con la API.
- `dashboard.js`: carga estadísticas y últimas tareas.
- `tasks.js`: lista, filtra, completa y elimina tareas.
- `create-task.js`: crea nuevas tareas.
- `edit-task.js`: carga y actualiza una tarea existente.

---

## Vistas Blade

Las vistas se encuentran en `resources/views`.

El navbar está separado en una vista parcial para evitar repetir HTML:

```txt
resources/views/partials/navbar.blade.php
```

Se incluye en las demás vistas con:

```blade
@include('partials.navbar')
```

---

## Assets públicos

Los archivos CSS, JS e imágenes se cargan desde `public`.

Ejemplos:

```blade
<link rel="stylesheet" href="{{ asset('css/style.css') }}">
<script src="{{ asset('js/api.js') }}"></script>
<img src="{{ asset('img/logo.png') }}" alt="Logo TaskPilot">
<link rel="icon" type="image/png" href="{{ asset('img/logo.png') }}">
```

---

## Capturas

Puedes añadir capturas del proyecto en esta sección:

```md
![Dashboard](public/img/screenshot-dashboard.png)
![Listado de tareas](public/img/screenshot-tasks.png)
```

---

## Posibles mejoras futuras

- Añadir autenticación de usuarios.
- Asociar tareas a cada usuario.
- Añadir categorías personalizadas.
- Añadir paginación.
- Añadir ordenación por fecha o prioridad.
- Añadir modo oscuro.
- Mejorar validaciones visuales en el frontend.
- Añadir notificaciones.
- Añadir tests automatizados.
- Añadir confirmaciones más modernas en lugar de `alert()` y `confirm()`.

---

## Autor

Proyecto desarrollado por **Diego Carrión Rodríguez**.

---

## Licencia

Este proyecto es de uso educativo y puede modificarse libremente.
