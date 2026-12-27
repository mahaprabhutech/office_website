# Homepage and world map

Sign in at **/admin/login** on the website with an **Admin** or **Super admin** account. The React panel and Laravel panel share the same database. Your current projects, team profiles, imagery and site settings can stay in place.

## Review the homepage

Choose **Homepage** in the sidebar. Choose a group, edit its fields, select **Save changes**, then **View website**. Refresh an open page to see the saved version. Clear an optional field and save to use the built-in text or image. Existing overrides take priority.

| Group | What changes |
| --- | --- |
| Mission & vision | Homepage title, mission, vision and Odisha illustration. The standard About page uses the same mission and vision, and has an additional purpose statement. A custom About page body takes priority. |
| How we work | Edit four project steps, each with a heading, explanation and deliverable. Change the studio artwork here. |
| Life at Mahaprabhu | Three illustrated stories with independent tab labels, headlines, paragraphs and WebP uploads. Links lead to Team and Careers. |
| World map text | Optional heading, introduction and contact link label. With empty fields the map introduces Odisha first, then changes its wording once a user location is published. |
| Questions & answers | Four expandable client questions and their answers. The quote link leads to the existing enquiry form for estimates. |

The mission, vision, project workflow, culture stories and answers are draft copy for company review. The artwork illustrates examples of work. It does not document specific staff or client visits. Review the wording before launch, especially support commitments and estimates.

**Show on homepage** also controls the shortcut in **More** for the corresponding section. Hide the map separately in **World map → Map settings**. In the Laravel panel, use **Website Settings** for these groups and **World Map** for locations.

## Publish the first location

1. Open **World map → Add location**. Choose a country or territory. The editor will place a suggested pin.
2. For a national total, leave the region blank. For separate regional numbers, give each area a unique name and click its approximate centre on the map. You can also enter latitude and longitude. Never enter individual names, addresses or exact user positions.
3. Enter a verified number of users or leave it blank to publish only the location. Clear **Publish this location** to keep the record hidden. Choose **Save location**.
4. Use **Map settings** to enter the optional reporting date and set the visibility of the section. Save and check the live preview. The admin preview remains available while the section is hidden.
5. Open **View website**. Choose the map pin, location list or previous and next buttons. Zoom in on a selected place. Reset to return to the company base. On a phone the list helps select nearby pins.

The gold location represents the approximate company base in Jagatsinghpur, Odisha. It contributes zero to user totals. New installations have no user pins. Blue pins appear only for published locations you enter. There is no visitor geolocation, analytics import or live tracking.

### How totals work

- Use one national total or separate regional counts in a country. Remove the national entry before adding regional records there. Hidden entries are still checked for duplicates. Make sure groups do not overlap and use the same reporting period.
- The country count uses distinct country and territory codes. Selecting a pin shows that location's count if provided. The overall user total appears only when every visible pin has a count. Empty counts stay unknown.
- Use the eye button to hide or show a location. A hidden pin stays editable. Remove permanently with the trash button and confirm. If another editor saved a change, reload and repeat your edit against the latest list.
- The form supports up to 250 locations, with 240 country and territory presets. The map spans 60° S to 86° N. Coordinates are approximate and editable. Changing a country resets the regional label and suggested coordinates. Check placement before publishing.

## Developer notes

The [section defaults](../frontend/src/shared/companyCopy.js) and [website fields](../backend/config/website_fields.php) define the editor content. The [homepage](../frontend/src/website/pages/home/HomePage.jsx) renders the public sections. The [map editor](../frontend/src/admin/pages/reach/ReachPage.jsx) and [public map](../frontend/src/website/pages/home/sections/GlobalReach.jsx) use the same [projection and controls](../frontend/src/shared/reach/).

The [map service](../backend/app/Support/Admin/ReachMap.php) stores a versioned record under `reach_map_v1` in the existing `site_settings` table, separate from public settings. Authenticated reads and writes use `/api/admin/reach`. The `reach` object on `/api/public/home` only includes published data. The map needs no additional migration, remote tiles or API key.

The [world silhouette](../frontend/public/art/world-land.svg) and [location presets](../backend/config/reach_countries.php) use [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) geographic data. The coastlines were simplified from [1:50m land](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_land.geojson). Country and territory suggestions use [1:50m administrative areas](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson). The map shows coastlines without political borders.
