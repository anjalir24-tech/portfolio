"use client";

import Lenis from "lenis";
import { animate } from "motion/mini";
import { useEffect } from "react";

// Use element-relative coordinates for the plane, portrait tilt and chart spotlight.
function pointerEffects() {
  const lifetime = new AbortController();
  const targets = document.querySelectorAll<HTMLElement>(".hero-inner, .portrait-slot, .project");
  targets.forEach((target) => {
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      target.style.removeProperty("--pointer-x");
      target.style.removeProperty("--pointer-y");
    };
    target.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = target.getBoundingClientRect();
        target.style.setProperty("--pointer-x", String((event.clientX - bounds.left) / bounds.width - 0.5));
        target.style.setProperty("--pointer-y", String((event.clientY - bounds.top) / bounds.height - 0.5));
      });
    }, { signal: lifetime.signal });
    target.addEventListener("pointerleave", reset, { signal: lifetime.signal });
    lifetime.signal.addEventListener("abort", reset);
  });
  return () => lifetime.abort();
}

// Enhance the static document only after hydration. Content is never hidden by default.
function enhance() {
  const stopPointerEffects = pointerEffects();
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.13,
    prevent: (node) => node.tagName === "DIALOG",
  });

  function followAnchor(event: MouseEvent) {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    if (window.location.hash !== link.hash) history.pushState(null, "", link.hash);
    target.focus({ preventScroll: true });
    lenis.scrollTo(target, { duration: 0.95 });
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const element = entry.target as HTMLElement;
      element.dataset.entered = "";
      const position = window.innerWidth >= 768 ? Number(element.dataset.reveal) || 0 : 0;
      animate(
        element,
        { opacity: [0.15, 1], transform: ["translateY(24px)", "translateY(0px)"] },
        { duration: 0.65, delay: position * 0.09, ease: [0.2, 0.75, 0.2, 1] },
      );
    }
  });
  document.querySelectorAll("[data-reveal]").forEach((node) => observer.observe(node));
  document.addEventListener("click", followAnchor);
  return () => {
    stopPointerEffects();
    document.removeEventListener("click", followAnchor);
    observer.disconnect();
    lenis.destroy();
  };
}

export function PageMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | undefined;
    const sync = () => {
      cleanup?.();
      cleanup = preference.matches ? undefined : enhance();
    };
    sync();
    preference.addEventListener("change", sync);
    return () => {
      cleanup?.();
      preference.removeEventListener("change", sync);
    };
  }, []);
  return null;
}
