<?php

return [
    'label' => 'Job Openings',
    'singular' => 'Job Opening',
    'table' => 'jobs',
    'icon' => 'briefcase',
    'description' => 'Publish and manage vacancies on the careers page.',
    'search' => ['title', 'job_title', 'position', 'location', 'description'],
    'title_columns' => ['title', 'job_title', 'position'],
    'status_columns' => ['status', 'is_active'],
    'date_columns' => ['closing_date', 'created_at'],
    'fields' => [
        ['columns' => ['title', 'job_title', 'position'], 'label' => 'Job Title', 'type' => 'text', 'required' => true, 'span' => 2],
        ['columns' => ['slug'], 'label' => 'Slug', 'type' => 'text'],
        ['columns' => ['department'], 'label' => 'Department', 'type' => 'text'],
        ['columns' => ['location'], 'label' => 'Location', 'type' => 'text'],
        ['columns' => ['employment_type', 'job_type', 'type'], 'label' => 'Employment Type', 'type' => 'select', 'options' => ['full-time' => 'Full Time', 'part-time' => 'Part Time', 'contract' => 'Contract', 'internship' => 'Internship']],
        ['columns' => ['experience', 'experience_required'], 'label' => 'Experience Required', 'type' => 'text'],
        ['columns' => ['short_description', 'summary'], 'label' => 'Short Summary', 'type' => 'textarea', 'span' => 2],
        ['columns' => ['description', 'content'], 'label' => 'Job Description', 'type' => 'richtext', 'span' => 2],
        ['columns' => ['requirements'], 'label' => 'Requirements', 'type' => 'textarea', 'span' => 2],
        ['columns' => ['closing_date', 'last_date'], 'label' => 'Application Closing Date', 'type' => 'date'],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['draft' => 'Draft', 'open' => 'Open', 'closed' => 'Closed']],
        ['columns' => ['is_active'], 'label' => 'Visible', 'type' => 'boolean'],
    ],
];
