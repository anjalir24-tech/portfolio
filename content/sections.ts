// Move IDs here to change both the document and navigation order.
export const sectionOrder = [
  "hero",
  "ticker",
  "about",
  "experience",
  "projects",
  "education",
  "skills",
  "certification",
  "contact",
  "footer",
] as const;

export type SectionId = (typeof sectionOrder)[number];

export const sections = {
  hero: { label: "Home", showInNav: false },
  ticker: { label: "Focus areas", showInNav: false },
  about: { label: "About", title: "About me", showInNav: true },
  experience: { label: "Experience", showInNav: true },
  projects: { label: "Projects", title: "Selected projects", showInNav: true },
  education: { label: "Education", showInNav: true },
  skills: { label: "Skills", showInNav: true },
  certification: { label: "Certifications", showInNav: true },
  contact: { label: "Contact me", showInNav: true },
  footer: { label: "Footer", showInNav: false },
} satisfies Record<SectionId, { label: string; title?: string; showInNav: boolean }>;

export const navigation = sectionOrder.filter((id) => sections[id].showInNav);
export const numbered = sectionOrder.filter((id) => id !== "hero" && id !== "ticker" && id !== "footer");
