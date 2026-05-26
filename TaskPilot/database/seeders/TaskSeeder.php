<?php

namespace Database\Seeders;

use App\Models\Task;
use Illuminate\Database\Seeder;

class TaskSeeder extends Seeder
{
    public function run(): void
    {
        Task::create([
            'title' => 'Crear API de tareas',
            'description' => 'Hacer el CRUD en Laravel',
            'priority' => 'high',
            'status' => 'pending',
            'tags' => ['backend', 'laravel'],
            'due_date' => '2026-05-30',
        ]);

        Task::create([
            'title' => 'Diseñar interfaz',
            'description' => 'Crear HTML, CSS y JavaScript vanilla',
            'priority' => 'medium',
            'status' => 'pending',
            'tags' => ['frontend', 'javascript'],
            'due_date' => null,
        ]);

        Task::create([
            'title' => 'Probar filtros',
            'description' => 'Filtrar tareas por prioridad y estado',
            'priority' => 'low',
            'status' => 'completed',
            'tags' => ['testing'],
            'due_date' => null,
        ]);
    }
}