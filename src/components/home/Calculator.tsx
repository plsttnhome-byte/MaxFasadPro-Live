"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import {
  AREA_DEFAULT,
  AREA_MAX,
  AREA_MIN,
  MATERIALS,
  SELECT_MATERIAL_EVENT,
  THICKNESSES,
  calculateTotal,
  formatUAH,
  pricePerM2,
  type MaterialId,
  type Thickness,
} from "@/lib/pricing";

function isMaterialId(value: unknown): value is MaterialId {
  return MATERIALS.some((m) => m.id === value);
}

const selectorButton = (active: boolean) =>
  `border px-2 py-2.5 text-[13px] font-bold uppercase transition-colors duration-300 ease-out sm:text-sm ${
    active
      ? "border-orange bg-orange text-ink"
      : "border-paper/15 text-paper-muted hover:border-orange/50 hover:text-paper"
  }`;

export default function Calculator() {
  const [material, setMaterial] = useState<MaterialId>("graphite");
  const [thickness, setThickness] = useState<Thickness>(100);
  const [area, setArea] = useState(AREA_DEFAULT);
  const [pulse, setPulse] = useState(false);

  const unitPrice = pricePerM2(material, thickness);
  const total = useMemo(() => calculateTotal(material, thickness, area), [material, thickness, area]);

  useEffect(() => {
    setPulse(true);
    const t = setTimeout(() => setPulse(false), 180);
    return () => clearTimeout(t);
  }, [total]);

  useEffect(() => {
    function handleSelectMaterial(e: Event) {
      const detail = (e as CustomEvent<unknown>).detail;
      if (isMaterialId(detail)) setMaterial(detail);
    }
    window.addEventListener(SELECT_MATERIAL_EVENT, handleSelectMaterial);
    return () => window.removeEventListener(SELECT_MATERIAL_EVENT, handleSelectMaterial);
  }, []);

  function handleAreaInput(value: number) {
    if (Number.isNaN(value)) return;
    setArea(Math.min(AREA_MAX, Math.max(AREA_MIN, value)));
  }

  // The native range input maps mouse position to value in one absolute jump,
  // which at this track width (~460px) covers a 1000-unit range — over 2 units
  // per pixel, so some integers have no reachable pixel position. Dragging by
  // relative mouse movement instead of absolute position makes every integer
  // reachable regardless of track width.
  const dragOrigin = useRef<{ x: number; area: number } | null>(null);
  const AREA_DRAG_PX_PER_UNIT = 4;

  function handleAreaPointerDown(e: React.PointerEvent<HTMLInputElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragOrigin.current = { x: e.clientX, area: Number(e.currentTarget.value) };
  }

  function handleAreaPointerMove(e: React.PointerEvent<HTMLInputElement>) {
    if (!dragOrigin.current) return;
    const deltaX = e.clientX - dragOrigin.current.x;
    const deltaUnits = Math.round(deltaX / AREA_DRAG_PX_PER_UNIT);
    handleAreaInput(dragOrigin.current.area + deltaUnits);
  }

  function handleAreaPointerUp() {
    dragOrigin.current = null;
  }

  return (
    <div className="rounded-lg border border-paper/15 bg-ink-elevated p-5 text-paper shadow-glow-orange sm:p-8" suppressHydrationWarning>
      <h3 className="text-xl font-extrabold uppercase tracking-tight text-paper sm:text-2xl">
        Розрахунок цін
      </h3>

      <div className="mt-5" suppressHydrationWarning>
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-paper-muted">
          Матеріал
        </span>
        <div className="mt-2.5 grid grid-cols-3 gap-2" suppressHydrationWarning>
          {MATERIALS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMaterial(m.id)}
              aria-pressed={material === m.id}
              className={selectorButton(material === m.id)}
            >
              {m.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5" suppressHydrationWarning>
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-paper-muted">
          Товщина
        </span>
        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4" suppressHydrationWarning>
          {THICKNESSES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setThickness(t)}
              aria-pressed={thickness === t}
              className={selectorButton(thickness === t)}
            >
              {t} мм
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5" suppressHydrationWarning>
        <div className="flex items-baseline justify-between" suppressHydrationWarning>
          <span className="text-xs font-medium uppercase tracking-[0.08em] text-paper-muted">
            Площа фасаду
          </span>
          <div className="flex items-baseline gap-1" suppressHydrationWarning>
            <input
              type="number"
              min={AREA_MIN}
              max={AREA_MAX}
              value={area}
              onChange={(e) => handleAreaInput(Number(e.target.value))}
              onWheel={(e) => e.currentTarget.blur()}
              className="w-16 border border-paper/20 bg-ink px-2 py-1 text-right text-base font-semibold text-paper tabular-nums transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:text-sm"
              aria-label="Площа фасаду в квадратних метрах"
            />
            <span className="text-sm text-paper-muted">м²</span>
          </div>
        </div>
        <input
          type="range"
          min={AREA_MIN}
          max={AREA_MAX}
          step={1}
          value={area}
          onChange={(e) => handleAreaInput(Number(e.target.value))}
          onPointerDown={handleAreaPointerDown}
          onPointerMove={handleAreaPointerMove}
          onPointerUp={handleAreaPointerUp}
          onPointerCancel={handleAreaPointerUp}
          onWheel={(e) => e.currentTarget.blur()}
          className="mt-3 h-2 w-full cursor-pointer accent-orange"
          aria-label="Площа фасаду, повзунок"
        />
        <div className="mt-1 flex justify-between text-xs text-paper-muted" suppressHydrationWarning>
          <span>{AREA_MIN} м²</span>
          <span>{AREA_MAX} м²</span>
        </div>
      </div>

      <div className="mt-6 border-t border-paper/15 pt-5" suppressHydrationWarning>
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-paper-muted">
          Орієнтовна вартість
        </span>
        <div
          className={`mt-2 transform-gpu font-mono text-4xl font-extrabold tabular-nums text-orange drop-shadow-[0_0_18px_rgba(255,122,51,0.5)] transition-[transform,opacity] duration-300 ease-out sm:text-5xl ${
            pulse ? "scale-[1.02] opacity-90" : "scale-100 opacity-100"
          }`}
          suppressHydrationWarning
        >
          {formatUAH(total)} ₴
        </div>
        <p className="mt-1 text-sm text-paper-muted">
          Вартість за м²: {formatUAH(unitPrice)} ₴ · матеріали + робота
        </p>
        <p className="mt-2 text-xs text-paper-muted/80">
          * Орієнтовна вартість. Точний розрахунок визначається після
          безкоштовного заміру на об'єкті.
        </p>

        <Link
          href="#materials"
          className="mt-6 flex w-full transform-gpu items-center justify-center gap-2 rounded-sm bg-orange px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-ink transition-[transform,filter] duration-300 ease-out hover:scale-[1.02] hover:brightness-110"
        >
          Дізнатися про матеріали
          <ArrowRight size={16} weight="bold" />
        </Link>
      </div>
    </div>
  );
}
