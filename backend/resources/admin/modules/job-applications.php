<?php

return [
    'label' => 'Job Applications',
    'singular' => 'Job Application',
    'table' => 'job_applications',
    'icon' => 'user-check',
    'description' => 'Review candidates who applied from the careers page.',
    'search' => ['name', 'full_name', 'email', 'phone', 'position', 'job_title'],
    'title_columns' => ['name', 'full_name', 'email'],
    'status_columns' => ['status'],
    'date_columns' => ['created_at'],
    'create' => false,
    'delete' => false,
    'fields' => [
        ['columns' => ['name', 'full_name'], 'label' => 'Candidate Name', 'type' => 'text', 'readonly' => true],
        ['columns' => ['email'], 'label' => 'Email', 'type' => 'email', 'readonly' => true],
        ['columns' => ['phone', 'mobile'], 'label' => 'Phone', 'type' => 'text', 'readonly' => true],
        ['columns' => ['position', 'job_title', 'applied_for'], 'label' => 'Applied Position', 'type' => 'text', 'readonly' => true],
        ['columns' => ['experience', 'experience_years'], 'label' => 'Experience', 'type' => 'text', 'readonly' => true],
        ['columns' => ['resume', 'resume_path', 'cv'], 'label' => 'Resume', 'type' => 'file', 'readonly' => true],
        ['columns' => ['cover_letter', 'message'], 'label' => 'Cover Letter', 'type' => 'textarea', 'readonly' => true, 'span' => 2],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['received' => 'Received', 'shortlisted' => 'Shortlisted', 'interview' => 'Interview', 'selected' => 'Selected', 'rejected' => 'Rejected']],
        ['columns' => ['internal_notes', 'admin_notes', 'notes'], 'label' => 'Admin Notes', 'type' => 'textarea', 'span' => 2],
    ],
];
