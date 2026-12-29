# Portfolio reference (full spec)

Single-page portfolio. **Front end only** — hardcoded `content/`, dummy data until you replace it. **No backend, no Lab, no API keys.**

## Positioning

- **Strategy consulting, program management, and AI adoption** (primary voice in metadata and copy).
- **UI/UX** only on a project when you have real design work to show.

## What “Lab” was (removed)

An earlier draft had a **`#lab`** section with interactive “AI demo” widgets (use case prioritizer, utilization copilot). You **do not need this** for a portfolio. It is **removed** from scope.

## Sections (your list)

| ID | Section | Purpose |
|----|---------|---------|
| `hero` | Hero | Name, role line, short hook, primary CTAs (e.g. contact, resume) |
| `about` | About me | Bio, optional portrait, manifesto or summary |
| `experience` | Experience | Roles: dates, title, org (anonymised labels OK), bullets |
| `projects` | Projects | Case studies (CAR + optional synthetic visual) |
| `education` | Education | Degrees, schools, dates |
| `skills` | Skills | Grouped competencies (PM, consulting, AI adoption, tools) |
| `certification` | Certification | Credentials, issuer, year |
| `contact` | Contact me | Email, LinkedIn, resume download; form optional later |
| `footer` | Footer | Copyright, year, repeat links, minimal legal line |

**Default scroll order** (change anytime in one file):

```ts
// content/sections.ts
export const sectionOrder = [
  'hero',
  'about',
  'experience',
  'projects',
  'education',
  'skills',
  'certification',
  'contact',
  'footer',
] as const;
```

## Rearrangeable sections (required architecture)

1. **`content/sections.ts`** — ordered array of section IDs + optional `nav` flag per section (whether it appears in sticky nav).
2. **`lib/sections/registry.tsx`** — map each ID to a React section component.
3. **`app/page.tsx`** — `sectionOrder.map(id => <Section key={id} id={id} />)` only; **no hardcoded section sequence in JSX**.
4. **`SiteNav`** — build link list from the same config (filter `showInNav: true`). Labels from `content/navigation.ts` or inline in `sections.ts`.

To reorder the page later: edit **`sectionOrder`** only.

```mermaid
flowchart LR
  config[content/sections.ts]
  registry[lib/sections/registry]
  page[app/page.tsx]
  nav[SiteNav]
  config --> page
  config --> nav
  registry --> page
```

## Locked product decisions

| Topic | Decision |
|-------|----------|
| Routes | One page `/` only |
| Backend | None for v1 |
| Theme | **Light + dark** with **user toggle**; respects system preference on first visit; choice persisted (localStorage). Semantic tokens via CSS variables — no hardcoded colours in section components. |
| Hero motion | **No fade-in** on hero (immediate paint) |
| Other sections | Optional Lenis + Framer enter animations; respect `prefers-reduced-motion` |
| Confidentiality | No client names, internal screenshots, or real operational data in copy or visuals |

## Projects content model

Keep **CAR** for consulting-friendly case studies (dummy data OK):

```ts
type Project = {
  index: string;
  title: string;
  disciplines: string[];
  context: string;
  role: string;
  actions: string[];
  result: string;
  visual?: { src: string; alt: string; caption?: string };
  link?: string;
};
```

## Content files

```
content/
  sections.ts       # sectionOrder + nav visibility
  navigation.ts     # label per section id (optional)
  site.ts           # metadata, name, year, role line
  hero.ts
  about.ts
  experience.ts
  education.ts
  skills.ts
  certification.ts
  contact.ts
  footer.ts
  projects/index.ts, 01.ts, 02.ts, ...
  types.ts
public/
  about/, projects/, resume/
```

## Visual system

- **Font:** Inter via `next/font`
- Editorial spacing inspired loosely by Behance deck (not a replica)
- Each section: `section` with stable `id` matching config (`#about`, `#projects`, …)

### Light / dark theme

**Library:** `next-themes` with Tailwind `darkMode: 'class'` on `<html>`.

**Toggle placement:** `ThemeToggle` in **sticky nav** (desktop, beside nav links) and **mobile menu** (same control, not buried). Icon + accessible name (e.g. “Switch to dark mode” / “Switch to light mode”).

**Default behaviour:**

| Setting | Value |
|---------|--------|
| `defaultTheme` | `system` (follow OS until user toggles) |
| `enableSystem` | `true` |
| Storage key | `theme` via `next-themes` |
| Flash of wrong theme | `suppressHydrationWarning` on `<html>`; optional inline script block only if needed for FOUC |

**Design tokens** (define in `app/globals.css`, use in Tailwind `@theme` or utility classes):

| Token | Light | Dark |
|-------|--------|------|
| `--background` | Off-white (~`#F8FAFC`) | Deep slate (~`#0B1220`) |
| `--foreground` | Navy (~`#0F172A`) | Near-white (~`#F1F5F9`) |
| `--muted` | Gray (~`#5C6470`) | Muted gray (~`#94A3B8`) |
| `--accent` | Teal (~`#0D9488`) | Same teal, slightly brighter if contrast fails (~`#14B8A6`) |
| `--card` / `--border` | White / light border | Elevated surface / subtle border |

All sections and UI use **token utilities** (`bg-background`, `text-foreground`, `text-accent`, etc.) so both modes work without duplicating components.

**Hero:** no fade-in on load in either theme.

**Images / project mocks:** unchanged assets; optional subtle border in dark mode for separation.

### Theme implementation files

```
components/theme/ThemeProvider.tsx   # wraps children in layout.tsx
components/theme/ThemeToggle.tsx       # button, keyboard focusable
app/globals.css                        # :root and .dark variable blocks
```

## Testing & deployment

- **Vitest:** section config (order unique, registry keys match), optional project shape tests
- **Playwright (one):** load `/`, open mobile nav, jump to `#projects`, assert dummy project title visible; optional: click theme toggle and assert `html` has `class="dark"` or `light`
- **Deploy:** Vercel, **zero env vars** for v1; document in `docs/deploy.md`

## Production bar

- One `h1` in hero; `h2` per section title
- Landmarks: `header`, `main`, `footer`, `nav`
- Keyboard-friendly mobile menu; visible focus

## Implementation order

1. Scaffold Next.js + Tailwind + **light/dark tokens** + `next-themes`
2. `ThemeProvider` + `ThemeToggle` in nav
3. `sections.ts` + registry + dummy content for every section
4. `page.tsx` driven by `sectionOrder`
5. Nav derived from config
6. Motion (hero excluded)
7. Tests + deploy doc

## User content (replace later)

- [ ] Hero, about, experience, education, skills, certifications
- [ ] Projects (CAR + anonymised visuals)
- [ ] Contact links + resume PDF
- [ ] Footer line

## Repo todos

| Id | Task |
|----|------|
| scaffold-next | Next.js, Tailwind, light/dark tokens, next-themes |
| section-system | sections.ts + registry + page loop |
| build-sections | All 9 section components + dummy data |
| motion-responsive | Lenis; no hero fade |
| tests-deploy | Vitest + Playwright + deploy.md |
| production-pass | a11y, SEO, performance |