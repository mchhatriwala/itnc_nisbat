# ITNC Talabat–Talebaat frontend

A lightweight React + Vite UI for the internal ITNC member workflow. The current interface uses fictional local demo data; authentication, ITS lookup, persistence, and permissions must be connected to the backend before production use.

## Run locally

```sh
npm install
npm run dev
```

## Cloudflare Pages

Set the project root to `frontend`, build command to `npm run build`, and output directory to `dist`. No server-side runtime is required for this UI build.

## Demo data and schema notes

The demo profile uses fictional names, contact values, locations, Jamaat labels/IDs, dates, and candidate text. It mirrors columns in the root `ajdb.sql` `mumin` and `candidate` tables. Gender remains explicitly unmapped because the schema stores it as `BIT` and does not define a display mapping. `marital_status`, `branch`, and matchmaking status are free-text inputs in this UI; no backend enum values are assumed. Registration review labels, counselor assignment, questionnaires, and report counts are local UI demo state; the schema does not define all of those workflow fields. Matchmaking entries use the schema’s candidate pair, member ITS IDs, status text, and creation timestamp shape.

Candidate photo slots follow the requested filenames: `{ITSId}.png` for the ITS-fetched photo, `{ITSId}_main.png` for an optional uploaded main image, and `{ITSId}_full.png` for an optional uploaded full image. The UI does not fetch images. Selected uploads use temporary browser object URLs for previews only; persistent uploads, filename handling, and ITS photo retrieval need backend integration. Candidate images are shown only on candidate registration, candidate lists, and candidate profiles, never on member screens.

## Source layout

- `src/App.jsx` coordinates demo state, permissions, and page navigation.
- `src/data/demoData.js` holds role navigation and fictional sample records.
- `src/components/` contains shared badges, candidate tables, schema fields, and photo previews.
- `src/pages/` contains login, dashboard, registration, candidate detail/list, approvals, member management, and reports.
- `src/main.jsx` bootstraps React and loads the shared stylesheet.
