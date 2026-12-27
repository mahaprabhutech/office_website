# Public website design

Open the [local setup guide](../START-HERE.md) to run the project. The new design lives in [frontend/src/website](../frontend/src/website/). See the [admin guide](ADMIN-GUIDE.md) to update the website through the redesigned panels.

## The Puri homepage

The opening slide pairs “Technology rooted in seva” with an original illustration of Shree Jagannath Temple and Lord Jagannath’s eyes. The large [Puri artwork](../frontend/public/art/puri-jagannath.webp) is 1942 × 809. Its [smaller WebP](../frontend/public/art/puri-jagannath-small.webp) is 1100 pixels wide. The layout uses the right side of the same composition on mobile. Keep both eyes, the flag and the temple in frame when changing the crop. The glow and embers move independently of the painting.

Choose **Our emblem** to reach the interactive logo at `/#our-emblem`. This design uses the following company interpretation of the colours. Review the wording with the brand team before publication.

| Part of the mark | Company value | Example |
| --- | --- | --- |
| Red ring | Compassion | Reporting an injured animal’s location through GauMitra |
| White circle | Integrity | Explaining scope, costs and data access |
| Black centre | Seva, or service | Helping a farmer share an animal’s treatment history through Jeev Sathi |

The text and examples live in [EmblemStory.jsx](../frontend/src/website/pages/home/sections/EmblemStory.jsx). The three entries follow the order of the highlights in the 3D model and the static fallback. Both are controlled from the same buttons. Settings provides artwork overrides, project slide text and all three colour meanings. The original model and animation are defined in the frontend.

## Where to edit

| Change | Source |
| --- | --- |
| Homepage type, palette, dark navigation and footer | [heritage.css](../frontend/src/website/styles/heritage.css) |
| Lamp light and embers | [TempleLights.jsx](../frontend/src/website/pages/home/sections/TempleLights.jsx) and [showcase.css](../frontend/src/website/styles/showcase.css) |
| Lotus outline, values and logo highlights | [LotusHalo.jsx](../frontend/src/website/components/brand/LotusHalo.jsx) and [emblem.css](../frontend/src/website/styles/emblem.css) |
| Header links, More menu, mobile navigation | [Header.jsx](../frontend/src/website/components/Header.jsx) and [navigation.css](../frontend/src/website/styles/navigation.css) |
| Quote button, footer links and address | [Footer.jsx](../frontend/src/website/components/Footer.jsx) and [footer.css](../frontend/src/website/styles/footer.css). Keep the [contact page](../frontend/src/website/pages/contact/ContactPage.jsx) in sync. |
| Homepage section order, projects and articles | [HomePage.jsx](../frontend/src/website/pages/home/HomePage.jsx) and [home.css](../frontend/src/website/styles/home.css) |
| Slide text, destinations and time on screen | [stories.js](../frontend/src/website/pages/home/stories.js). The interval is in milliseconds and defaults to 13.5 seconds. |
| Slide controls, swipe and automatic advance | [Showcase.jsx](../frontend/src/website/pages/home/sections/Showcase.jsx) and [showcase.css](../frontend/src/website/styles/showcase.css) |
| Scrolling service links | [ServiceRibbon.jsx](../frontend/src/website/pages/home/sections/ServiceRibbon.jsx). The travel animation in [service-ribbon.css](../frontend/src/website/styles/service-ribbon.css) controls the speed. |
| Interactive process steps | [BuildProcess.jsx](../frontend/src/website/pages/home/sections/BuildProcess.jsx) |
| Illustrated interior pages and project details | [PageHero.jsx](../frontend/src/website/components/PageHero.jsx), [ProjectCard.jsx](../frontend/src/website/components/ProjectCard.jsx) and [ProjectDetailPage.jsx](../frontend/src/website/pages/projects/ProjectDetailPage.jsx) |
| Fonts, colours, widths and buttons | [foundation.css](../frontend/src/website/styles/foundation.css). The public theme is scoped to the public layout. |
| Animated logo | [Brand.jsx](../frontend/src/website/components/brand/Brand.jsx), [BrandScene.jsx](../frontend/src/website/components/brand/BrandScene.jsx) and [emblem3d.js](../frontend/src/website/components/brand/emblem3d.js) |
| Motion controls and card tilt | [Motion.jsx](../frontend/src/website/motion/Motion.jsx) and [Tilt.jsx](../frontend/src/website/motion/Tilt.jsx) |

## Content and images

The homepage reads the existing public API. The settings for the first slide are `hero_title` and `hero_subtitle`. A custom, nonblank value takes precedence. Blank values and the original demo strings display the new illustrated introduction. The original settings remain in the database. The counters use `projects_count` and `solutions_count`.

The other two slides and their links are defined in [stories.js](../frontend/src/website/pages/home/stories.js). If you rename a project slug, update these links and the corresponding card, illustration and fallback data. The service strip uses featured services and their published titles. The site retains the existing [portfolio rules](../frontend/src/website/utils/portfolio.js) and preview data when the API is unavailable.

[The art folder](../frontend/public/art/) includes five original illustrations, each in two WebP sizes. Keep the names and replace both sizes together. For wide hero images, leave the left side clear for desktop text and place the main subject on the right for mobile crops. The GauMitra, Jeev Sathi and Odisha field scenes are 1962 pixels wide. The studio image is 1610 pixels wide. The smaller files are 1100 pixels wide. Adjust image descriptions and sizes in [Artwork.jsx](../frontend/src/website/components/Artwork.jsx) if you change the compositions. The artwork is illustrative. It does not depict verified company facilities or employees.

The header, footer and static emblem use the supplied [eye symbol](../frontend/public/art/brand-symbol.webp). The wordmark comes from a separate logo file. The large emblem is a separate geometric 3D model. Changing the image alone will leave the model unchanged. DM Sans, Newsreader and the site images are served locally. [Licences](../frontend/public/licenses/) are included for the fonts, icons and Three.js.

## Motion and performance

The header and footer use CSS rotation. The larger emblem loads Three.js when at least 20% of the logo area enters the viewport. The separate JavaScript file is about 143 kB compressed. Vite can report its size at build time. Pages can display their main content before that file loads. WebGL rendering stops when the section leaves view. A static image is available when the device cannot render WebGL 2.

Visitors can pause and resume from the first banner or the footer. The choice is saved in that browser when storage is available. Reduced motion is honoured by default. With motion off, the controls still change slides and the services can be scrolled manually. The slideshow also waits while the page is hidden, the banner is off screen or a slide link has keyboard focus.

## Updating a running installation

1. Keep your current database, environment, application key, uploads and web server settings. This website update requires no schema change.
2. For the same organized codebase, update the frontend sources, public assets, HTML and both npm package files. Run `npm ci`, `npm test` and `npm run build` from the frontend directory. The included [production build](../frontend/dist/) already targets the same-origin `/api` route.
3. Serve the complete build together, including its art folder and JavaScript files. Preserve the existing API and upload routing described in [deployment](SETUP.md). Check the homepage, both project links, the quote form, a contact submission and both sign-ins on staging.
4. Review the company details, project status, counts and [starter policy text](../frontend/src/website/pages/legal/LegalPage.jsx) before publishing.
