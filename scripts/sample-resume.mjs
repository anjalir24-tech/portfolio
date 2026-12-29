// Run once for the fictional profile. Replace the PDF with your own for launch.
import { mkdir, writeFile } from "node:fs/promises";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { site } from "../content/site.ts";
import { contact } from "../content/contact.ts";
import { experience } from "../content/experience.ts";
import { education } from "../content/education.ts";
import { certifications } from "../content/certification.ts";

const doc = await PDFDocument.create();
doc.setTitle(`${site.name} — Personal résumé`);
const page = doc.addPage([595, 842]);
const regular = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const teal = rgb(0, 0.43, 0.38);
const ink = rgb(0.06, 0.16, 0.23);
let y = 784;
function line(text, size = 10, font = regular, color = ink) {
  page.drawText(text, { x: 46, y, size, font, color, maxWidth: 503, lineHeight: 14 });
  y -= size + 7;
}
function heading(title) {
  y -= 16;
  line(title.toUpperCase(), 11, bold, teal);
  y -= 5;
}
line("PERSONAL PROFILE   /   ILLUSTRATIVE DATA", 9, bold, teal);
y -= 24;
line(site.name, 30, bold);
line(site.description, 13);
line(contact.email, 11, regular, teal);
heading("Experience");
for (const job of experience) {
  line(`${job.period}    ${job.title}`, 12, bold);
  line(job.organization, 10, regular, teal);
  for (const text of job.highlights) {
    line(text);
    if (regular.widthOfTextAtSize(text, 10) > 503) y -= 14;
  }
  y -= 11;
}
heading("Education");
for (const item of education) line(`${item.year}    ${item.degree}  /  ${item.school}`);
heading("Certifications");
for (const item of certifications) line(`${item.year}    ${item.title}  /  ${item.issuer}`);
await mkdir("public/resume", { recursive: true });
await writeFile("public/resume/sample-resume.pdf", await doc.save());
