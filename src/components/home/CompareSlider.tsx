"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowsLeftRight } from "@phosphor-icons/react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";

interface CompareSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export default function CompareSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "До",
  afterLabel = "Після",
}: CompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const position = useMotionValue(50);
  const clipPath = useTransform(position, (v) => `inset(0 ${100 - v}% 0 0)`);
  const handleLeft = useTransform(position, (v) => `${v}%`);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(position, [50, 34, 50], {
      duration: 1.4,
      delay: 0.4,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [position, reduceMotion]);

  function updateFromClientX(clientX: number) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    position.set(Math.min(100, Math.max(0, pct)));
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.buttons !== 1) return;
    updateFromClientX(e.clientX);
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      className="relative aspect-[4/3] w-full touch-none select-none overflow-hidden rounded-xl border border-border sm:aspect-[16/10]"
    >
      <Image src={afterSrc} alt={afterLabel} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <Image src={beforeSrc} alt={beforeLabel} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />

      <span className="absolute left-3 top-3 rounded bg-bg/85 px-2.5 py-1 text-xs font-medium text-text backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="absolute right-3 top-3 rounded bg-bg/85 px-2.5 py-1 text-xs font-medium text-text backdrop-blur-sm">
        {afterLabel}
      </span>

      <motion.div className="absolute inset-y-0 w-0.5 bg-accent" style={{ left: handleLeft }}>
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
          <ArrowsLeftRight size={18} weight="bold" />
        </div>
      </motion.div>
    </div>
  );
}
