# Personal portfolio

A static, single-page Next.js portfolio. All profile details, credentials, case studies and figures are **fictional samples**. No API, account, environment variables or database required.

Use Node.js 22.13+ and npm:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The theme follows your OS until you change it in the header.

## Personalize

- Reorder `sectionOrder` in [content/sections.ts](content/sections.ts). The page, section numbers, and navigation update together. `showInNav` only affects the menu. Edit the sliding strip in [content/ticker.ts](content/ticker.ts).
- Edit [content/site.ts](content/site.ts) for your name, year and introduction. Other sections have matching files under `content/`. The hero monogram uses your initials; replace `app/icon.svg` for a different favicon.
- To replace the About illustration, put a portrait in `public/about/` and set `portrait: "/about/anjali.webp"` in [content/about.ts](content/about.ts) using your filename. Adjust `portraitPosition` to frame the face. Leave `portrait` empty to keep the illustrated print.
- Edit the individual case studies in `content/projects/` and their order in `index.ts`. Each visual uses an illustrative numeric series (at least two values). Keep names, private screenshots, and operational data out of the sample material.
- Set email, LinkedIn, city, IANA time zone and PDF path in [content/contact.ts](content/contact.ts). The form opens a prefilled `mailto:` draft in the visitor’s email app; visitors review and send it there. Nothing is stored or sent by the website.
- Put the real PDF under `public/resume/` and remove the sample PDF. `scripts/sample-resume.mjs` generates the sample only; it is not part of the build.
- Switch `site.draft` to `false` only after replacing the examples. This removes the sample footer notice and the search engine `noindex` directive.

See [deployment and verification](docs/deploy.md) for checks and hosting.
