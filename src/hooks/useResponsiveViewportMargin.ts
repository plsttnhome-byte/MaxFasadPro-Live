"use client";

import { useEffect, useState } from "react";

const DESKTOP_QUERY = "(min-width: 640px)";

type BottomMargin = `0px 0px ${number}px 0px`;

function toMargin(bottomPx: number): BottomMargin {
  return `0px 0px ${bottomPx}px 0px`;
}

/**
 * Scroll-reveal animations should trigger much earlier on desktop (large
 * rootMargin, so blocks glide into view well ahead of the user reaching
 * them) but stay snappy/near-instant on mobile to avoid layout jank on
 * smaller screens. Framer Motion's viewport.margin is a JS prop, so the
 * breakpoint has to be resolved here rather than via a Tailwind class.
 */
export function useResponsiveViewportMargin(mobileBottomPx: number, desktopBottomPx: number): BottomMargin {
  const [margin, setMargin] = useState<BottomMargin>(toMargin(mobileBottomPx));

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const update = () => setMargin(toMargin(query.matches ? desktopBottomPx : mobileBottomPx));
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [mobileBottomPx, desktopBottomPx]);

  return margin;
}
