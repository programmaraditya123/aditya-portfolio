import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProductsClient } from "@/components/ProductsClient";
import { RevealObserver } from "@/components/RevealObserver";

export const metadata: Metadata = {
  title: "Our Products | Vidorahub & Orbit by Aditya",
  description:
    "Explore Vidorahub's product ecosystem in detail — including Orbit (orbit.vidorahub.com), Vidorahub, Vidorahub Studio, and our engineering architecture.",
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-primary-container text-on-surface">
      <RevealObserver />
      <div className="noise-overlay" />
      <Navbar />
      <ProductsClient />
      <Footer />
    </main>
  );
}
