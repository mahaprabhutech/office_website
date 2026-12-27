# Installation and deployment

## Fresh local installation

Use PHP 8.3 or 8.4, Composer 2, Node.js 22.12+ and npm. Enable the normal Laravel PHP extensions, including mbstring, XML, fileinfo and PDO SQLite. The scripts use ports 8000 and 5173.

On Windows use [run-local-windows.bat](../run-local-windows.bat). On Linux or macOS use [run-local-linux.sh](../run-local-linux.sh). To run each step yourself, start in the extracted project folder.

```sh
cd backend
composer install
cd ..
php scripts/setup-local.php
cd frontend
npm ci
```

Open one terminal in `backend/` and run `php artisan serve --host=127.0.0.1 --port=8000`. In another terminal in `frontend/` run `npm run dev`. See [the local URLs](../START-HERE.md).

The [setup script](../scripts/setup-local.php) creates a missing Laravel environment file with a random app key and initial admin password. It creates and migrates the local SQLite database, loads demo content on an empty file and links public storage. An existing app key is preserved. Subsequent launches apply pending migrations and skip demo seeding on a populated database. Restart the servers after editing the environment. If Windows blocks the storage link, enable Developer Mode or create the link from a permitted terminal using `php artisan storage:link` in `backend/`.

### First login

Open the local `backend/.env` file and use its `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The React and Blade panels accept the same initial super administrator. The Blade login is restricted to administrator and super administrator roles. React also supports editor, HR, sales and viewer roles. Each panel has its own sign-in session.

If you created `.env` manually and left `ADMIN_PASSWORD` empty, no initial administrator was created. Set a unique password and email locally and run `php artisan db:seed --class=AdminUserSeeder` from `backend/`. The seeder leaves existing accounts unchanged. Change your initial password through the panel and remove its bootstrap value from `.env`. Keep the local file private.

## Existing installation

See the [Hostinger checklist](HOSTINGER-UPDATE.md) for the compiled release and the [homepage guide](HOMEPAGE-AND-MAP.md) for the new controls.

1. Extract to a clean folder. Preserve your existing database, Laravel `.env`, application key, storage and deployment configuration. Back them up before switching. The ZIP includes an empty SQLite placeholder.
2. Bring your environment configuration into the new checkout. Do not overwrite the existing database with the empty placeholder. Keep `APP_URL` pointed at Laravel and `FRONTEND_URL` at the website. The latter also powers the Blade panel's website link.
3. In `backend/` run `composer install`, `php artisan config:clear`, `php artisan route:clear` and `php artisan view:clear`. Check `php artisan migrate:status` before applying any pending migrations. This reorganization adds no migration. Skip the fresh-install launcher and demo seeders for an existing deployment.
4. Point `public/storage` to the existing public uploads. Preserve the original private storage separately. In `frontend/` run `npm ci`, `npm test`, then `npm run build`. If dependencies change later, repeat `npm ci` before starting development.
5. Test both sign-in pages, a product detail page and an enquiry on staging. The previous source paths are listed in [the file map](FILE-MAP.md).

## Hosting

| Request | Destination |
| --- | --- |
| Website origin, including `/admin/*` | Serve `frontend/dist/` with fallback to `index.html` for React routes. |
| Website origin, `/api/*` and `/storage/*` | Forward these paths to Laravel before the React fallback. Preserve the request path. |
| Laravel origin, including `/admin/*` | Use `backend/public/` as document root and route dynamic requests to `index.php`. |

Blade ships [its own login design](ADMIN-LOGIN-UPDATE.md) with the page. Keep the entire backend resources folder in the deployment.

The two servers share the path `/admin`. Use different origins to expose both panels. If you choose one panel on a single host, explicitly route `/admin/*` to the chosen application. The Vite proxy only runs during development and local preview. A static host needs the production routing above.

The supplied frontend build uses `/api`. To change API origins, set `VITE_API_URL` at build time, adjust Laravel's `FRONTEND_URL` to the allowed origin and rebuild. Uploaded media still uses `/storage`. Keep that proxy in place. Production deployments should use their own environment, HTTPS, `APP_DEBUG=false` and private server settings. No production environment, user records or uploaded files are bundled.
