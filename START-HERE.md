# Mahaprabhu Tech Innovation
## Website and administration

Open this project at its root in your editor. The website and React admin use one Vite build. Laravel serves their API and a separate Blade admin panel. Both panels use the same database.

| What you want to change | Start here | Local address |
| --- | --- | --- |
| Public website | [Website pages](frontend/src/website/pages/) | [Website](http://localhost:5173/) |
| React admin | [Admin pages](frontend/src/admin/pages/) | [React sign-in](http://localhost:5173/admin/login) |
| Laravel Blade admin | [Blade templates](backend/resources/views/admin/) | [Blade sign-in](http://127.0.0.1:8000/admin/login) |
| Shared logo, colours and API client setup | [Shared React files](frontend/src/shared/) | Both React areas |
| Data and endpoints | [Laravel routes](backend/routes/) and [models](backend/app/Models/) | [Public home JSON](http://127.0.0.1:8000/api/public/home) |

## Start a fresh local copy

1. Extract the whole ZIP. Install PHP 8.3 or 8.4 with SQLite support, Composer 2, and Node.js 22.12+ with npm.
2. On Windows run `run-local-windows.bat`. On macOS or Linux open a terminal in this folder and run `bash run-local-linux.sh`.
3. Open the addresses above. Find your initial `ADMIN_EMAIL` and randomly generated `ADMIN_PASSWORD` in `backend/.env`. Both login forms start blank.

For an existing installation, keep your current environment, database and uploads. Follow [Setup and deployment](docs/SETUP.md) before replacing files.

## Developer references

- [Feature guide](README.md) maps each screen to the code that controls it.
- [Moved files](docs/FILE-MAP.md) maps the previous paths to the new ones.
- [Verification](docs/VERIFICATION.md) lists the automated checks and browser coverage.
