# Mahaprabhu website administration

Open [React Admin](http://localhost:5173/admin/login) after following [Start here](../START-HERE.md). The logo opens the website. **View website** opens a separate tab. **Ctrl K** or the search icon finds menus. The bell lists new submissions. Use the menu icon on a phone.

## Make a change

1. Choose a menu in the sidebar. Search or filter the list if you need an existing record.
2. Choose **Add** or select a name to edit. Asterisks indicate required fields. Use one entry per line in lists.
3. Save the record and select **View page**. Refresh an already open page to see the latest version.
4. To take content offline, clear **Visible on website**, turn off approval, or save an article as a draft. Delete only when the record can be removed permanently.

| Menu | What you can do |
| --- | --- |
| Homepage | Edit the mission, vision, project steps, deliverables, stories, questions and artwork. [Homepage guide](HOMEPAGE-AND-MAP.md) |
| World map | Preview, add or hide locations, review totals and change the reporting date. [Publish a location](HOMEPAGE-AND-MAP.md#publish-the-first-location) |
| Dashboard | Review totals, incoming work and project visibility. Jump directly to an editor or create a project or team member. Totals include hidden records. |
| Projects | Set category, status, text, visibility, display order, project plan, features, technology and links. Upload a cover, logo, PDF brochure and captioned gallery images. Reorder photos with the arrows. |
| Team | Set a name, role, department, portrait, biography, skills, email and LinkedIn link. The email and link appear publicly when provided. This menu is separate from login accounts. |
| Services | Manage descriptions, images, benefits and delivery steps. Active services appear in the public catalogue and forms. Featured services also appear on the homepage. |
| Blog & News | Save drafts, publish now or set a future release time. Choose **Published** and leave the date blank for immediate publication. Times in React use the editor’s local time zone. |
| Testimonials | Add a name, organisation, photo, rating and review. Approve only genuine feedback with permission to publish. The sample review starts hidden on new installs. |
| Careers | Manage vacancies, qualifications, openings, responsibilities and closing dates. Hide a job to preserve existing applications. |
| Enquiries | Review contact submissions, assign an owner, choose a follow-up date, set status and keep internal notes. |
| Quotations | Review requirements, update the estimate, proposal reference, status and notes. |
| Applications | Read the application, download the résumé and record the hiring stage and notes. |
| Users & Roles | Create login accounts and adjust roles, passwords or active status. A blank password on edit keeps the current one. |
| Settings | Update company details, light and dark logos, contact data, homepage, emblem, product slides, process, page introductions, company and legal text, social links, menu labels and search metadata. Save one settings group at a time. |

## Publishing rules

- Smaller display order numbers come first. Active projects appear on Projects. Mark a project as featured to include it in the homepage selection. The homepage displays up to four projects, six service cards and the three latest articles.
- GauMitra and Jeev Sathi have dedicated slides and extended product profiles keyed to their original URLs. Hiding a project or turning off its featured flag removes its dedicated slide. Editing a title in React keeps the original project URL. The existing public portfolio filter still excludes Fulawala.
- In Settings, leave optional overrides blank to use the built-in design. Wide hero images work best with the main subject at the right. The original 3D emblem remains independent of custom navigation logos. A custom About or Technology body replaces the standard sections for that page. Clearing the override brings the sections back.
- New photo uploads support WebP, PNG and JPEG. Project brochures use PDF. The React uploader accepts files up to 5 MB, subject to PHP and hosting limits. Uploads are stored before the record is saved. Cancelling a form or removing a gallery entry in React can leave an unused file in storage.
- Inbox updates record work internally. They do not send mail, schedule reminders or deliver proposals. Review existing contact data, sample records, counters and legal copy before public launch.

## Assign access

| Role | Access in React |
| --- | --- |
| Super admin | Full administration including super administrator accounts |
| Admin | Website, inbox, settings and regular user accounts |
| Editor | Content and media |
| HR | Careers and applications |
| Sales | Enquiries and quotations |
| Viewer | Read-only content and submissions, including applicant and customer details |

The [Laravel panel](http://127.0.0.1:8000/admin/login) is available to administrators and super administrators. It uses the same database and website settings. Use React for the complete role list, gallery reordering, menu search and inbox workflows.

## Deploying an update

Install both the Laravel backend and the frontend in this release. Follow [Setup and deployment](SETUP.md) and preserve the current database, key, environment and uploads. No new migration is required relative to the previous Premium Admin release. Never run demo seeders against edited data. Keep the public storage link and route both `/api` and `/storage` to Laravel. The compiled website and panel are in [frontend/dist](../frontend/dist/).

The public site's visual layout, 3D model, custom animation, extended product profiles and linked technology PDFs remain in the source tree. The [developer guide](../README.md) maps the files.
