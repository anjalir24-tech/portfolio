import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/content/site";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { PageMotion } from "@/components/ui/PageMotion";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./studio.css";
import "./contact.css";

const handwriting = localFont({
  src: "../node_modules/@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2",
  variable: "--hand",
  weight: "400 700",
  preload: false,
});

const sans = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--inter",
  weight: "100 900",
});
const display = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2", style: "normal", weight: "200 800" },
    { path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2", style: "italic", weight: "200 800" },
  ],
  variable: "--newsreader",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.description}`,
  description: site.description,
  robots: site.draft ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable} ${handwriting.variable}`}>
      <body>
        <ThemeProvider>
          <PageMotion />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
