import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADITYA | AI Engineer & Founder",
  description:
    "Portfolio of Aditya, a B.Tech CS engineer, AI engineer, and founder building agentic systems, RAG products, and scalable AI infrastructure.",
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
