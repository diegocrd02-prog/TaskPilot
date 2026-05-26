<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('dashboard');
})->name('dashboard');

Route::get('/tasks', function () {
    return view('tasks.index');
})->name('tasks.index');

Route::get('/tasks/create', function () {
    return view('tasks.create');
})->name('tasks.create');

Route::get('/tasks/{id}/edit', function ($id) {
    return view('tasks.edit', [
        'id' => $id,
    ]);
})->name('tasks.edit');