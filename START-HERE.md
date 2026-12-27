# Mahaprabhu Tech Innovation

## Admin login update

Read [Admin login and Hostinger installation](docs/ADMIN-LOGIN-UPDATE.md) first if the live administrator screen appears without styles. The Laravel sign-in form now includes its design and artwork in the page. The React login has a separate entry point and matching design. This release includes the full website and admin project.

## Homepage and world map update

- **Already hosting the site?** Follow the [Hostinger release checklist](docs/HOSTINGER-UPDATE.md) to publish the compiled website and updated Laravel application together.
- **Editing the new sections?** Open **Homepage** for mission, vision, project process, culture and client questions. Open **World map** to publish confirmed locations and optional counts. See [the illustrated homepage and map guide](docs/HOMEPAGE-AND-MAP.md).
- The default map shows only Mahaprabhu's Odisha base. Add verified aggregate data in the panel when you are ready. Review the draft copy and illustrations with your team before publishing.

## Website and administration

Open this project at its root in your editor. The website and React admin use one Vite build. Laravel serves their API and a separate Blade admin panel. Both panels use the same database.

| What you want to change | Start here | Local address |
| --- | --- | --- |
| Public website | [Website pages](frontend/src/website/pages/) | [Website](http://localhost:5173/) |
| React admin | [Admin pages](frontend/src/admin/pages/) | [React sign-in](http://localhost:5173/admin/login) |
| Laravel Blade admin | [Blade templates](backend/resources/views/admin/) | [Blade sign-in](http://127.0.0.1:8000/admin/login) |
| Shared React styles and API client setup | [Shared React files](frontend/src/shared/) | Both React areas |
| Data and endpoints | [Laravel routes](backend/routes/) and [models](backend/app/Models/) | [Public home JSON](http://127.0.0.1:8000/api/public/home) |

## Premium admin and website update

Open [the admin guide](docs/ADMIN-GUIDE.md) for a menu-by-menu walkthrough. Use the React panel for the full editing workflow. Public team profiles and administrator accounts have separate menus. Both React and Laravel use the same saved content and settings.


Open the website and select **Our emblem** on the first slide to see the Jagannath-inspired eye. Select Compassion, Integrity or Seva to highlight a part of the logo. The 3D version includes a **Spin logo** button. Check the interpretation of the colours with your team before publishing.

See [Website design and motion](docs/WEBSITE-DESIGN.md) for the WebP artwork, header, footer, homepage slides, scrolling services and 3D logo. The [compiled frontend](frontend/dist/) includes both the public website and the React admin. Serve it over HTTP with your existing API and storage routes.

For existing installations deploy the updated Laravel code and the frontend together. Back up and keep the existing database, application key, uploads and environment. Skip the local launcher and seeders in production. The legal pages still contain starter text for review before launch.

## Start a fresh local copy

1. Extract the whole ZIP. Install PHP 8.3 or 8.4 with SQLite support, Composer 2, and Node.js 22.12+ with npm.
2. On Windows run `run-local-windows.bat`. On macOS or Linux open a terminal in this folder and run `bash run-local-linux.sh`.
3. Open the addresses above. Find your initial `ADMIN_EMAIL` and randomly generated `ADMIN_PASSWORD` in `backend/.env`. Both login forms start blank.

For an existing installation, keep your current environment, database and uploads. Follow [Setup and deployment](docs/SETUP.md) before replacing files.

## Developer references

- [Feature guide](README.md) maps each screen to the code that controls it.
- [Moved files](docs/FILE-MAP.md) maps the previous paths to the new ones.
- [Verification](docs/VERIFICATION.md) lists the automated checks and browser coverage.
