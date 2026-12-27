<?php

return [
    'brand' => [
        'name' => env('ADMIN_BRAND_NAME', 'Mahaprabhu Tech'),
        'company' => env('ADMIN_COMPANY_NAME', 'Mahaprabhu Tech Innovation Private Limited'),
        'primary' => '#EF1717',
        'primary_dark' => '#B80F16',
        'black' => '#111111',
        'background' => '#F7F7F8',
    ],

    /*
    |--------------------------------------------------------------------------
    | Website content modules
    |--------------------------------------------------------------------------
    |
    | The admin panel checks the live database before displaying a module.
    | Field aliases let the same panel work when an existing project uses
    | title/name, image/thumbnail, status/is_active, etc.
    |
    */
    'modules' => [
        'blog-posts' => require __DIR__.'/../resources/admin/modules/blog-posts.php',
        'services' => require __DIR__.'/../resources/admin/modules/services.php',
        'projects' => require __DIR__.'/../resources/admin/modules/projects.php',
        'team-members' => require __DIR__.'/../resources/admin/modules/team-members.php',
        'jobs' => require __DIR__.'/../resources/admin/modules/jobs.php',
        'testimonials' => require __DIR__.'/../resources/admin/modules/testimonials.php',
        'enquiries' => require __DIR__.'/../resources/admin/modules/enquiries.php',
        'job-applications' => require __DIR__.'/../resources/admin/modules/job-applications.php',
        'quotations' => require __DIR__.'/../resources/admin/modules/quotations.php',
    ],

    'settings' => require __DIR__.'/website_fields.php',
];
