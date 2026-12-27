# Verification

The project was checked locally with PHP 8.4, SQLite, Composer 2, Node 24 and Chromium. No live deployment or production database was used.

| Check | Coverage |
| --- | --- |
| Laravel route comparison | All 93 entries match the original methods, URLs, route names and middleware roles. Controller namespaces and source paths changed. |
| Backend tests | 7 tests with 89 assertions. Website API reads, submissions, protected admin access, publishing a service, Blade sign-in, nine module lists, enabled creation forms, project detail and edit views. |
| Frontend tests | 3 checks covering import boundaries, admin links and form definitions, and project visibility. |
| Browser checks | 16 public page visits including GauMitra, Jeev Sathi and both technology PDFs. Sign-in, all 12 React admin destinations, sign-out, the Blade dashboard and project screens. A local enquiry appeared in both panels. Mobile navigation and the React sign-in form were also checked. |
| Build and cache checks | Production Vite build, PHP lint, compiled Blade templates and Laravel route and config caching. |

The Windows launcher was reviewed from Linux. Windows execution, hosting configuration, external services, and live MySQL or PostgreSQL deployments were outside this local check.

## Repeat the checks

After [installing dependencies](SETUP.md), run these commands from the project root on a local development copy.

```sh
cd frontend
npm test
npm run build
cd ../backend
php artisan config:clear
php vendor/bin/phpunit
php artisan route:list
php artisan view:cache
php artisan view:clear
```

The included PHP tests use in-memory SQLite. To repeat the browser check, run both servers locally, send a sample enquiry at `/contact`, and confirm it appears on the React `/admin/enquiries` page and Blade `/admin/manage/enquiries` page. Verify that visiting a public page directly only downloads the public and shared code.
