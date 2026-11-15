"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const resyncRafRef = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time * 1000);
    }
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // A fast trackpad/touch fling keeps feeding Lenis momentum for a while
  // after the gesture ends. Click anything that reacts to that click —
  // a product link mid-fling, or a plain button whose own onClick does
  // something like collapse a tall list and then adjust scroll to
  // compensate — and that leftover momentum doesn't know anything
  // happened. It keeps being applied to window.scrollY right after,
  // fighting whatever the click handler (ours or Next's own navigation)
  // just did: shoving a freshly-mounted page to its max scroll position,
  // or yanking a just-collapsed section back out of view a moment after
  // it was scrolled into place.
  //
  // Lenis ships a built-in fix for the navigation case
  // (`stopInertiaOnNavigate`), but it listens for the native "click"
  // event on window/bubble phase — and several links in this app (e.g.
  // the catalog card's "Детальніше" link) call `e.stopPropagation()` in
  // their own onClick to avoid also triggering the parent card's click
  // handler. That stops the click from ever reaching Lenis's listener,
  // silently defeating it. Catalog cards are also clickable as a whole
  // (role="link", navigating via router.push) rather than being <a> tags
  // at all, which the built-in check can't see either way. Plain buttons
  // (like a "show more / collapse" toggle) aren't covered by
  // stopInertiaOnNavigate in the first place, since it only ever looks at
  // <a> elements.
  //
  // A capture-phase pointerdown on document fires before any of that —
  // before the click event even exists, let alone gets stopped — so
  // nothing downstream can suppress it. Resetting on every button/link
  // press (not just ones that navigate) is deliberate: it's a cheap,
  // side-effect-free zeroing of velocity, and there's no reliable way
  // to know in advance which button clicks are about to trigger their
  // own corrective scroll. scrollTo(current position, {immediate})
  // internally zeroes out velocity the same way Lenis's own
  // navigate-reset does, without touching the persistent isStopped flag
  // that `stop()` uses, so there's no "stuck stopped" state to worry about
  // if anything ever short-circuits afterward.
  useEffect(() => {
    function handlePointerDown(e: PointerEvent) {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="link"]');
      if (!interactive) return;
      if (interactive.tagName === "BUTTON" || interactive.getAttribute("role") === "link") {
        lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
        return;
      }
      const href = interactive.getAttribute("href");
      if (!href) return;
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) {
        lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
      }
    }
    document.addEventListener("pointerdown", handlePointerDown, true);
    return () => document.removeEventListener("pointerdown", handlePointerDown, true);
  }, []);

  // Belt-and-suspenders for the same fling-carries-over problem: the
  // pointerdown reset above closes the gap in most cases, but there's a
  // narrow window between it and the new page actually mounting where a
  // still-in-flight wheel/touch delta can slip through and hand Lenis a
  // little velocity again. Once the route has changed, re-sync Lenis to
  // wherever the DOM's real scroll position has settled (after giving
  // React two frames to run its own mount/scroll-restore effects first) —
  // this is a plain resync, not a fixed "scroll to 0", so it doesn't fight
  // legitimate scroll-position restoration (e.g. returning to /shop).
  useEffect(() => {
    const timeoutIds: number[] = [];
    const resync = () => lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => {
        resync();
        // A couple more passes over the following moments: if a little
        // residual velocity was still bleeding through at the two-frame
        // mark above, it's fully spent by the time these run, so they
        // catch whatever the first pass missed.
        timeoutIds.push(window.setTimeout(resync, 60));
        timeoutIds.push(window.setTimeout(resync, 200));
      });
      resyncRafRef.current = raf2;
    });
    resyncRafRef.current = raf1;
    return () => {
      cancelAnimationFrame(resyncRafRef.current);
      timeoutIds.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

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
      "reviews",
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
