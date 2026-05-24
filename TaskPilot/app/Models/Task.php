<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = [
        'title',
        'description',
        'priority',
        'status',
        'tags',
        'due_date',
    ];

    protected $casts = [
        'tags' => 'array',
        'due_date' => 'date',
    ];
}