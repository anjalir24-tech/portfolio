# Portfolio plan (index)

**v1:** single scrollable page, **front end only**, dummy data in `content/`, **no Lab**, **no API**.

Specs: [SKILL.md](SKILL.md) · [reference.md](reference.md)

## Sections (reorder in `content/sections.ts`)

1. Hero  
2. About me  
3. Experience  
4. Projects  
5. Education  
6. Skills  
7. Certification  
8. Contact me  
9. Footer  

Nav links are generated from the same config (hero/footer usually omitted from nav).

## Architecture highlight

```text
sectionOrder  →  page.tsx maps registry[id]  →  rendered sections
              →  SiteNav (filtered labels)
```

Change section order later **without** editing component wiring.

## Theme

- **Light and dark** modes with a **toggle** in the nav (desktop + mobile).
- Follows OS theme on first visit; saves your choice in the browser.
- Navy + teal in light mode; matching tokens in dark (see `reference.md`).

## Hard rules

- Anonymised / dummy content until you replace files under `content/` and `public/`.
- Strategy consulting, program management, and AI adoption positioning.

## Deploy

Next.js on Vercel, no environment variables for launch.