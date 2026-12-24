# Hanokin single-page website

Responsive static website built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page structure and copy
- `styles.css` — visual styling and responsive breakpoints
- `script.js` — WhatsApp links and mobile navigation

## Before publishing
1. Open `script.js`.
2. Hanokin’s WhatsApp number is configured as `2349018422297` in `script.js`. The site includes a custom SVG favicon in `favicon.svg`. The supplied official Hanokin logo is included as `hanokin-logo.png` and used in the header and footer. `favicon.svg` uses the matching gold crown mark.
3. Replace the sample Unsplash photography in `styles.css` with licensed Hanokin photography when available.
4. Review the copy and add verified social links, email and legal details if required.

## Preview
Open `index.html` in a browser, or use VS Code Live Server.

## Deploy to Vercel
Push these files to GitHub and import the repository into Vercel. Select **Other** as framework preset. Leave build command, install command and output directory blank (root). No build step is required.

Footer logo uses the white wordmark variant for contrast. The footer Back to top link scrolls to the page top with reduced-motion support.
