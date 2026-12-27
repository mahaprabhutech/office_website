<?php

return [
    'label' => 'Testimonials',
    'singular' => 'Testimonial',
    'table' => 'testimonials',
    'icon' => 'message-square',
    'description' => 'Manage client feedback displayed on the website.',
    'search' => ['client_name', 'name', 'company', 'message', 'content'],
    'title_columns' => ['client_name', 'name', 'author_name'],
    'status_columns' => ['active', 'status', 'is_active'],
    'date_columns' => ['created_at'],
    'fields' => [
        ['columns' => ['client_name', 'name', 'author_name'], 'label' => 'Client Name', 'type' => 'text', 'required' => true],
        ['columns' => ['organisation', 'company', 'company_name'], 'label' => 'Company', 'type' => 'text'],
        ['columns' => ['designation', 'position'], 'label' => 'Designation', 'type' => 'text'],
        ['columns' => ['photo', 'image', 'avatar'], 'label' => 'Client Photo', 'type' => 'image'],
        ['columns' => ['review', 'message', 'content', 'testimonial', 'description'], 'label' => 'Testimonial', 'type' => 'textarea', 'required' => true, 'span' => 2],
        ['columns' => ['rating'], 'label' => 'Rating', 'type' => 'number', 'min' => 1, 'max' => 5],
        ['columns' => ['sort_order', 'display_order', 'order'], 'label' => 'Display Order', 'type' => 'number'],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['active' => 'Active', 'inactive' => 'Inactive']],
        ['columns' => ['active', 'is_active'], 'label' => 'Active', 'type' => 'boolean'],
    ],
];
