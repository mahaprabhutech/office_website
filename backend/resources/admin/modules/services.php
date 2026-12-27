<?php

return [
    'label' => 'Services',
    'singular' => 'Service',
    'table' => 'services',
    'icon' => 'briefcase',
    'description' => 'Manage the services shown on the corporate website.',
    'search' => ['title', 'name', 'short_description', 'description'],
    'title_columns' => ['title', 'name', 'service_name'],
    'status_columns' => ['active', 'status', 'is_active'],
    'date_columns' => ['created_at'],
    'fields' => [
        ['columns' => ['title', 'name', 'service_name'], 'label' => 'Service Name', 'type' => 'text', 'required' => true, 'span' => 2],
        ['columns' => ['slug'], 'label' => 'Slug', 'type' => 'text'],
        ['columns' => ['icon'], 'label' => 'Icon Name', 'type' => 'text', 'help' => 'Optional icon class/name used by your frontend.'],
        ['columns' => ['short_description', 'excerpt', 'summary'], 'required' => true, 'label' => 'Short Description', 'type' => 'textarea', 'span' => 2],
        ['columns' => ['description', 'content'], 'required' => true, 'label' => 'Full Description', 'type' => 'richtext', 'span' => 2],
        ['columns' => ['image', 'featured_image', 'thumbnail'], 'label' => 'Service Image', 'type' => 'image'],
        ['columns' => ['sort_order', 'display_order', 'order'], 'label' => 'Display Order', 'type' => 'number'],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['active' => 'Active', 'inactive' => 'Inactive']],
        ['columns' => ['active', 'is_active'], 'label' => 'Active', 'type' => 'boolean'],
        ['columns' => ['benefits'], 'label' => 'Benefits', 'type' => 'list'],
        ['columns' => ['process'], 'label' => 'Process', 'type' => 'list'],
        ['columns' => ['featured'], 'label' => 'Featured on homepage', 'type' => 'boolean'],
    ],
];
