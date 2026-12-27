<?php

use App\Http\Controllers\Website\PublicController;
use App\Http\Controllers\Website\SubmissionController;
use Illuminate\Support\Facades\Route;

Route::prefix('public')->group(function () {
    Route::get('/home', [PublicController::class, 'home']);
    Route::get('/services', [PublicController::class, 'services']);
    Route::get('/services/{service:slug}', [PublicController::class, 'service']);
    Route::get('/projects', [PublicController::class, 'projects']);
    Route::get('/projects/{project:slug}', [PublicController::class, 'project']);
    Route::get('/team', [PublicController::class, 'team']);
    Route::get('/jobs', [PublicController::class, 'jobs']);
    Route::get('/jobs/{job:slug}', [PublicController::class, 'job']);
    Route::get('/posts', [PublicController::class, 'posts']);
    Route::get('/posts/{blogPost:slug}', [PublicController::class, 'post']);
    Route::get('/settings', [PublicController::class, 'settings']);
});

Route::post('/contact', [SubmissionController::class, 'contact']);
Route::post('/quotations', [SubmissionController::class, 'quotation']);
Route::post('/jobs/{job}/apply', [SubmissionController::class, 'jobApplication']);
