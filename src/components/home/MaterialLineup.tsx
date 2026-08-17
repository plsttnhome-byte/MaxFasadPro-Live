"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { MATERIALS, type MaterialId } from "@/lib/pricing";
import { MATERIAL_BASE_SRC, MATERIAL_TINTS } from "@/lib/assets";
import TintedImage from "@/components/visual/TintedImage";

const CARD_META: Record<MaterialId, { line: string; stat: string; rotate: number }> = {
  styrofoam: {
    line: "Легкий, доступний, не боїться вологи.",
    stat: "R ≈ 2.6 м²·К/Вт на 100мм",
    rotate: -3,
  },
  graphite: {
    line: "Тонший шар, те саме тепло. Преміальний апгрейд.",
    stat: "-20% тепловтрат при тій же товщині",
    rotate: 1,
  },
  mineralWool: {
    line: "Негорючий, дихаючий, преміум-екологічний.",
    stat: "Витримує 1000°C, не горить",
    rotate: 3,
  },
};

function LineupCard({ material, rotate }: { material: (typeof MATERIALS)[number]; rotate: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const springX = useSpring(mx, { stiffness: 220, damping: 20 });
  const springY = useSpring(my, { stiffness: 220, damping: 20 });
  const rotateX = useTransform(springY, [0, 1], [8, -8]);
  const rotateY = useTransform(springX, [0, 1], [-8, 8]);
  const lift = useSpring(0, { stiffness: 220, damping: 18 });

  function handleMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  }

  function handleEnter() {
    lift.set(-10);
  }

  function handleLeave() {
    mx.set(0.5);
    my.set(0.5);
    lift.set(0);
  }

  const meta = CARD_META[material.id];
  const tint = MATERIAL_TINTS[material.id];

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      style={{
        rotate,
        rotateX,
        rotateY,
        y: lift,
        transformPerspective: 800,
      }}
      className="border-[3px] border-ink bg-paper shadow-hard"
    >
      <div className="border-b-[3px] border-ink bg-ink p-3">
        <TintedImage src={MATERIAL_BASE_SRC} alt={material.name} className="aspect-[4/3]" sizes="360px" {...tint} />
      </div>
      <div className="p-5 md:p-6">
        <span className="font-mono text-xs font-bold text-ink-muted">
          0{MATERIALS.findIndex((m) => m.id === material.id) + 1}
        </span>
        <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-ink">
          {material.shortName}
        </h3>
        <p className="mt-2 text-sm leading-snug text-ink-muted">{meta.line}</p>
        <p className="mt-4 border-t-2 border-ink pt-3 font-mono text-xs font-bold uppercase text-ink">
          {meta.stat}
        </p>
      </div>
    </motion.div>
  );
}

export default function MaterialLineup() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink md:text-6xl">
          Три матеріали.
          <br />
          Один результат.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {MATERIALS.map((material) => (
            <LineupCard key={material.id} material={material} rotate={CARD_META[material.id].rotate} />
          ))}
        </div>
      </div>
    </section>
  );
}
