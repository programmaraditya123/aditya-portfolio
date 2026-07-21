import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADITYA | Full Stack AI Engineer & Founder of Vidorahub",
  description:
    "Portfolio of Aditya, a B.Tech CS engineer, full stack AI engineer, and founder of Vidorahub building agentic systems, RAG products, and scalable AI infrastructure.",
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
