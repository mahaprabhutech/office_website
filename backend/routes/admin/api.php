<?php

use App\Http\Controllers\Admin\Api\BlogPostController;
use App\Http\Controllers\Admin\Api\DashboardController;
use App\Http\Controllers\Admin\Api\EnquiryController;
use App\Http\Controllers\Admin\Api\JobApplicationController;
use App\Http\Controllers\Admin\Api\JobController;
use App\Http\Controllers\Admin\Api\MediaController;
use App\Http\Controllers\Admin\Api\ProjectController;
use App\Http\Controllers\Admin\Api\QuotationController;
use App\Http\Controllers\Admin\Api\ReachController;
use App\Http\Controllers\Admin\Api\ServiceController;
use App\Http\Controllers\Admin\Api\SettingsController;
use App\Http\Controllers\Admin\Api\TeamMemberController;
use App\Http\Controllers\Admin\Api\TestimonialController;
use App\Http\Controllers\Admin\Api\UserController;
use App\Models\User;
use Illuminate\Support\Facades\Route;

Route::prefix('admin')->middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('/dashboard', DashboardController::class);

    Route::middleware('module:content')->group(function () {
        Route::post('media', [MediaController::class, 'store']);
        Route::apiResource('services', ServiceController::class);
        Route::apiResource('projects', ProjectController::class);
        Route::apiResource('team-members', TeamMemberController::class);
        Route::apiResource('blog-posts', BlogPostController::class);
        Route::apiResource('testimonials', TestimonialController::class);
    });

    Route::middleware('module:hr')->group(function () {
        Route::apiResource('jobs', JobController::class);
        Route::apiResource('job-applications', JobApplicationController::class)->only(['index', 'show', 'update']);
        Route::get('/job-applications/{jobApplication}/resume', [JobApplicationController::class, 'resume']);
    });

    Route::middleware('module:sales')->group(function () {
        Route::get('assignees', fn () => User::where('is_active', true)->whereIn('role', ['sales', 'admin', 'super_admin'])->orderBy('name')->get(['id', 'name']));
        Route::apiResource('enquiries', EnquiryController::class)->only(['index', 'show', 'update']);
        Route::apiResource('quotations', QuotationController::class)->only(['index', 'show', 'update']);
    });

    Route::middleware('module:settings')->group(function () {
        Route::apiResource('users', UserController::class);
        Route::get('/reach', [ReachController::class, 'index']);
        Route::put('/reach', [ReachController::class, 'update']);
        Route::get('/settings', [SettingsController::class, 'index']);
        Route::put('/settings', [SettingsController::class, 'update']);
    });
});
