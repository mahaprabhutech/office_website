# Verification

The project was checked locally with PHP 8.4, SQLite, Composer 2, Node 24 and Chromium. No live deployment or production database was used.

| Check | Coverage |
| --- | --- |
| Backend tests | 13 tests with 147 assertions. Tests include role visibility, team uploads, gallery editing, homepage changes, scheduled posts, settings, quotations and application handling. Website API reads, submissions, protected admin access, publishing a service, Blade sign-in, nine module lists, enabled creation forms, project detail and edit views. |
| Frontend tests | 5 checks covering import boundaries, admin links and form definitions, project visibility, custom homepage text, WebP files and slide destinations. |
| Browser checks | 16 public page visits including GauMitra, Jeev Sathi and both technology PDFs. Sign-in, all 12 React admin destinations, sign-out, the Blade dashboard and project screens. A local enquiry appeared in both panels. The editor flow covered WebP uploads, team visibility, project creation, gallery caption, URL stability, phone changes, enquiry review and mobile navigation. |
| Visual checks | Local Chromium at widths from 320 to 1440 pixels. Checked all three illustrated slides, mobile menu, the temple composition, emblem highlights, project cards, footer, and page widths on desktop and phone layouts. |
| Earlier Puri release motion checks | Automatic and manual slide changes, scrolling service links, pause and resume, reduced motion, tilt, accordion, return to top, WebGL lazy loading, spin control, emblem values and the static fallback. |
| Build and cache checks | Production Vite build, PHP lint, compiled Blade templates and Laravel route and config caching. |

Mobile checks used browser viewport sizes. Physical phones and Safari were outside this test. The Windows launcher was reviewed from Linux. Windows execution, hosting configuration, external services, and live MySQL or PostgreSQL deployments were outside this local check.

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
