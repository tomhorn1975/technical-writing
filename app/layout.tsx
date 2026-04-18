import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Story Trainer | Technical PM Jira Writing",
  description: "Practice writing technical Jira stories and epics for AI platform work",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col" style={{ background: "#f4f5f7", color: "#172b4d" }}>
        <nav className="no-print" style={{ background: "#0052cc", color: "white", padding: "0 24px", height: "56px", display: "flex", alignItems: "center", gap: "32px", boxShadow: "0 2px 4px rgba(0,0,0,0.2)" }}>
          <Link href="/" style={{ fontWeight: 700, fontSize: "16px", color: "white", textDecoration: "none", letterSpacing: "-0.02em" }}>
            ⚡ AI Story Trainer
          </Link>
          <div style={{ display: "flex", gap: "24px", fontSize: "14px" }}>
            <Link href="/practice" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>Practice</Link>
            <Link href="/reference" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>Reference Guide</Link>
            <Link href="/cheatsheet" style={{ color: "rgba(255,255,255,0.85)", textDecoration: "none" }}>Cheat Sheet</Link>
          </div>
        </nav>
        <main className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}
