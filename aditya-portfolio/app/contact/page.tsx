import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealObserver } from "@/components/RevealObserver";

export const metadata: Metadata = {
  title: "Contact | Aditya — Vidorahub & Web/AI Services (9728654257)",
  description:
    "Contact Aditya, founder of Vidorahub & Orbit (orbit.vidorahub.com), for web development, AI integration, and full-stack software services. Phone: 9728654257 | Email: adi4255saini@gmail.com.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-primary-container text-on-surface">
      <RevealObserver />
      <div className="noise-overlay" />
      <Navbar />
      <ContactClient />
      <Footer />
    </main>
  );
}
