# Publishing this update on an existing Hostinger site

For an unstyled Laravel login, see the [admin sign-in guide](ADMIN-LOGIN-UPDATE.md). The smaller patch only needs the Laravel resource updates.

Use this checklist for the existing Mahaprabhu deployment. The full ZIP includes private server code and a compiled public website. Keep these in separate locations. For a new setup, use the [setup guide](SETUP.md).

1. **Back up your current site.** Keep a restorable copy of the deployed website, Laravel application, database, environment, application key, uploads, storage links, index files and rewrite rules. Test on a staging copy first. Keep the backup outside the public web root.
2. **Check which folders the domain serves.** The earlier server screenshot shows a checkout at `~/domains/mahaprabhutech.online/office_website` and a sibling `public_html`. Check the domain's actual document root and any symlinks in your hosting settings. Compare the live page source with the deployed `index.html`. A Git pull updates only the checkout. The domain might serve a different folder.
3. **Update Laravel.** Extract the new release outside the public folder. Point it at your existing environment, database and uploaded files. Preserve the production entry point and its paths to the Laravel application. Use the same PHP version for Composer and the web app. Skip the empty SQLite placeholder, local launchers and demo seeders. There are no new migrations compared with the previous Premium Admin ZIP.

From the new release's `backend` directory, with the production environment already configured, run each command in order. Stop on errors.

```bash
composer install --no-dev --prefer-dist --optimize-autoloader
php artisan config:clear
php artisan route:clear
php artisan view:clear
php artisan route:list --path=api/admin/reach
```

The route list should include GET and PUT. If you normally rebuild Laravel caches after deploying, use `php artisan config:cache`, `php artisan route:cache` and `php artisan view:cache`. Run each command separately.

4. **Publish the frontend.** The [compiled frontend](../frontend/dist/) expects the API at `/api` on the website domain and uploaded files under `/storage`. If that matches your site, use the included build. Otherwise review [hosting](SETUP.md#hosting) and rebuild first. Copy the contents of `frontend/dist/` into the confirmed frontend root. Copy `assets/`, `art/`, `images/`, `documents/`, `licenses/` and `favicon.png` first, then replace the frontend `index.html` last. Keep the old assets until verification is complete.
5. **Retain your routing.** Preserve the working `.htaccess`, `index.php`, `/api` and `/storage` configuration. The sample frontend `.htaccess` is a simple React fallback. A mixed Laravel and React deployment needs Laravel requests handled before that fallback. Keep Laravel source, environment files and private storage outside the public root. If you use the React panel on the website, `/admin/login` must serve the React application. If you use the Laravel panel on this domain, keep the existing Laravel routes for `/admin/*` ahead of the React fallback.
6. **Check the result.** Clear any enabled hosting or CDN cache and hard-refresh with **Ctrl + F5**. Open `/art/world-land.svg` to check the map asset. Open `/api/public/home` and confirm it returns JSON containing `reach`. In **More**, choose **World map**. Sign in and check **Homepage** and **World map**. Verify an existing project, a team photo and a contact submission on staging.

If the old design remains, compare the JavaScript filename in the live page source with [the new index](../frontend/dist/index.html). If they differ, confirm the document root and cached HTML. If the map works but the admin has no new controls, check the deployed Laravel routes, config cache, admin role and which panel the domain serves. Restore the previous application and frontend together if the update fails.
