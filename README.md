# RENDR — Build. Launch. Grow.

Marketing website for **RENDR**, an Accra-based digital agency.
*Rapid Execution, New Digital Reach.*

Web Design & Development · Short-Form Video Editing · Podcast Clipping

## Pages
- `index.html` — Home (hero, services, why, portfolio, process, CTA)
- `services.html` — Service deep-dives
- `work.html` — Portfolio (featured: Kojo Café) + filterable grid
- `about.html` — Story, founders, values
- `contact.html` — Contact form + channels

## Stack
Plain HTML / CSS / vanilla JS with [GSAP + ScrollTrigger](https://gsap.com) (CDN).
No build step — every file ships as-is.

```
rendr/
├── index.html  services.html  work.html  about.html  contact.html
├── css/rendr.css        # full design system + responsive
├── js/rendr.js          # loader, custom cursor, particle network, scroll reveals
└── assets/              # SVG logo mark, OG image, Kojo Café preview
```

## Preview locally
Any static server works. For example:

```bash
npx serve .
# or
python -m http.server 8000
```
Then open the printed URL. Or just double-click `index.html`.

## Deploy
Static site — host anywhere.

**Netlify (drag & drop):** drag this folder onto <https://app.netlify.com/drop>.

**Netlify / Vercel (from Git):** connect the repo. No build command needed —
publish/output directory is the project root (`/`).

## Key links
- Featured project: <https://kojocafe.netlify.app/>
- Instagram: [@rendrgh](https://www.instagram.com/rendrgh)
- Email: rendrstudiogh@gmail.com

---
© RENDR. All rights reserved.
