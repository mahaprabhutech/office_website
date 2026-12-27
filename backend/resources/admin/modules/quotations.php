<?php

return [
    'label' => 'Quotation Requests',
    'singular' => 'Quotation Request',
    'table' => 'quotations',
    'icon' => 'file-text',
    'description' => 'Track requests for estimates and proposals.',
    'search' => ['name', 'email', 'phone', 'company', 'service', 'project_type', 'message'],
    'title_columns' => ['name', 'company', 'email'],
    'status_columns' => ['status'],
    'date_columns' => ['created_at'],
    'create' => false,
    'delete' => false,
    'fields' => [
        ['columns' => ['name'], 'label' => 'Name', 'type' => 'text', 'readonly' => true],
        ['columns' => ['email'], 'label' => 'Email', 'type' => 'email', 'readonly' => true],
        ['columns' => ['phone', 'mobile'], 'label' => 'Phone', 'type' => 'text', 'readonly' => true],
        ['columns' => ['company'], 'label' => 'Company', 'type' => 'text', 'readonly' => true],
        ['columns' => ['service', 'project_type'], 'label' => 'Service / Project', 'type' => 'text', 'readonly' => true],
        ['columns' => ['budget', 'budget_range'], 'label' => 'Budget', 'type' => 'text', 'readonly' => true],
        ['columns' => ['message', 'requirements', 'description'], 'label' => 'Requirements', 'type' => 'textarea', 'readonly' => true, 'span' => 2],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['received' => 'Received', 'reviewing' => 'Reviewing', 'proposal_sent' => 'Proposal sent', 'rejected' => 'Rejected', 'accepted' => 'Accepted', 'closed' => 'Closed']],
        ['columns' => ['internal_notes', 'admin_notes', 'notes'], 'label' => 'Admin Notes', 'type' => 'textarea', 'span' => 2],
    ],
];
