# Nana Bruce — artist portfolio

Static portfolio site for **Nana Bruce**, figurative and portrait painter based in Accra, Ghana.

- `index.html` — page structure (hero, works, exhibition, about, quotes, contact)
- `styles.css` — design tokens and layout
- `script.js` — works data, filters, lightbox, exhibition rail, quote rotator
- `assets/works/` — paintings
- `assets/exhibition/` — installation views from *Meet Your Shadows*, Gallery 1957, Accra

## Editing works
Add or change entries in the `WORKS` array at the top of `script.js` (`file`, `title`, `size`, `year`, `group`, `note`, `alt`) and drop the image in `assets/works/`.

## Run locally
```bash
python3 -m http.server 8000
```

## Deploy
No build step. Import the repo on Vercel (framework preset: *Other*) or enable GitHub Pages on the `main` branch.
