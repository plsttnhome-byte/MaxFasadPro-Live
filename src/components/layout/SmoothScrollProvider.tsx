"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time * 1000);
    }
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Keep the URL hash in sync with whichever section is actually in view,
  // independent of animation preference: even reduced-motion users should
  // get a URL that reflects real scroll position, not a stale hash left
  // over from an earlier click.
  useEffect(() => {
    const sectionIds = [
      "services",
      "process",
      "materials",
      "portfolio",
      "additional-services",
      "calculator",
      "faq",
      "contact",
    ];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    let currentHash = window.location.hash.replace("#", "");

    function setHash(hash: string) {
      if (hash === currentHash) return;
      currentHash = hash;
      const url = hash ? `${window.location.pathname}#${hash}` : window.location.pathname;
      window.history.replaceState(window.history.state, "", url);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting);
        if (intersecting.length > 0) {
          const topMost = intersecting.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          );
          setHash(topMost.target.id);
          return;
        }
        // No section in the detection band: if we're above the first
        // section (still in the hero), clear the hash. If we're below the
        // last section, leave it as the last active one.
        if (sections[0].getBoundingClientRect().top > 0) {
          setHash("");
        }
      },
      { rootMargin: "0px 0px -66% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return <>{children}</>;
}
