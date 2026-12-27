<?php

return [
    'label' => 'Team Members',
    'singular' => 'Team Member',
    'table' => 'team_members',
    'icon' => 'users',
    'description' => 'Manage leadership and team profiles.',
    'search' => ['name', 'designation', 'position', 'bio'],
    'title_columns' => ['name', 'full_name'],
    'status_columns' => ['active', 'status', 'is_active'],
    'date_columns' => ['created_at'],
    'fields' => [
        ['columns' => ['name', 'full_name'], 'label' => 'Full Name', 'type' => 'text', 'required' => true],
        ['columns' => ['designation', 'position', 'role'], 'label' => 'Designation', 'type' => 'text', 'required' => true],
        ['columns' => ['photo', 'image', 'profile_image'], 'label' => 'Profile Photo', 'type' => 'image'],
        ['columns' => ['email'], 'label' => 'Email', 'type' => 'email'],
        ['columns' => ['phone', 'mobile'], 'label' => 'Phone', 'type' => 'text'],
        ['columns' => ['linkedin_url', 'linkedin'], 'label' => 'LinkedIn URL', 'type' => 'url'],
        ['columns' => ['bio', 'description'], 'label' => 'Profile / Bio', 'type' => 'textarea', 'span' => 2],
        ['columns' => ['sort_order', 'display_order', 'order'], 'label' => 'Display Order', 'type' => 'number'],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['active' => 'Active', 'inactive' => 'Inactive']],
        ['columns' => ['active', 'is_active'], 'label' => 'Active', 'type' => 'boolean'],
        ['columns' => ['department'], 'label' => 'Department', 'type' => 'text'],
        ['columns' => ['skills'], 'label' => 'Skills', 'type' => 'list'],
    ],
];
