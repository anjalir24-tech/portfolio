import { ArrowDown, ArrowDownRight, Download } from "lucide-react";
import { hero } from "@/content/hero";
import { site } from "@/content/site";
import { contact } from "@/content/contact";
import { numbered, sectionOrder } from "@/content/sections";
import { TransformationMap } from "./TransformationMap";
import { MotionToggle } from "@/components/ui/MotionToggle";

export function HeroSection() {
  const after = sectionOrder.indexOf("hero");
  const next = numbered.find((id) => sectionOrder.indexOf(id) > after);
  const [first, ...rest] = site.name.split(" ");
  return (
    <div className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow flex items-center gap-3">
            <span className="rule" /> {hero.label} <span aria-hidden="true">/</span> {site.year}
          </p>
          <h1 aria-label={site.name}>
            {first}{" "}
            <em className="signed">{rest.join(" ")}.
              <svg viewBox="0 0 310 28" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M4 19Q138 -6 303 9Q180 6 77 24" />
              </svg>
            </em>
          </h1>
          <p className="intro">{site.description}</p>
          <div className="hero-actions flex flex-wrap gap-3">
            <a className="button primary" href="#projects">{hero.primary}<ArrowDownRight size={19} /></a>
            <a className="button secondary" href={contact.resume} download>{hero.download}<Download size={17} /></a>
          </div>
        </div>
        <TransformationMap />
        <div className="hero-base flex items-center justify-between">
          {next && <a className="scroll-link flex items-center gap-3" href={`#${next}`}>
            <ArrowDown size={18} /> {hero.scroll}
          </a>}
          <div className="map-caption ml-auto flex items-center gap-4">
            <span>Fig. 01 <span aria-hidden="true">—</span> {hero.caption}</span>
            <MotionToggle />
          </div>
        </div>
      </div>
    </div>
  );
}
