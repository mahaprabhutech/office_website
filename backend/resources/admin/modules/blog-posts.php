<?php

return [
    'label' => 'Blog Posts',
    'singular' => 'Blog Post',
    'table' => 'blog_posts',
    'icon' => 'newspaper',
    'description' => 'Publish company news, articles and announcements.',
    'search' => ['title', 'slug', 'excerpt', 'content'],
    'title_columns' => ['title', 'name'],
    'status_columns' => ['status', 'is_active', 'published'],
    'date_columns' => ['published_at', 'created_at'],
    'fields' => [
        ['columns' => ['title', 'name'], 'label' => 'Title', 'type' => 'text', 'required' => true, 'span' => 2],
        ['columns' => ['slug'], 'label' => 'Slug', 'type' => 'text', 'help' => 'Leave empty to generate from the title.'],
        ['columns' => ['category'], 'required' => true, 'label' => 'Category', 'type' => 'text'],
        ['columns' => ['excerpt', 'short_description', 'summary'], 'required' => true, 'label' => 'Short Summary', 'type' => 'textarea', 'span' => 2],
        ['columns' => ['content', 'description', 'body'], 'required' => true, 'label' => 'Article Content', 'type' => 'richtext', 'span' => 2],
        ['columns' => ['featured_image', 'image', 'thumbnail'], 'label' => 'Featured Image', 'type' => 'image'],
        ['columns' => ['published_at'], 'label' => 'Publish Date', 'type' => 'datetime-local'],
        ['columns' => ['status'], 'label' => 'Status', 'type' => 'select', 'options' => ['draft' => 'Draft', 'published' => 'Published']],
        ['columns' => ['is_active', 'published'], 'label' => 'Visible on Website', 'type' => 'boolean'],
        ['columns' => ['seo_title', 'meta_title'], 'label' => 'SEO Title', 'type' => 'text', 'span' => 2],
        ['columns' => ['seo_description', 'meta_description'], 'label' => 'SEO Description', 'type' => 'textarea', 'span' => 2],
        ['columns' => ['tags'], 'label' => 'Tags', 'type' => 'list'],
    ],
];
