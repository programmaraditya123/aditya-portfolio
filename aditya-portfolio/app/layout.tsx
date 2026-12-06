import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADITYA | Founder of Vidorahub & Orbit · Web & AI Service Studio",
  description:
    "Portfolio of Aditya — Founder of Vidorahub (vidorahub.com) and Orbit (orbit.vidorahub.com), and engineering partner offering custom web development, AI integration, SaaS builds, and technical consulting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
