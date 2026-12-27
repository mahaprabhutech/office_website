<?php

return [
    'label' => 'Enquiries',
    'singular' => 'Enquiry',
    'table' => 'enquiries',
    'icon' => 'inbox',
    'description' => 'Review enquiries submitted from the contact form.',
    'search' => ['name', 'email', 'mobile', 'phone', 'company', 'service', 'message'],
    'title_columns' => ['name', 'company', 'email'],
    'status_columns' => ['status'],
    'date_columns' => ['created_at'],
    'create' => false,
    'delete' => false,
    'fields' => [
        ['columns' => ['name'], 'label' => 'Name', 'type' => 'text', 'readonly' => true],
        ['columns' => ['email'], 'label' => 'Email', 'type' => 'email', 'readonly' => true],
        ['columns' => ['mobile', 'phone'], 'label' => 'Mobile', 'type' => 'text', 'readonly' => true],
        ['columns' => ['company'], 'label' => 'Company', 'type' => 'text', 'readonly' => true],
        ['columns' => ['service'], 'label' => 'Interested Service', 'type' => 'text', 'readonly' => true],
        ['columns' => ['budget_range', 'budget'], 'label' => 'Budget Range', 'type' => 'text', 'readonly' => true],
        ['columns' => ['message'], 'label' => 'Message', 'type' => 'textarea', 'readonly' => true, 'span' => 2],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['new' => 'New', 'contacted' => 'Contacted', 'qualified' => 'Qualified', 'closed' => 'Closed', 'converted' => 'Converted']],
        ['columns' => ['internal_notes', 'admin_notes', 'notes'], 'label' => 'Admin Notes', 'type' => 'textarea', 'span' => 2],
    ],
];
