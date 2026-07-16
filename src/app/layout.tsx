import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Sai Pranav — Backend Software Engineer",
  description: "Backend Software Engineer specializing in Java, Spring Boot, and Security. Building secure, scalable systems.",
  keywords: ["backend engineer", "Java", "Spring Boot", "Security", "System Design", "REST API", "portfolio"],
  authors: [{ name: "Sai Pranav" }],
  openGraph: {
    title: "Sai Pranav — Backend Software Engineer",
    description: "Backend Software Engineer specializing in Java, Spring Boot, and Security.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
