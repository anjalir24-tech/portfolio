import { HeroSection } from "@/components/sections/HeroSection";
import { TickerSection } from "@/components/sections/TickerSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { CertificationSection } from "@/components/sections/CertificationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";
import type { SectionId } from "@/content/sections";

export const registry = {
  hero: HeroSection,
  ticker: TickerSection,
  about: AboutSection,
  experience: ExperienceSection,
  projects: ProjectsSection,
  education: EducationSection,
  skills: SkillsSection,
  certification: CertificationSection,
  contact: ContactSection,
  footer: FooterSection,
} satisfies Record<SectionId, React.ComponentType>;
