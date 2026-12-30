import { SiteNav } from "@/components/nav/SiteNav";
import { numbered, sectionOrder, sections, type SectionId } from "@/content/sections";
import { ticker } from "@/content/ticker";
import { registry } from "@/lib/sections/registry";

function Section({ id }: { id: SectionId }) {
  const Content = registry[id];
  if (id === "footer") return <footer id={id} tabIndex={-1}><Content /></footer>;
  if (id === "hero") return <section id={id} tabIndex={-1}><Content /></section>;
  if (id === "ticker") {
    return (
      <section id={id} tabIndex={-1} aria-label={ticker.label} className="ticker">
        <Content />
      </section>
    );
  }
  const info = sections[id];
  if (id === "contact") {
    return (
      <section id={id} tabIndex={-1} aria-labelledby="contact-title">
        <Content />
      </section>
    );
  }
  const number = String(numbered.indexOf(id) + 1).padStart(2, "0");
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="block-section">
      <div className="wrap section-grid">
        <div data-reveal>
          <span className="eyebrow flex items-center gap-3" aria-hidden="true"><span className="rule" />{number}</span>
          <h2 id={`${id}-title`}>{"title" in info ? info.title : info.label}<span>.</span></h2>
        </div>
        {id === "about" || id === "projects" ? <Content /> : <div data-reveal><Content /></div>}
      </div>
    </section>
  );
}

export default function Page() {
  const ordered = sectionOrder.map((id) => <Section key={id} id={id} />);
  // Keep a trailing footer a top-level landmark without forcing its position.
  const footer = sectionOrder.at(-1) === "footer" ? ordered.pop() : null;
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteNav />
      <main id="main" tabIndex={-1}>{ordered}</main>
      {footer}
    </>
  );
}
