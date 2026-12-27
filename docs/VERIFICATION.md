# Verification

The project was checked locally with PHP 8.4, SQLite, Composer 2, Node 24 and Chromium. No live deployment or production database was used.

| Check | Coverage |
| --- | --- |
| Backend tests | 20 tests with 228 assertions. Login checks cover local asset rendering, session notices and validation feedback. Map tests cover roles, publishing, invalid coordinates, duplicate totals, stale edits, settings and updates across both panels. Tests include role visibility, team uploads, gallery editing, homepage changes, scheduled posts, settings, quotations and application handling. Website API reads, submissions, protected admin access, publishing a service, Blade sign-in, nine module lists, enabled creation forms, project detail and edit views. |
| Frontend tests | 9 checks covering sign-in separation, shared design files, map coordinates, partial counts, import boundaries, admin links and form definitions, project visibility, custom homepage text, WebP files and slide destinations. |
| Browser checks | 16 public page visits including GauMitra, Jeev Sathi and both technology PDFs. Sign-in, all 14 React admin destinations, sign-out, the Blade dashboard and project screens. A local enquiry appeared in both panels. The previous admin release also covered WebP uploads, team visibility, project creation, gallery caption, URL stability, phone changes, enquiry review and mobile navigation. |
| Sign-in layout | Both logins rendered at nine desktop, tablet and phone widths from 320 to 1920 pixels. The browser blocked requests for public admin-assets. The Blade login loaded in one document request. Tested password visibility, login and logout, the protected-page redirect, dashboard rendering and Blade sign-in without JavaScript. |
| Earlier homepage and map tests | A local admin added four temporary country totals, tested the selection and zoom controls, hid and removed a location, toggled the section, and saved a new reporting date and location through Blade. The website reflected both edits. Also checked mission edits on Home and About, culture stories, client questions, navigation links and phone layouts. No test locations ship in the database. |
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
