# Mahaprabhu Tech Innovation Private Limited

[Start locally](START-HERE.md) · [Setup and deployment](docs/SETUP.md) · [Moved files](docs/FILE-MAP.md) · [Tests](docs/VERIFICATION.md)

## How to identify the admin panel

Both admin interfaces use `/admin/login` on different servers. A link such as `/admin/projects` on the website opens the React panel. A link such as `/admin/manage/projects` on the Laravel host opens the Blade panel. They share records. Their menus, forms, authentication and permission checks are separate.

| Area | Router or entry point | Main implementation |
| --- | --- | --- |
| Public website | [WebsiteRoutes.jsx](frontend/src/website/WebsiteRoutes.jsx) | [Public layout](frontend/src/website/layouts/PublicLayout.jsx), [pages](frontend/src/website/pages/), [components](frontend/src/website/components/) |
| React admin | [AdminRoutes.jsx](frontend/src/admin/AdminRoutes.jsx) | [Layout](frontend/src/admin/layouts/AdminLayout.jsx), [navigation](frontend/src/admin/config/navigation.js), [pages](frontend/src/admin/pages/) |
| Shared React | [App.jsx](frontend/src/App.jsx) | [Common components, styles and client](frontend/src/shared/) |
| Website API and submissions | [Website API routes](backend/routes/website/api.php) | [Website controllers](backend/app/Http/Controllers/Website/) |
| React admin API | [Auth routes](backend/routes/admin/auth.php), [admin endpoints](backend/routes/admin/api.php) | [Admin API controllers](backend/app/Http/Controllers/Admin/Api/) |
| Blade admin | [Web routes](backend/routes/admin/web.php) | [Web controllers](backend/app/Http/Controllers/Admin/Web/), [Blade views](backend/resources/views/admin/) |
| Shared data | [Models](backend/app/Models/) | [Migrations](backend/database/migrations/), [seeders](backend/database/seeders/) |

## Find a feature

Website paths in this table start inside [website/pages](frontend/src/website/pages/). React admin paths start inside [admin](frontend/src/admin/). Blade content definitions live in [resources/admin/modules](backend/resources/admin/modules/). The API controllers are under [Admin/Api](backend/app/Http/Controllers/Admin/Api/).

| Feature | Website | React admin | Blade module or view | Admin API controller |
| --- | --- | --- | --- | --- |
| Dashboard | — | `pages/dashboard/` | `views/admin/dashboard/` | `DashboardController` |
| Services | `services/` | `modules/services.js` | `services.php` | `ServiceController` |
| Products and projects | `projects/` | `modules/projects.js` | `projects.php` | `ProjectController` |
| Team | `team/` | `modules/team-members.js` | `team-members.php` | `TeamMemberController` |
| Careers | `careers/` | `modules/jobs.js` | `jobs.php` | `JobController` |
| Applications | `careers/` | `pages/job-applications/` | `job-applications.php` | `JobApplicationController` |
| Blog and news | `blog/` | `modules/blog-posts.js` | `blog-posts.php` | `BlogPostController` |
| Testimonials | Home API data | `modules/testimonials.js` | `testimonials.php` | `TestimonialController` |
| Enquiries | `contact/` | `pages/enquiries/` | `enquiries.php` | `EnquiryController` |
| Quotations | `quote/` | `pages/quotations/` | `quotations.php` | `QuotationController` |
| Users and roles | — | `pages/users/` | `views/admin/users/` | `UserController` |
| Settings | `home/` | `pages/settings/` | `views/admin/settings/` | `SettingsController` |

For static content, edit [Home](frontend/src/website/pages/home/), [About](frontend/src/website/pages/about/), [Technology](frontend/src/website/pages/technology/) or [legal pages](frontend/src/website/pages/legal/). The public [contact page](frontend/src/website/pages/contact/ContactPage.jsx) and [footer](frontend/src/website/components/Footer.jsx) include their own contact details. The home page reads the hero text and counters from `/api/public/home` when available. The two settings screens expose different sets of fields.

## Common changes

### Update GauMitra or Jeev Sathi

- Edit live project records through an admin panel. Public reads use [PublicController.php](backend/app/Http/Controllers/Website/PublicController.php).
- The [project detail page](frontend/src/website/pages/projects/ProjectDetailPage.jsx) combines API data with [fallback records](frontend/src/website/data/fallback/projects.js) and the [GauMitra](frontend/src/website/data/products/gaumitra.js) or [Jeev Sathi](frontend/src/website/data/products/jeev-sathi.js) profile. Keep the slugs `gaumitra` and `jeev-sathi` consistent.
- [Portfolio ordering](frontend/src/website/utils/portfolio.js) is shared by Home and Projects. [Visibility rules](frontend/src/website/utils/projectVisibility.js) preserve the existing Fulawala filter. Fallback records can still appear when a project is missing from an API list.
- [ProductPortfolioSeeder.php](backend/database/seeders/ProductPortfolioSeeder.php) supplies the initial product records for a fresh local setup. Rerunning it can replace edited product data.

### Change an admin form

For React, change the matching [module definition](frontend/src/admin/modules/). All six use [AdminContentPage.jsx](frontend/src/admin/pages/content/AdminContentPage.jsx). For Blade, edit the matching [PHP definition](backend/resources/admin/modules/) or the shared [content views](backend/resources/views/admin/content/). [site_admin.php](backend/config/site_admin.php) sets the module order, branding and settings.

For a new saved field, also check the relevant migration, model, API validation, Blade form and public display. Both panels write to the same tables.

### Trace a contact submission

[ContactPage.jsx](frontend/src/website/pages/contact/ContactPage.jsx) posts to `/api/contact`. [SubmissionController.php](backend/app/Http/Controllers/Website/SubmissionController.php) validates the request and writes an [Enquiry](backend/app/Models/Enquiry.php). The React [enquiries page](frontend/src/admin/pages/enquiries/) reads `/api/admin/enquiries`. Blade uses [ContentController.php](backend/app/Http/Controllers/Admin/Web/ContentController.php) and [enquiries.php](backend/resources/admin/modules/enquiries.php).

### Change appearance or branding

| Area | Styles | Images and documents |
| --- | --- | --- |
| Website | [Website CSS](frontend/src/website/styles/index.css) | [Product logos](frontend/public/images/), [public PDFs](frontend/public/documents/) |
| React admin | [Admin CSS](frontend/src/admin/styles/index.css) | [Shared logo component](frontend/src/shared/components/Logo.jsx) |
| Both React areas | [Colour tokens](frontend/src/shared/styles/theme.css), [base CSS](frontend/src/shared/styles/) | [Brand images](frontend/public/images/) |
| Blade admin | [Blade CSS](backend/public/admin-assets/css/admin.css) | [Blade assets](backend/public/admin-assets/), [server images](backend/public/images/) |

The existing image and PDF URLs remain stable. Frontend and backend image folders are served by different hosts and contain different product image sizes. Keep both when deploying separately. The compiled [dist](frontend/dist/) folder is replaceable. Edit the source, then rebuild.
