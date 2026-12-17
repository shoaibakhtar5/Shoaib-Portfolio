# Shoaib Akhtar — Portfolio (self-hosted)

A plain HTML, CSS and JavaScript rebuild of the Framer site. It uses no frameworks and needs no build step, so any static host can serve it.

## 1. Get the images (one time)

Your photos and project screenshots are still stored on Framer's servers. To copy them into `assets/img/`:

- **Windows:** right-click `download-images.ps1` and choose **Run with PowerShell**.
- **Mac/Linux:** run `sh download-images.sh`.

Do this before you delete the Framer project. Once the images are copied, the site no longer depends on Framer.

## 2. Preview locally

Open `index.html` directly in your browser, or run `npx serve .` in this folder.

## 3. Deploy

Drag this folder onto **Netlify Drop** (app.netlify.com/drop), or push it to GitHub and import the repo into **Vercel** or **GitHub Pages**. Then point your own domain at it.

## Structure

```
index.html                     Home (hero, flip card, about, services, projects, contact)
work/index.html                All projects
work/<project>/index.html      Project pages (4)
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
