
## Project pages fixed (16 Dec)

Two bugs were breaking the project pages:

1. **Every developer project page said "Project not found".** The projects in `src/data/developersData.js` had no `id`,
   so each card linked to `/developers/<slug>/undefined`. Every project now gets an `id` (1–5 inside its developer)
   and a `slug`, the cards link to `/developers/palm-hills/badya` style URLs, and the page still accepts the old
   numeric form (`/developers/palm-hills/2`).
2. **Project pages showed a single image.** `images` was empty for all 44 developer projects and all 5 zone
   projects, so the strip fell back to the cover only. Every project now has a 6-photo gallery: its own cover plus
   five photos (living, kitchen, bedroom, bathroom, exterior). Coastal projects (North Coast, Ras El Hekma,
   Sokhna) get the sea-view set. The thumbnails are clickable, same as on the unit pages.

Also in this version:

- The "At a glance" numbers are no longer identical on every project. Plot size comes from the acreage already in
  the data, and lakes/playgrounds/schools are derived from the unit count. Still illustrative, like the rest of the
  numbers in the demo.
- Zone project pages now show the same units/gyms as their card on `/zones/projects`.
- `src/data/gallerySets.js` is new: it exposes the five-photo sets from `src/assets/properties/gallery/u01…u22`.
  To give a project different photos, fill its `images` array in the data file and it is used as is.
- `.gitignore` now ignores `.env` (and `.env.*`), so the API URL in it never gets pushed.


## 1. Property galleries — 5 photos for every unit

Every unit detail page now has a real gallery instead of the empty strip:

- `src/assets/properties/gallery/u01 … u22`, five photos per unit:
  `01-living`, `02-kitchen`, `03-bedroom`, `04-bathroom`, `05-exterior`.
  The seaside units (3 Hacienda Bay, 7 Marassi, 22 IL Monte Galala) use a sea view as the 5th photo.
- `src/data/unitExtras.js` fills the existing `images: []` field for all 22 units, so the strip that was
  already in `UnitDetails.jsx` now has something to show. Change or replace a photo by swapping the file
  with the same name; delete a unit's folder and its strip disappears.
- The strip is now clickable: tapping a thumbnail swaps it into the big image (with a red ring on the
  active one). On phones the last thumbnail spans the full width instead of leaving a gap.

All 110 gallery photos are free Pexels stock (see `IMAGE-CREDITS.md`).

## 2. Real developer data

The three placeholder developers ("PALLM HILLS", "Hayah City", "Third Developer") are gone. In their
place, nine real Egyptian developers with real project names, in `src/data/developersData.js`:

| Developer | Projects |
| --- | --- |
| Palm Hills Developments | Palm Hills New Cairo, Badya, 97 Hills, Village Gate, Hacienda Ras El Hekma |
| Emaar Misr | Mivida, Uptown Cairo, Marassi, Cairo Gate, Belle Vie |
| Mountain View | iCity New Cairo, iCity October, Chillout Park, Aliva, Kingsway |
| SODIC | Villette, Allegria, Westown, Forty West, Eastown |
| Hyde Park Developments | Hyde Park New Cairo, Hyde Park Central, One Hyde Park, Tawny, Hyde Park North Coast |
| Talaat Moustafa Group | Madinaty, Al Rehab City, Celia, San Stefano, Eden Al Rehab |
| Ora Developers | ZED East, ZED West, Solana New Zayed, Solana East, Silversands |
| Madinet Masr | Taj City, Sarai, Nasayem, Serrano |
| Tatweer Misr | IL Monte Galala, Fouka Bay, Bloomfields, Rivers, D-Bay |

- Each project has its own cover photo (44 photos), its own location and a short description, so the
  developer pages no longer show the same placeholder text on every card.
- `FutureLandmarks.jsx` (home page) now reads the same `developers` data instead of a hardcoded list that
  repeated the same three cards nine times. The cards link to `/developers/<slug>` and are all different.
- The Developers page used to build 9 cards by repeating 3 developers three times; it now shows the nine
  once each. The developer page banner also uses that developer's own photo instead of one shared image.
- The `getLandmarks()` call on the home page (which fetched unrelated products from dummyjson and was
  never used) is removed, so the home page no longer makes a pointless network request.

**Note:** the developer and project names are real, but the unit counts, gym counts and land areas are
illustrative numbers for the demo, not published figures.

## 3. Contact details

- `UnitDetails.jsx`: `WHATSAPP = "201288169390"` and `PHONE = "+201288169390"` — the WhatsApp button now
  opens a real chat with the property reference pre-filled.
- The footer had a US placeholder phone (`+1 (7635) 547-12-97`) and `support@lift.agency`. It now shows
  the same number as the units page and the `Grand.Atlas.Support@gmail.com` address already used on the
  Contact page. The copyright line said "Lift Media"; it now says Grand Atlas.

## 4. Heavy hero images converted

The hero images were 1.7–2.1 MB SVG files that were really a bitmap wrapped in an SVG. They are now WebP:

| File | Before | After |
| --- | --- | --- |
| `heroUnits` | 1.7 MB | 50 KB |
| `heroDevelopers` | 2.1 MB | 88 KB |
| `heroZones` | 2.1 MB | 76 KB |
| `heroContact` | 366 KB | 18 KB |
| Hand-Selected Masterpieces (3 cards) | 3.5 MB | 191 KB |
| `herohome`, `home2`, `Strategic`, zones images | 3.3 MB | 333 KB |

About 12.8 MB of assets became 0.75 MB, with the same pixels (the dark overlay the SVGs painted on the
heroes is baked into the WebP). The old files and the now-unused `future/` and `logoCards/` folders are
deleted, and every import is updated.

## 5. Still open

- The Contact form does not send anywhere (it just clears the fields).
- The "Register" button and the newsletter field in the footer are visual only.
- Project statistics (units, gyms, areas) are illustrative, as noted above.

## How to run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

The zip contains no `node_modules` and no `dist` — run `npm install` first.
