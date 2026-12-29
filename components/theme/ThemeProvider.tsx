"use client";

import { ThemeProvider as Themes } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <Themes attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </Themes>
  );
}
