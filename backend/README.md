# Laravel backend

The website and both admin panels share one Laravel installation. [API routes](routes/api.php) load website, authentication and admin endpoints. [Web routes](routes/web.php) load the session-based Blade panel. The front page runs in React on a separate server.

- [Public controllers](app/Http/Controllers/Website/) handle published content and website forms.
- [Admin API](app/Http/Controllers/Admin/Api/) handles React panel requests. Permissions are checked by [admin middleware](app/Http/Middleware/Admin/).
- [Blade controllers](app/Http/Controllers/Admin/Web/) render [templates](resources/views/admin/). The [module registry](app/Support/Admin/AdminModuleRegistry.php) resolves fields against the current database through [module definitions](resources/admin/modules/).
- [Models](app/Models/), [migrations](database/migrations/) and storage remain shared. Keep private storage outside the public document root.

Use `php artisan route:list` to inspect the registered paths and `php vendor/bin/phpunit` to run the feature tests. Run both inside this folder after installing dependencies.

[Feature guide](../README.md) · [Local setup and deployment](../docs/SETUP.md)
