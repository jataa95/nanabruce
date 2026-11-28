# Nana Bruce — artist website

Static multi-page site for **Nana Bruce**, figurative and portrait painter based in Accra, Ghana. No build step.

## Pages
| File | Page |
|---|---|
| `index.html` | Home: full-screen slideshow, intro, three featured works, exhibition feature, quotes, about teaser, call to action |
| `works.html` | Full archive with filters (All / Studio 2026 / Shadow works) and grid or list view |
| `work.html?w=<slug>` | Single painting: details, artist's note, enquire, share, previous/next, related works |
| `exhibition.html` | *Meet Your Shadows*, Gallery 1957, Accra: installation views and works in the show |
| `about.html` | Biography, practice, timeline, quotes |
| `contact.html` | Enquiry form (sends via Instagram DM, or email if one is set) |
| `404.html` | Not-found page |

## Editing content
- **Paintings:** edit the `WORKS` array in `data.js`, and put the image in `assets/works/<slug>.jpg`.
- **Homepage featured works (3):** `FEATURED` in `data.js`.
- **Homepage slideshow:** `HERO` in `data.js`.
- **Email enquiries:** set `EMAIL` near the top of `main.js` and the contact form switches from Instagram to email.

Shared styles are in `styles.css` and shared behaviour in `main.js`.

## Run locally
```bash
python3 -m http.server 8000
```

## Deploy
Import the repo on Vercel (framework preset: *Other*) or enable GitHub Pages on `main`. `404.html` is picked up automatically by both.
