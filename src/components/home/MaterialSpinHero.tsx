"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MATERIALS } from "@/lib/pricing";
import { MATERIAL_BASE_SRC, MATERIAL_TINTS } from "@/lib/assets";
import TintedImage from "@/components/visual/TintedImage";

const BG_CLASS = ["bg-paper", "bg-orange", "bg-ink"];
const TEXT_CLASS = ["text-ink", "text-ink", "text-paper"];
const FRAME_BORDER_CLASS = ["border-ink", "border-ink", "border-paper"];
const FRAME_SHADOW_COLOR = ["#1A1A1A", "#1A1A1A", "#F9FAFB"];
const MAT_CLASS = ["bg-ink", "bg-ink", "bg-paper"];

const PARTICLES = [
  { top: "14%", left: "10%", size: 22, shape: "square" as const, depth: 0.15 },
  { top: "68%", left: "8%", size: 16, shape: "circle" as const, depth: 0.3 },
  { top: "22%", left: "86%", size: 28, shape: "square" as const, depth: 0.22 },
  { top: "76%", left: "88%", size: 18, shape: "circle" as const, depth: 0.4 },
  { top: "45%", left: "5%", size: 12, shape: "circle" as const, depth: 0.5 },
  { top: "85%", left: "50%", size: 20, shape: "square" as const, depth: 0.18 },
];

export default function MaterialSpinHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const swatchRef = useRef<HTMLDivElement>(null);
  const particleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [materialIndex, setMaterialIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const swatch = swatchRef.current;
    if (!section || !swatch) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress;
          const seg = Math.min(2, Math.floor(p * 3));
          const localT = p * 3 - seg;

          let scaleX: number;
          if (seg === 0) {
            scaleX = Math.cos((localT * 90 * Math.PI) / 180);
          } else if (seg === 1) {
            scaleX = Math.sin((localT * 180 * Math.PI) / 180);
          } else {
            scaleX = Math.sin((localT * 90 * Math.PI) / 180);
          }
          gsap.set(swatch, { scaleX: Math.max(0, scaleX) });

          particleRefs.current.forEach((el, i) => {
            if (!el) return;
            const depth = PARTICLES[i].depth;
            gsap.set(el, {
              y: -p * 400 * depth,
              rotation: p * 180 * depth,
            });
          });

          setMaterialIndex((prev) => (prev === seg ? prev : seg));
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const material = MATERIALS[materialIndex];
  const tint = MATERIAL_TINTS[material.id];

  return (
    <section
      ref={sectionRef}
      className={`relative h-screen overflow-hidden ${BG_CLASS[materialIndex]} ${TEXT_CLASS[materialIndex]}`}
    >
      {PARTICLES.map((particle, i) => (
        <div
          key={i}
          ref={(el) => {
            particleRefs.current[i] = el;
          }}
          aria-hidden
          className={`pointer-events-none absolute border-2 ${FRAME_BORDER_CLASS[materialIndex]} ${
            particle.shape === "circle" ? "rounded-full" : ""
          }`}
          style={{
            top: particle.top,
            left: particle.left,
            width: particle.size,
            height: particle.size,
            opacity: 0.5,
          }}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-between px-4 py-10 md:px-8 md:py-14">
        <h1 className="text-[16vw] font-extrabold uppercase leading-[0.82] tracking-tighter md:text-[9.5vw]">
          MAXFASAD
        </h1>
        <span aria-hidden />
      </div>

      <div className="absolute inset-0 z-20 flex flex-col justify-end px-4 py-10 md:px-8 md:py-14">
        <span aria-hidden />
        <h1 className="text-right text-[16vw] font-extrabold uppercase leading-[0.82] tracking-tighter md:text-[9.5vw]">
          PRO
        </h1>
      </div>

      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div
          ref={swatchRef}
          className={`relative h-[260px] w-[200px] border-[5px] shrink-0 md:h-[420px] md:w-[320px] ${FRAME_BORDER_CLASS[materialIndex]}`}
          style={{ boxShadow: `8px 8px 0 0 ${FRAME_SHADOW_COLOR[materialIndex]}` }}
        >
          <div className={`h-full w-full p-2 md:p-3 ${MAT_CLASS[materialIndex]}`}>
            <TintedImage
              src={MATERIAL_BASE_SRC}
              alt={material.name}
              priority
              sizes="320px"
              className="h-full w-full"
              {...tint}
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 top-6 z-30 flex items-center justify-between px-4 md:top-8 md:px-8">
        <span className="border-2 border-current px-2 py-1 font-mono text-sm font-bold tabular-nums">
          0{materialIndex + 1} / 03
        </span>
        <span className="border-2 border-current px-2 py-1 text-sm font-bold uppercase tracking-wide">
          {material.shortName}
        </span>
      </div>

      <div className="absolute bottom-6 left-4 z-30 md:bottom-8 md:left-8">
        <span className="border-2 border-current px-2 py-1 text-xs font-bold uppercase tracking-wide">
          Ваш дім. Тепліше. Гарантовано.
        </span>
      </div>
    </section>
  );
}
