# File map

Use this index to find a file from the original unorganized ZIP. Each link opens the replacement within the extracted project. Unlisted application paths are unchanged. A file with several replacements was split by responsibility.

[Feature guide](../README.md) · [New website files](WEBSITE-DESIGN.md) · [Setup](SETUP.md)

## React website and shared code

| Former path | Current location |
| --- | --- |
| `frontend/src/App.jsx` | [frontend/src/App.jsx](../frontend/src/App.jsx) · [frontend/src/website/WebsiteRoutes.jsx](../frontend/src/website/WebsiteRoutes.jsx) · [frontend/src/admin/AdminRoutes.jsx](../frontend/src/admin/AdminRoutes.jsx) |
| `frontend/src/main.jsx` | [frontend/src/main.jsx](../frontend/src/main.jsx) · [frontend/src/shared/styles/index.css](../frontend/src/shared/styles/index.css) |
| `frontend/src/services/api.js` | [frontend/src/shared/api/createClient.js](../frontend/src/shared/api/createClient.js) · [frontend/src/website/services/api.js](../frontend/src/website/services/api.js) · [frontend/src/admin/services/api.js](../frontend/src/admin/services/api.js) |
| `frontend/src/layouts/PublicLayout.jsx` | [frontend/src/website/layouts/PublicLayout.jsx](../frontend/src/website/layouts/PublicLayout.jsx) |
| `frontend/src/components/Footer.jsx` | [frontend/src/website/components/Footer.jsx](../frontend/src/website/components/Footer.jsx) |
| `frontend/src/components/Header.jsx` | [frontend/src/website/components/Header.jsx](../frontend/src/website/components/Header.jsx) |
| `frontend/src/components/Loading.jsx` | [frontend/src/shared/components/Loading.jsx](../frontend/src/shared/components/Loading.jsx) |
| `frontend/src/components/Logo.jsx` | [frontend/src/shared/components/Logo.jsx](../frontend/src/shared/components/Logo.jsx) |
| `frontend/src/components/PageHero.jsx` | [frontend/src/website/components/PageHero.jsx](../frontend/src/website/components/PageHero.jsx) |
| `frontend/src/components/ProjectCard.jsx` | [frontend/src/website/components/ProjectCard.jsx](../frontend/src/website/components/ProjectCard.jsx) |
| `frontend/src/components/SectionTitle.jsx` | [frontend/src/website/components/SectionTitle.jsx](../frontend/src/website/components/SectionTitle.jsx) |
| `frontend/src/components/ServiceCard.jsx` | [frontend/src/website/components/ServiceCard.jsx](../frontend/src/website/components/ServiceCard.jsx) |
| `frontend/src/pages/AboutPage.jsx` | [frontend/src/website/pages/about/AboutPage.jsx](../frontend/src/website/pages/about/AboutPage.jsx) |
| `frontend/src/pages/BlogDetailPage.jsx` | [frontend/src/website/pages/blog/BlogDetailPage.jsx](../frontend/src/website/pages/blog/BlogDetailPage.jsx) |
| `frontend/src/pages/BlogPage.jsx` | [frontend/src/website/pages/blog/BlogPage.jsx](../frontend/src/website/pages/blog/BlogPage.jsx) |
| `frontend/src/pages/CareersPage.jsx` | [frontend/src/website/pages/careers/CareersPage.jsx](../frontend/src/website/pages/careers/CareersPage.jsx) |
| `frontend/src/pages/ContactPage.jsx` | [frontend/src/website/pages/contact/ContactPage.jsx](../frontend/src/website/pages/contact/ContactPage.jsx) |
| `frontend/src/pages/HomePage.jsx` | [frontend/src/website/pages/home/HomePage.jsx](../frontend/src/website/pages/home/HomePage.jsx) |
| `frontend/src/pages/LegalPage.jsx` | [frontend/src/website/pages/legal/LegalPage.jsx](../frontend/src/website/pages/legal/LegalPage.jsx) |
| `frontend/src/pages/NotFoundPage.jsx` | [frontend/src/shared/components/NotFoundPage.jsx](../frontend/src/shared/components/NotFoundPage.jsx) |
| `frontend/src/pages/ProjectDetailPage.jsx` | [frontend/src/website/pages/projects/ProjectDetailPage.jsx](../frontend/src/website/pages/projects/ProjectDetailPage.jsx) |
| `frontend/src/pages/ProjectsPage.jsx` | [frontend/src/website/pages/projects/ProjectsPage.jsx](../frontend/src/website/pages/projects/ProjectsPage.jsx) |
| `frontend/src/pages/QuotePage.jsx` | [frontend/src/website/pages/quote/QuotePage.jsx](../frontend/src/website/pages/quote/QuotePage.jsx) |
| `frontend/src/pages/ServiceDetailPage.jsx` | [frontend/src/website/pages/services/ServiceDetailPage.jsx](../frontend/src/website/pages/services/ServiceDetailPage.jsx) |
| `frontend/src/pages/ServicesPage.jsx` | [frontend/src/website/pages/services/ServicesPage.jsx](../frontend/src/website/pages/services/ServicesPage.jsx) |
| `frontend/src/pages/TeamPage.jsx` | [frontend/src/website/pages/team/TeamPage.jsx](../frontend/src/website/pages/team/TeamPage.jsx) |
| `frontend/src/pages/TechnologySecurityPage.jsx` | [frontend/src/website/pages/technology/TechnologySecurityPage.jsx](../frontend/src/website/pages/technology/TechnologySecurityPage.jsx) |
| `frontend/src/data/productProfiles.js` | [frontend/src/website/data/productProfiles.js](../frontend/src/website/data/productProfiles.js) · [frontend/src/website/data/products/](../frontend/src/website/data/products/) |
| `frontend/src/data/fallback.js` | [frontend/src/website/data/fallback/](../frontend/src/website/data/fallback/) |
| `frontend/src/utils/projectVisibility.js` | [frontend/src/website/utils/projectVisibility.js](../frontend/src/website/utils/projectVisibility.js) · [frontend/src/website/utils/portfolio.js](../frontend/src/website/utils/portfolio.js) |

## React admin

| Former path | Current location |
| --- | --- |
| `frontend/src/layouts/AdminLayout.jsx` | [frontend/src/admin/layouts/AdminLayout.jsx](../frontend/src/admin/layouts/AdminLayout.jsx) · [frontend/src/admin/config/navigation.js](../frontend/src/admin/config/navigation.js) |
| `frontend/src/context/AuthContext.jsx` | [frontend/src/admin/auth/AuthContext.jsx](../frontend/src/admin/auth/AuthContext.jsx) |
| `frontend/src/components/ProtectedRoute.jsx` | [frontend/src/admin/auth/ProtectedRoute.jsx](../frontend/src/admin/auth/ProtectedRoute.jsx) |
| `frontend/src/pages/admin/AdminContentPage.jsx` | [frontend/src/admin/pages/content/AdminContentPage.jsx](../frontend/src/admin/pages/content/AdminContentPage.jsx) · [frontend/src/admin/modules/](../frontend/src/admin/modules/) |
| `frontend/src/pages/admin/AdminDashboardPage.jsx` | [frontend/src/admin/pages/dashboard/AdminDashboardPage.jsx](../frontend/src/admin/pages/dashboard/AdminDashboardPage.jsx) |
| `frontend/src/pages/admin/AdminEnquiriesPage.jsx` | [frontend/src/admin/pages/enquiries/AdminEnquiriesPage.jsx](../frontend/src/admin/pages/enquiries/AdminEnquiriesPage.jsx) |
| `frontend/src/pages/admin/AdminJobApplicationsPage.jsx` | [frontend/src/admin/pages/job-applications/AdminJobApplicationsPage.jsx](../frontend/src/admin/pages/job-applications/AdminJobApplicationsPage.jsx) |
| `frontend/src/pages/admin/AdminLoginPage.jsx` | [frontend/src/admin/pages/auth/AdminLoginPage.jsx](../frontend/src/admin/pages/auth/AdminLoginPage.jsx) |
| `frontend/src/pages/admin/AdminQuotationsPage.jsx` | [frontend/src/admin/pages/quotations/AdminQuotationsPage.jsx](../frontend/src/admin/pages/quotations/AdminQuotationsPage.jsx) |
| `frontend/src/pages/admin/AdminSettingsPage.jsx` | [frontend/src/admin/pages/settings/AdminSettingsPage.jsx](../frontend/src/admin/pages/settings/AdminSettingsPage.jsx) |
| `frontend/src/pages/admin/AdminUsersPage.jsx` | [frontend/src/admin/pages/users/AdminUsersPage.jsx](../frontend/src/admin/pages/users/AdminUsersPage.jsx) |

## React styles

| Former path | Current location |
| --- | --- |
| `frontend/src/styles/admin.css` | [frontend/src/admin/styles/index.css](../frontend/src/admin/styles/index.css) |
| `frontend/src/styles/components.css` | [frontend/src/website/styles/index.css](../frontend/src/website/styles/index.css) · [frontend/src/shared/styles/index.css](../frontend/src/shared/styles/index.css) · [frontend/src/admin/styles/fields.css](../frontend/src/admin/styles/fields.css) |
| `frontend/src/styles/global.css` | [frontend/src/shared/styles/global.css](../frontend/src/shared/styles/global.css) |
| `frontend/src/styles/pages.css` | [frontend/src/website/styles/index.css](../frontend/src/website/styles/index.css) · [frontend/src/shared/styles/index.css](../frontend/src/shared/styles/index.css) · [frontend/src/admin/styles/fields.css](../frontend/src/admin/styles/fields.css) |
| `frontend/src/styles/product-portfolio.css` | [frontend/src/website/styles/product-portfolio.css](../frontend/src/website/styles/product-portfolio.css) |
| `frontend/src/styles/spiritual-purpose.css` | [frontend/src/website/styles/spiritual-purpose.css](../frontend/src/website/styles/spiritual-purpose.css) |
| `frontend/src/styles/technology-security.css` | [frontend/src/website/styles/technology-security.css](../frontend/src/website/styles/technology-security.css) |
| `frontend/src/styles/theme.css` | [frontend/src/shared/styles/theme.css](../frontend/src/shared/styles/theme.css) |

## Laravel routes and controllers

| Former path | Current location |
| --- | --- |
| `backend/routes/api.php` | [backend/routes/website/api.php](../backend/routes/website/api.php) · [backend/routes/admin/auth.php](../backend/routes/admin/auth.php) · [backend/routes/admin/api.php](../backend/routes/admin/api.php) |
| `backend/routes/web.php` | [backend/routes/admin/web.php](../backend/routes/admin/web.php) |
| `backend/app/Http/Controllers/Admin/AdminUserController.php` | [backend/app/Http/Controllers/Admin/Web/AdminUserController.php](../backend/app/Http/Controllers/Admin/Web/AdminUserController.php) |
| `backend/app/Http/Controllers/Admin/AuthController.php` | [backend/app/Http/Controllers/Admin/Web/AuthController.php](../backend/app/Http/Controllers/Admin/Web/AuthController.php) |
| `backend/app/Http/Controllers/Admin/ContentController.php` | [backend/app/Http/Controllers/Admin/Web/ContentController.php](../backend/app/Http/Controllers/Admin/Web/ContentController.php) |
| `backend/app/Http/Controllers/Admin/DashboardController.php` | [backend/app/Http/Controllers/Admin/Web/DashboardController.php](../backend/app/Http/Controllers/Admin/Web/DashboardController.php) |
| `backend/app/Http/Controllers/Admin/ProfileController.php` | [backend/app/Http/Controllers/Admin/Web/ProfileController.php](../backend/app/Http/Controllers/Admin/Web/ProfileController.php) |
| `backend/app/Http/Controllers/Admin/ProjectImageController.php` | [backend/app/Http/Controllers/Admin/Web/ProjectImageController.php](../backend/app/Http/Controllers/Admin/Web/ProjectImageController.php) |
| `backend/app/Http/Controllers/Admin/SettingsController.php` | [backend/app/Http/Controllers/Admin/Web/SettingsController.php](../backend/app/Http/Controllers/Admin/Web/SettingsController.php) |
| `backend/app/Http/Controllers/Api/Admin/BlogPostController.php` | [backend/app/Http/Controllers/Admin/Api/BlogPostController.php](../backend/app/Http/Controllers/Admin/Api/BlogPostController.php) |
| `backend/app/Http/Controllers/Api/Admin/DashboardController.php` | [backend/app/Http/Controllers/Admin/Api/DashboardController.php](../backend/app/Http/Controllers/Admin/Api/DashboardController.php) |
| `backend/app/Http/Controllers/Api/Admin/EnquiryController.php` | [backend/app/Http/Controllers/Admin/Api/EnquiryController.php](../backend/app/Http/Controllers/Admin/Api/EnquiryController.php) |
| `backend/app/Http/Controllers/Api/Admin/JobApplicationController.php` | [backend/app/Http/Controllers/Admin/Api/JobApplicationController.php](../backend/app/Http/Controllers/Admin/Api/JobApplicationController.php) |
| `backend/app/Http/Controllers/Api/Admin/JobController.php` | [backend/app/Http/Controllers/Admin/Api/JobController.php](../backend/app/Http/Controllers/Admin/Api/JobController.php) |
| `backend/app/Http/Controllers/Api/Admin/ProjectController.php` | [backend/app/Http/Controllers/Admin/Api/ProjectController.php](../backend/app/Http/Controllers/Admin/Api/ProjectController.php) |
| `backend/app/Http/Controllers/Api/Admin/QuotationController.php` | [backend/app/Http/Controllers/Admin/Api/QuotationController.php](../backend/app/Http/Controllers/Admin/Api/QuotationController.php) |
| `backend/app/Http/Controllers/Api/Admin/ServiceController.php` | [backend/app/Http/Controllers/Admin/Api/ServiceController.php](../backend/app/Http/Controllers/Admin/Api/ServiceController.php) |
| `backend/app/Http/Controllers/Api/Admin/SettingsController.php` | [backend/app/Http/Controllers/Admin/Api/SettingsController.php](../backend/app/Http/Controllers/Admin/Api/SettingsController.php) |
| `backend/app/Http/Controllers/Api/Admin/TeamMemberController.php` | [backend/app/Http/Controllers/Admin/Api/TeamMemberController.php](../backend/app/Http/Controllers/Admin/Api/TeamMemberController.php) |
| `backend/app/Http/Controllers/Api/Admin/TestimonialController.php` | [backend/app/Http/Controllers/Admin/Api/TestimonialController.php](../backend/app/Http/Controllers/Admin/Api/TestimonialController.php) |
| `backend/app/Http/Controllers/Api/Admin/UserController.php` | [backend/app/Http/Controllers/Admin/Api/UserController.php](../backend/app/Http/Controllers/Admin/Api/UserController.php) |
| `backend/app/Http/Controllers/Api/AuthController.php` | [backend/app/Http/Controllers/Admin/Api/AuthController.php](../backend/app/Http/Controllers/Admin/Api/AuthController.php) |
| `backend/app/Http/Controllers/Api/PublicController.php` | [backend/app/Http/Controllers/Website/PublicController.php](../backend/app/Http/Controllers/Website/PublicController.php) |
| `backend/app/Http/Controllers/Api/SubmissionController.php` | [backend/app/Http/Controllers/Website/SubmissionController.php](../backend/app/Http/Controllers/Website/SubmissionController.php) |

## Laravel support, configuration and data

| Former path | Current location |
| --- | --- |
| `backend/app/Http/Middleware/AdminAuthenticate.php` | [backend/app/Http/Middleware/Admin/AdminAuthenticate.php](../backend/app/Http/Middleware/Admin/AdminAuthenticate.php) |
| `backend/app/Http/Middleware/EnsureAdmin.php` | [backend/app/Http/Middleware/Admin/EnsureAdmin.php](../backend/app/Http/Middleware/Admin/EnsureAdmin.php) |
| `backend/app/Http/Middleware/EnsureModuleAccess.php` | [backend/app/Http/Middleware/Admin/EnsureModuleAccess.php](../backend/app/Http/Middleware/Admin/EnsureModuleAccess.php) |
| `backend/app/Support/AdminActivity.php` | [backend/app/Support/Admin/AdminActivity.php](../backend/app/Support/Admin/AdminActivity.php) |
| `backend/app/Support/AdminModuleRegistry.php` | [backend/app/Support/Admin/AdminModuleRegistry.php](../backend/app/Support/Admin/AdminModuleRegistry.php) |
| `backend/config/site_admin.php` | [backend/config/site_admin.php](../backend/config/site_admin.php) · [backend/resources/admin/modules/](../backend/resources/admin/modules/) |
| `backend/public/admin-assets/css/admin.css` | [Panel styles](../backend/resources/admin/panel/css/) · [Load order](../backend/resources/views/admin/layouts/appearance.blade.php) · [Login styles](../backend/resources/admin/auth/login.css) |
| `backend/database/seeders/DatabaseSeeder.php` | [backend/database/seeders/DatabaseSeeder.php](../backend/database/seeders/DatabaseSeeder.php) · [backend/database/seeders/AdminUserSeeder.php](../backend/database/seeders/AdminUserSeeder.php) · [backend/database/seeders/WebsiteContentSeeder.php](../backend/database/seeders/WebsiteContentSeeder.php) |
| `backend/tests/Feature/PublicApiTest.php` | [backend/tests/Feature/Website/PublicApiTest.php](../backend/tests/Feature/Website/PublicApiTest.php) |

## Handover files and build output

The setup and change notes replace the previous README-UPDATE.txt, BUILD-VERIFICATION.md and PROJECT-FILE-LIST.txt. Use the [setup guide](SETUP.md), [verification notes](VERIFICATION.md) and this map. The original documentation referred to several missing guides. The new entry point is [START-HERE.md](../START-HERE.md).

The previous Git history and machine-specific dependency folders are excluded. Composer and npm restore dependencies using the included lockfiles. The frontend production output has been rebuilt. Its generated filenames can change on the next build.
