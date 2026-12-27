# Fixing the Mahaprabhu admin sign-in

The white page headed “Manage your corporate website from one secure dashboard” belongs to the Laravel Blade panel. In the previous release, that page fetched a shared stylesheet from `/admin-assets/css/admin.css`. It imported several other files. A missing folder, a wrong asset host or a rewrite that returns HTML for CSS can leave that page unstyled. The screenshot alone cannot identify which occurred.

## Install only the Laravel fix on Hostinger

This patch is for the existing Mahaprabhu Premium Admin and World Map releases. It includes the sign-in page and the shared styling for the Blade dashboard. It leaves your authentication code, account records, active projects and public website in place.

1. Back up the current `backend/resources` folder outside the public website. Check that the domain is actually running the Laravel application you plan to update. If you use Git for releases, merge the patch in your local checkout and deploy through your normal process.
2. Extract **Mahaprabhu-Laravel-Login-Patch.zip** in a temporary folder. It contains `backend/resources/`. Copy that tree **into** the matching project root, merging the existing folders. If your live project is `~/domains/mahaprabhutech.online/office_website`, the new stylesheet should end up at `~/domains/mahaprabhutech.online/office_website/backend/resources/admin/auth/login.css`. Copy every patch file, including the brand folder. Review any local customisations to the included Blade templates before overwriting them.
3. Open the terminal and enter the following commands if that is your active project path. Stop if the directory check fails. For a different checkout, use its own backend directory.

```bash
cd ~/domains/mahaprabhutech.online/office_website/backend &&
test -f artisan &&
test -f resources/admin/auth/login.css &&
test -f resources/admin/brand/puri-jagannath-small.webp &&
test -f resources/views/admin/auth/appearance.blade.php &&
php artisan view:clear
```

4. Open `https://mahaprabhutech.online/admin/login` in a private browser window. Hard-refresh with **Ctrl + F5**. The temple, Mahaprabhu eye and Welcome back form should appear. Check the password visibility button, sign in, open a menu and sign out. At phone widths the artwork moves above the form.
5. If you keep Blade views cached, run `php artisan view:cache` after checking the site. This patch needs no database migrations, npm build, Composer changes, new accounts or seeders. Keep deployed source changes in your repository so the next release includes them.

The patch contains server-side resources. Keep the project folder and ZIP outside the public document root. Preserve `.env`, the application key, uploads, database, existing rewrite rules and production entry points. To roll back, restore the original resources from the backup and run `php artisan view:clear`.

## Full project instead

**Mahaprabhu-Admin-Login-Fixed.zip** includes all changes in the patch plus the complete React website, second login design, admin panel, API and production `frontend/dist`. Use one deployment method. If updating a React-hosted login, publish the matching compiled frontend assets and `index.html` together. The React build still needs `/api`, `/art`, `/assets` and `/storage` routed correctly. See `docs/HOSTINGER-UPDATE.md` in the full package. If the domain already sends `/admin/*` to Laravel, keep that routing for the Blade panel. The two interfaces can share a database on separate origins.

## If the old page is still visible

- On the Laravel login, open **View page source** and search for `mahaprabhu-login-styles`. If absent, verify the active Laravel folder and view cache. If the response instead contains only a React root and script tags, check which application owns the URL.
- If the marker exists and the page is still plain, check browser console messages for blocked styles. Blade now returns inline styles, local data images, fonts and the password visibility script. If your site enforces a restrictive Content Security Policy, configure those resources using your existing deployment policy. Avoid disabling site protections.
- A missing file error after an update usually means that only one template was uploaded. Check the complete patch paths under `backend/resources` and Laravel's application log. Keep production debug mode off.

## Where the code lives

| Purpose | Project path |
| --- | --- |
| Blade sign-in layout, brand and form | `backend/resources/views/admin/auth/` |
| Sign-in styles and password control | `backend/resources/admin/auth/` |
| Logo, Puri illustration, fonts and licences | `backend/resources/admin/brand/` |
| Dashboard styles and interactions | `backend/resources/admin/panel/` |
| Dashboard style inclusion order | `backend/resources/views/admin/layouts/appearance.blade.php` |
| React login route, component and styling | `frontend/src/admin/pages/auth/` |
| React site, sign-in and panel entry points | `frontend/src/App.jsx` |

Blade reads the bundled files from the Laravel resources directory at render time. The sign-in page and the dashboard do not request a public `/admin-assets` folder. Images and fonts increase the size of the returned HTML. The login form submits without JavaScript. The visibility control needs JavaScript. Existing Laravel sessions, CSRF validation and sign-in rules remain in place.

The two login stylesheets are distributed separately to support standalone installs. For a shared design change, edit `frontend/src/admin/pages/auth/login.css`, copy it to `backend/resources/admin/auth/login.css` and run `npm test` in the frontend directory. The test compares the stylesheets and shared images when both folders are present. Rebuild the frontend with `npm run build` after a React change.
