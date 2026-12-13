# Original assets and catalog status

Checked against the read-only public source at `https://desichickenpoint.netlify.app/` and its public `index.css` / `index.js`. Original referenced images have been downloaded into `public/images/` and the app uses those local copies. Product data is maintained only in `src/data/menu.ts`.

## Recovered image assets

- `forest-background.jpg` — forest background URL referenced by the live stylesheet (Unsplash).
- `hero-chicken.jpg` — grilled chicken URL referenced by the live page (Unsplash).
- `location-map.jpg` — location map image URL referenced by the live page (Unsplash).
- `chichen.jpg`, `img2.png`, `img3.png`, `img4.png` — original chicken product images from the live site's `img/` directory. The source filename `chichen.jpg` is intentionally retained.
- `egg1.png`, `egg2.png` — original egg item images.
- `roti1.png`, `roti2.png`, `combo.png`, `egg combo.png` — original roti and combo images.

The live site renders its logo as text using the `Desi Chicken Point` wordmark; no separate logo image was referenced or found.

## Catalog verification

The 16 product names, prices, categories, and image mappings in `src/data/menu.ts` were transcribed from the live site's public menu script. Its category labels are Chef Special, Organic Chicken, EGG Items, and Roti & Combo.

The live product records do not include descriptions. Product descriptions are left blank in the new catalog and are not shown on product cards. No product details have been inferred.

## Not carried forward from legacy source

The old client script also contains outdated contact and delivery settings. The current project continues to use the business phone number and free-delivery policy supplied for this rebuild.

## Content and identity notes

- The About Us copy in the app is transcribed from the live page.
- The app prepares a feedback message for WhatsApp. There is no feedback backend or local review store; feedback reaches the business only if the customer chooses Send in WhatsApp.
- No separate logo artwork exists in the live page source. The textual brand treatment is used instead.
