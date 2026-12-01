# Son Tra Tourist website redesign: handoff for Claude Code

## What this is
A one-file redesign of https://sontratourist.com (private airport transfers and tours in Da Nang, Vietnam).
Everything (HTML, CSS, JS, translations) is in `index.html`. No build step.

## Files
- `index.html`: the whole site.
- `embed_photos.py`: optional. Downloads every photo and writes `index-with-photos.html` with the photos stored inside the file, so it works offline.
  Run: `python3 embed_photos.py index.html`

## First task
1. Create a public GitHub repo named `sontratourist`.
2. Add `index.html` (and `embed_photos.py`, `HANDOFF.md`) on the `main` branch.
3. Turn on GitHub Pages: deploy from `main`, folder `/ (root)`.
4. Reply with the live URL (https://USERNAME.github.io/sontratourist/).
5. Open the live site and check that the map tiles, photos and Wikipedia landmark photos actually load.
   These have never been tested with real internet access, so fix anything that doesn't show.

## How the site works
- **Pages:** hash routing inside one file. `#/` is home, plus `#/tour/<slug>`, `#/route/<slug>`, `#/tours`, `#/routes`, `#/guides` and `#/contact`.
  All internal links stay inside the redesign. Only the privacy policy still links to the original site, because its text isn't available yet.
- **Languages:** English, Vietnamese, Chinese, Russian and Korean. All text is in `window.I18N` and applied through `data-i18n` attributes.
  The language comes from `?lang=` or the browser language.
- **Opening interactive map:** Leaflet 1.9.4 from cdnjs with CARTO Voyager tiles (OpenStreetMap data).
  It has 18 numbered attraction pins, area filter buttons and a side list, and each pin's popup shows a photo, description and tour links.
- **Tour and route pages:** a schematic SVG map where a point travels between stops.
  At each stop the landmark's photo zooms out of the pin, then shrinks back into it as the point leaves.
- **Photos:**
  - The business's own photos are used from https://sontratourist.com/assets/.
  - Unsplash photos are referenced by ID through `UNS()`.
  - Landmark photos are looked up live from each landmark's Wikipedia article (the `WIKI` map) through the REST summary API, with backup photos in `LMI`.
  - The footer credits Wikimedia Commons; check each photo's licence before launch.
- **Booking:** there is no backend. Buttons open WhatsApp (wa.me/84931056777) with a prefilled message, or the phone dialler.
- **Icons:** the phone, WhatsApp, Zalo, KakaoTalk, LINE and WeChat icons are drawn SVGs stored inside the file as data URIs.

## Open items
- Tour itineraries use only the stops listed on the original tour cards. There are no times or day splits, because the original tour pages couldn't be read.
  Ask the owner for the full itineraries.
- Seven landmarks use stand-in backup photos if their Wikipedia photo doesn't load: Han Market, Thanh Ha, Lap An, Khai Dinh, Than Tai, the Ba Na gardens and the airport.
- The privacy policy page is needed (owner to supply the text).
- The Chinese, Russian and Korean translations need review by a native speaker.
- CARTO free tiles have traffic limits; get a key or plan if traffic grows.
