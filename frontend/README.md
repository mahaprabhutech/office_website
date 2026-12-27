# React frontend

Run `npm ci`, then `npm run dev` from this folder. Run `npm test` for structure checks and `npm run build` to regenerate `dist/`. The public pages have fallback content. Admin login, saved content and form submissions require Laravel.

[App.jsx](src/App.jsx) loads [admin](src/admin/) for `/admin/*` and [website](src/website/) for the remaining paths. Both use [shared](src/shared/). Keep dependencies in that direction. [Vite](vite.config.js) and [editor settings](jsconfig.json) define the same aliases, `@website`, `@admin` and `@shared`.

[Public API client](src/website/services/api.js) and [admin API client](src/admin/services/api.js) use separate Axios instances. Only the admin instance handles the sign-in token. [Auth state](src/admin/auth/) and [navigation](src/admin/config/navigation.js) belong to the panel.

[Website design](../docs/WEBSITE-DESIGN.md) · [Feature guide](../README.md) · [Local setup and deployment](../docs/SETUP.md)
