# Wild Water Creek — React Website

A mobile-first React + Vite website for two properties:
- Wild Water Creek Bhikiyasain
- Wild Water Creek Pancheshwar

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Before client launch
1. Add the property's WhatsApp number in `src/main.jsx` at `WA_NUMBER`, using international format with digits only (for example `919876543210`). Until set, WhatsApp opens a chat-start flow without a preselected business recipient.
2. Confirm all property-specific claims, amenities, rates, availability, exact directions and experience inclusions with the client.
3. Replace the two remaining remote placeholder images for trekking and birding if the client provides approved photographs.
4. Replace the sample contact email in the footer and add official social links.
5. Review sample blog content and publication dates before publishing.

## Photo organization
- `public/images/bhikiyasain-*` — Bhikiyasain property images
- `public/images/pancheshwar-*` — Pancheshwar property images
- `public/images/golden-mahseer-*` — Golden Mahseer fishing photos
- `public/images/goonch-expedition-*` — Goonch expedition photos
- `public/images/home-*` — supplied homepage hero and river feature images

## Routes
- `/` — Home
- `/bhikiyasain` — Bhikiyasain property
- `/pancheshwar` — Pancheshwar property
- `/experiences` — Fishing, expeditions, trekking and birding
- `/journal` — Blog listing
- `/journal/:slug` — Blog article

Bookings are enquiry-based through WhatsApp. This project does not include live availability, payment processing or a booking management dashboard.

## Git ignore
The root `.gitignore` excludes dependencies (`node_modules/`), build output, local environment files, logs, caches and editor/OS files.

If `node_modules` was already committed before adding `.gitignore`, remove it from Git tracking once (this does not delete your local dependencies):
```bash
git rm -r --cached --ignore-unmatch node_modules
git add .
git commit -m "Add gitignore and exclude node_modules"
git push
```


## Brand assets and colours
- Main brand logo: `public/images/wild-water-creek-logo.png`
- The logo is used in the site header, footer and as the browser favicon.
- The interface colour palette has been updated to match the supplied logo: teal, turquoise/cyan, pale aqua and white.

## Google reviews
The site does not contain fabricated reviews. To display genuine Google reviews, obtain the property's Google Business Profile / Google Maps place link and Place ID. Then either:
1. Use a Google reviews widget provider (for example, Elfsight or Trustindex) and paste its embed snippet into a dedicated reviews section; this is the quickest no-backend option, usually with provider branding or a paid plan.
2. Use the Google Places API (Place Details) with a restricted API key and Place ID to retrieve review data. This requires Google Cloud billing/API configuration and careful handling of API-key restrictions and Google's display/attribution rules.

For a simple link, add a “Read all Google reviews” button pointing to the property's Google Maps review page. To show live review cards on this site, provide the exact Google Business Profile / Maps URL for each property and choose whether to use a widget provider or a custom API integration.

## Google reviews

The site now includes separate Google review links for the two properties:
- Bhikiyasain: https://maps.app.goo.gl/1TqPAYr9scKQxD6K6
- Pancheshwar: https://maps.app.goo.gl/LtXdtLu2QQN15xfR6

These open the corresponding Google Maps listing so visitors can read the current reviews there. The site does not display copied review text, star ratings, or review counts because those values have not been fetched from Google's Places API. To show live review snippets and ratings inside the site, configure Google Maps Platform Places API (New), billing, and a restricted API key, then fetch Place Details with the `rating`, `userRatingCount`, and `reviews` fields through a secure backend/serverless function. Do not expose an unrestricted server API key in frontend source. Google currently returns up to five reviews from Place Details (New); review fields are billed at the Enterprise + Atmosphere tier. See https://developers.google.com/maps/documentation/places/web-service/place-details.


## Google reviews carousel (sample content)

The homepage now includes a horizontally scrollable guest-review carousel near the footer. The reusable component is at `src/components/GoogleReviews.jsx`.

To manually refresh the carousel:
1. Open `src/components/GoogleReviews.jsx`.
2. Edit the `guestReviews` array.
3. Add or update a review object with `name`, `property`, `meta`, `date`, `rating`, `text`, and the relevant Google listing `link`.
4. Keep review text faithful to the original Google review and obtain permission before republishing where required.
5. Run `npm run build` and deploy the updated site.

The included entries are demonstration content transcribed or summarized from the review text/screenshots supplied for this draft. Some screenshot excerpts were visibly truncated; verify those against the original Google listing before publishing. The carousel links to the two Google listings:
- Bhikiyasain: https://maps.app.goo.gl/1TqPAYr9scKQxD6K6
- Pancheshwar: https://maps.app.goo.gl/LtXdtLu2QQN15xfR6

This is a manually maintained display, not an automatic Google reviews feed.
