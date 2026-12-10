# IronHaus — Trucks, Construction & Transport Vehicles Landing Page

Open `index.html` in a browser. No build step needed.

## Folder structure
```
index.html
css/styles.css
js/products.js        >>> the inventory data (edit this to change your vehicles) <<<
js/inventory.js       filterable / searchable / sortable product grid
js/similar-slider.js  "Fresh arrivals" slider (built from products marked featured: true)
js/finance.js         financing calculator
js/counters.js        animated trust-bar numbers
js/gallery.js         gallery, thumbnails, arrows, swipe, optional autoplay
js/contact-form.js    validation + mailto handler + vehicle pre-fill
js/language.js        EN/DE switch (all texts; remembers the choice)
js/main-nav.js        mobile menu auto-close
js/scroll-top.js      scroll-to-top button
js/image-fallback.js  placeholder if a remote image fails to load
```

## Included
- Bootstrap 5 responsive layout (CDN), namespaced `cs-` sections
- Hero with featured vehicle, price card and one-click financing
- Animated trust bar and 3 category tiles (Trucks / Construction / Transport) that filter the inventory
- Inventory: 12 products, category chips, live search, sorting (price, year), enquire + finance buttons per card
- "Fresh arrivals" horizontal slider with clickable cards
- Image gallery with thumbnails, arrows, swipe and optional autoplay
- Specs / features cards, video section
- Financing calculator (price, down payment, term, interest rate)
- Services and FAQ accordion
- Google Maps dealership embed, social section with Instagram preview tiles
- Validated contact form that is pre-filled when a visitor clicks "Enquire" on a vehicle
- Scroll-to-top button, full EN/DE language switch

## Things to customise
- **Vehicles**: edit the `products` array in `js/products.js` (name, category, year, usage, price, spec chips, photo, `featured`). Prices and technical data are demo values.
- **Hero / featured vehicle**: edit the hero, stat cards and feature cards in `index.html`.
- **Email recipient**: change `dealershipEmail` in `js/contact-form.js` or replace the handler with your CRM/form endpoint.
- **Gallery**: edit the `images` array in `js/gallery.js`; set `AUTOPLAY = true` to enable autoplay.
- **Video**: replace the YouTube ID in the iframe `src` in `index.html` (currently a placeholder).
- **Address / map**: update the address block and both Google Maps URLs in `index.html`.
- **Colours**: change the variables at the top of `css/styles.css`.
- **Texts / translations**: edit the `translations` object in `js/language.js`.
- **Financing**: the calculator is a standard annuity formula and purely illustrative.

## Images
Photos are remote Unsplash URLs (Unsplash License) for demo purposes, and several vehicles share a photo. Replace them with your own photos of the actual vehicles for production.

## Instagram
The preview tiles are static links. A live feed requires an approved Instagram API/widget integration.
