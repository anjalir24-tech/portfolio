---
name: strategy-consulting-portfolio
description: >-
  Builds a single-page Next.js portfolio for strategy consulting, program
  management, and AI adoption. Sections are config-driven and reorderable via
  content/sections.ts. Use when implementing this repo, section components,
  dummy content, light/dark theme toggle, animations, tests, or deploy.
  No Lab section, no backend v1.
---

# Strategy consulting portfolio (single page)

## Read first

- [reference.md](reference.md)
- [Plan.md](Plan.md)

## Positioning

**Strategy consulting, program management, and AI adoption.** UI/UX on a project only when backed by real design work.

## Confidentiality

No client names, internal screenshots, or real operational data. Project visuals: anonymised mocks with fictitious data.

## Non-negotiables

| Area | Rule |
|------|------|
| IA | One route `/`. **No Lab.** Sections: hero, about, experience, projects, education, skills, certification, contact, footer. |
| Order | **`content/sections.ts`** defines scroll order; **`app/page.tsx`** maps over it — do not hardcode section sequence. |
| Stack | Next.js App Router, TypeScript, Tailwind, Lenis + Framer Motion (not on hero). **No backend / no env secrets** v1. |
| Content | All copy in `content/*.ts`. Components are presentational. |
| Theme | **Light + dark** via CSS variables; **`next-themes`** + **`ThemeToggle`** in desktop nav and mobile menu. Default `system`; persist user choice. |
| Nav | Built from section config (`showInNav`). Desktop sticky; mobile sheet. **Include theme toggle.** |
| Motion | Hero: no enter animation. Other sections: subtle reveal. `prefers-reduced-motion` honored. |
| Contact | Email, LinkedIn, resume download in contact section. Footer separate. |

## Default section order

```ts
['hero', 'about', 'experience', 'projects', 'education', 'skills', 'certification', 'contact', 'footer']
```

User reorders by editing `sectionOrder` only.

## Projects

CAR format in `content/projects/*.ts`: context, role, actions, result; optional synthetic visual.

## Component map

```
content/sections.ts, navigation.ts, types.ts, …
lib/sections/registry.tsx
app/page.tsx                    # loops sectionOrder
components/theme/{ThemeProvider,ThemeToggle}.tsx
components/nav/SiteNav.tsx
components/sections/HeroSection.tsx
components/sections/AboutSection.tsx
components/sections/ExperienceSection.tsx
components/sections/ProjectsSection.tsx
components/sections/EducationSection.tsx
components/sections/SkillsSection.tsx
components/sections/CertificationSection.tsx
components/sections/ContactSection.tsx
components/sections/FooterSection.tsx
components/ui/…
lib/motion.ts, useActiveSection.ts
```

## Implementation workflow

```
- [ ] Scaffold Next.js + Tailwind + light/dark tokens + next-themes + Inter
- [ ] ThemeProvider + ThemeToggle in nav
- [ ] sections.ts + registry + dummy content (all sections)
- [ ] page.tsx + nav from config
- [ ] Projects CAR + placeholders
- [ ] Lenis + motion (exclude hero)
- [ ] Vitest (section config) + one Playwright
- [ ] docs/deploy.md, a11y pass
```

See [reference.md](reference.md) for full detail.