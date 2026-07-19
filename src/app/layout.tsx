import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Sai Pranav — Software Engineer | Java & Spring Boot",
  description: "Portfolio of Sai Pranav, a Software Engineer focused on Java, Spring Boot, secure APIs, backend systems, databases, and production-oriented software.",
  keywords: ["software engineer", "backend engineer", "Java", "Spring Boot", "Security", "System Design", "REST API", "portfolio"],
  authors: [{ name: "Sai Pranav" }],
  openGraph: {
    title: "Sai Pranav — Software Engineer | Java & Spring Boot",
    description: "Portfolio of Sai Pranav, a Software Engineer focused on Java, Spring Boot, secure APIs, backend systems, databases, and production-oriented software.",
    type: "website",
  },
};

import { CommandPalette } from "@/components/layout/CommandPalette";
import { KeyboardShortcuts } from "@/components/layout/KeyboardShortcuts";
import { ScrollToTop } from "@/components/layout/ScrollToTop";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <CommandPalette />
          <KeyboardShortcuts />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
