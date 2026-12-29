import Image from "next/image";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { PaperPlane } from "@/components/ui/PaperPlane";

function Postcard() {
  return (
    <svg className="postcard" viewBox="0 0 320 380" aria-hidden="true">
      <rect width="320" height="380" fill="#a6e6dc" />
      <circle cx="208" cy="148" r="88" fill="var(--paper-gold)" />
      <path fill="#fff9e9" d="M-5 122h115q-2-14-24-14c-4-26-43-29-51-6Q0 92-5 122M222 65h108V46q-19-9-27 0c-13-24-49-16-51 5q-22-2-30 14" />
      <path fill="#62b9ae" d="M0 234 88 146l54 58 42-39 80 70 56-30v175H0Z" />
      <path fill="#2c9089" d="M0 177Q85 181 214 292L320 175v205H0Z" />
      <path fill="#086960" d="M0 335Q195 196 320 212v168H0Z" />
      <path fill="#133a49" d="M0 258Q100 248 267 350l53-19v49H0Z" />
      <path d="M-8 300C101 183 113 317 139 251S51 232 108 265Q157 294 214 145"
        stroke="#fffaed" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      <g className="postcard-plane" transform="translate(155 94) rotate(-17 55 38)"><PaperPlane /></g>
    </svg>
  );
}

export function AboutSection() {
  return (
    <>
      <div className="portrait-slot" data-reveal>
        <figure className="portrait">
          <div className="portrait-photo">
            {about.portrait ? (
              <Image src={about.portrait} alt={`Portrait of ${site.name}`} fill
                sizes="(max-width: 767px) 70vw, 320px"
                style={{ objectFit: "cover", objectPosition: about.portraitPosition }} />
            ) : <Postcard />}
          </div>
          <figcaption>{site.name}</figcaption>
          <svg className="sticker" viewBox="0 0 100 100" aria-hidden="true">
            <g fill="var(--paper-gold)">
              {Array.from({ length: 12 }, (_, i) =>
                <ellipse key={i} cx="50" cy="29" rx="15" ry="27" transform={`rotate(${i * 30} 50 50)`} />
              )}
            </g>
            <g fill="var(--ink)">
              <ellipse cx="39" cy="43" rx="3.6" ry="8" />
              <ellipse className="wink" cx="61" cy="43" rx="3.6" ry="8" />
              <path d="M30 55Q50 83 70 55" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </g>
          </svg>
        </figure>
      </div>
      <div className="about-copy" data-reveal>
        <p className="statement">{about.statement} <em>{about.emphasis}</em></p>
        <p className="prose">{about.bio}</p>
      </div>
    </>
  );
}
