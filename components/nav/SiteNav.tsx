"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { navigation, sections, sectionOrder } from "@/content/sections";
import { site } from "@/content/site";

export function SiteNav() {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState("");
  const initials = site.name.split(" ").map((word) => word[0]).join("");

  useEffect(() => {
    const elements = sectionOrder.map((id) => document.getElementById(id)!);
    const last = elements.at(-1)!;
    const update = () => {
      const bottom = last.getBoundingClientRect().bottom <= window.innerHeight + 1;
      const current = elements.findLast((element) => element.getBoundingClientRect().top <= 121);
      setActive(bottom ? navigation.at(-1) ?? "" : current?.id ?? "");
    };
    // Track a narrow strip below the sticky bar, independent of viewport width.
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(update, {
        rootMargin: `-120px 0px ${122 - window.innerHeight}px 0px`,
      });
      elements.forEach((element) => observer.observe(element));
    };
    observe();
    window.addEventListener("resize", observe);
    // The last section may be shorter than the viewport.
    const end = new IntersectionObserver(update, { threshold: 1 });
    end.observe(last);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
      end.disconnect();
    };
  }, []);

  // Scroll only the link strip, never the page, when the active section changes.
  useEffect(() => {
    const strip = nav.current;
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    const link = strip.querySelector<HTMLElement>("[aria-current]");
    if (active === "hero") strip.scrollLeft = 0;
    if (!link) return;
    const left = link.offsetLeft;
    const right = left + link.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollLeft = left;
    else if (right > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = right - strip.clientWidth;
  }, [active]);

  return (
    <header className="site-header">
      <div className="wrap nav-bar">
        <a className="brand" href="#hero" aria-label={`${site.name} home`}>
          {initials}<span>.</span>
        </a>
        <nav ref={nav} aria-label="Main" className="section-links" data-lenis-prevent-horizontal>
          {navigation.map((id) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
              className={id === "contact" ? "nav-contact" : "text-link"}>
              {sections[id].label}
              {id === "contact" && <ArrowUpRight size={17} />}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
