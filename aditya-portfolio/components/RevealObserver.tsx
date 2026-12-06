"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    const activateVisible = () => {
      const viewportHeight = window.innerHeight || 900;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      revealNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (reducedMotion || rect.top < viewportHeight * 1.05) {
          node.classList.add("active");
        }
      });
    };

    activateVisible();
    window.addEventListener("scroll", activateVisible, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" },
    );

    revealNodes.forEach((node) => {
      if (!node.classList.contains("active")) {
        observer.observe(node);
      }
    });

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const magneticNodes = isFinePointer
      ? Array.from(document.querySelectorAll<HTMLElement>(".magnetic-effect"))
      : [];

    const cleanups = magneticNodes.map((node) => {
      const onMouseMove = (event: MouseEvent) => {
        const box = node.getBoundingClientRect();
        const x = event.clientX - box.left - box.width / 2;
        const y = event.clientY - box.top - box.height / 2;
        node.style.transform = `translate(${x * 0.14}px, ${y * 0.14}px)`;
      };
      const onMouseLeave = () => {
        node.style.transform = "translate(0px, 0px)";
      };
      node.addEventListener("mousemove", onMouseMove);
      node.addEventListener("mouseleave", onMouseLeave);
      return () => {
        node.removeEventListener("mousemove", onMouseMove);
        node.removeEventListener("mouseleave", onMouseLeave);
      };
    });

    return () => {
      window.removeEventListener("scroll", activateVisible);
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return null;
}
