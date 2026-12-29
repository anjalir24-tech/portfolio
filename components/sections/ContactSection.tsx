"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Download, Mail } from "lucide-react";
import { contact } from "@/content/contact";
import { hero } from "@/content/hero";

function LocalTime() {
  const [time, setTime] = useState("—");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true, timeZone: contact.timeZone,
    });
    const tick = () => setTime(format.format(new Date()).toLowerCase());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="local-time">{time}</span>;
}

function ContactForm() {
  const [draft, setDraft] = useState(false);

  function compose(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const message = String(data.get("message")).trim();
    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\r\n\r\n${name}\r\n${data.get("email")}`;
    setDraft(true);
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-card contact-form" action={`mailto:${contact.email}`} method="post"
      encType="text/plain" onSubmit={compose} onInput={() => setDraft(false)} data-reveal>
      <label>Name
        <input name="name" placeholder="Your name" autoComplete="name" required maxLength={80} pattern=".*\S.*" />
      </label>
      <label>Email
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} />
      </label>
      <label>Message
        <textarea name="message" placeholder={contact.form.prompt} required maxLength={1200} rows={4}
          data-lenis-prevent
          onChange={({ currentTarget }) => currentTarget.setCustomValidity(currentTarget.value.trim() ? "" : "Please enter a message.")} />
      </label>
      <button className="button primary" type="submit" aria-describedby="email-help">{contact.form.submit}</button>
      <p id="email-help" role="status">{draft ? contact.form.fallback : contact.form.hint}</p>
    </form>
  );
}

export function ContactSection() {
  return (
    <div className="wrap">
      <div className="contact-heading" data-reveal>
        <div>
          <p className="eyebrow flex items-center gap-3"><span className="rule" />Contact</p>
          <h2 id="contact-title">{contact.invitation}<span>.</span></h2>
        </div>
        <p>{contact.intro}</p>
      </div>
      <div className="contact-grid">
        <ContactForm />
        <dl className="contact-card contact-details" data-reveal="1">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </div>
          <div><dt>Based in</dt><dd>{contact.location}</dd></div>
          <div><dt>Local time</dt><dd><LocalTime /></dd></div>
          <div>
            <dt>Connect</dt>
            <dd className="contact-actions">
              <a href={contact.linkedIn} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1 8h3v9H5zm1.5-5.4a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM10 10h2.9v1.3c.6-1 1.6-1.6 3-1.6 3 0 3.5 2 3.5 4.6V19h-3v-4.3c0-1.2 0-2.5-1.6-2.5S13 13.4 13 14.7V19h-3Z" />
                </svg>
              </a>
              <a href={`mailto:${contact.email}`} aria-label="Email me" title="Email me"><Mail size={20} /></a>
              <a href={contact.resume} download aria-label={hero.download} title={hero.download}><Download size={20} /></a>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
