# Shoaib Akhtar — Portfolio (self-hosted)

A plain HTML, CSS and JavaScript rebuild of the Framer site. It uses no frameworks and needs no build step, so any static host can serve it.

## Live site

The site deploys automatically to **GitHub Pages** on every push to `main`. The workflow is `.github/workflows/deploy.yml`.

URL: https://shoaibakhtar5.github.io/Shoaib-Portfolio/

## Preview locally

Run `npx serve .` in this folder and open the address it prints. Links use clean URLs (`/work/cvhub-ai/`), so opening the HTML files directly from disk won't navigate between pages.

## Images

All images are in `assets/img/`, copied from the original Framer site. The `download-images` scripts are only needed if you ever have to fetch them again.

## Structure

```
index.html                     Home (hero, flip card, about, services, projects, marketing, contact)
work/index.html                All projects
work/<project>/index.html      Project pages (4)
marketing/index.html           All digital marketing campaigns
marketing/<campaign>/index.html  Campaign pages with results + Ads Manager proof
assets/css/style.css           All styles; colours and fonts are at the top in :root
assets/js/main.js              Animations, menu, contact form
assets/img/                    Images (filled by the download script)
```

## Editing

- **Text:** edit the HTML files directly.
- **Colours and fonts:** change the variables at the top of `style.css`.
- **Contact form:** with no setup, Submit opens the visitor's email app with the message filled in. To receive messages without that, create a free form at formspree.io and paste its URL into `data-endpoint=""` on the `<form id="contact-form">` tag in `index.html`.

## Animations included

- The navbar pill opens into a menu with staggered links.
- The hero title letters rise in one by one, and the stickers float.
- The 3D photo card flips while you scroll from the hero to "Hey!". It starts in black and white at half size and ends in colour at full size.
- The "From concept to launch…" sentence lights up word by word as you scroll.
- Sections fade up as they come into view, and headings rise word by word.
- Buttons and footer chips have a letter-roll hover effect.
- On project cards, hovering zooms the image and crossfades to a second screenshot.
- Everything respects the "reduce motion" setting.
