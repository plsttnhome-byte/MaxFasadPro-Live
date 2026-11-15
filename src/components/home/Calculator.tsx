"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import {
  AREA_DEFAULT,
  AREA_INPUT_MAX,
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

  const [areaText, setAreaText] = useState(String(AREA_DEFAULT));

  function handleAreaInput(value: number) {
    if (Number.isNaN(value)) return;
    const clamped = Math.min(AREA_MAX, Math.max(AREA_MIN, value));
    setArea(clamped);
    setAreaText(String(clamped));
  }

  // The number field keeps its own free-text state so it can sit empty
  // while the user is mid-edit (e.g. clearing "120" to type "45") without
  // the controlled input snapping back to a clamped value on every
  // keystroke. The live `area` used for the price only updates when the
  // text is currently a valid number; an empty/partial field just keeps
  // calculating off the last valid area instead of resetting to 0 or
  // erroring. The lower bound is only enforced once editing finishes
  // (blur), but the upper bound is enforced on every keystroke below —
  // any edit (typed, pasted, or IME) that would exceed AREA_INPUT_MAX is
  // rejected outright, so the controlled value never shows a number above
  // it, not even transiently.
  function handleAreaTextChange(raw: string) {
    const trimmed = raw.trim();
    if (trimmed !== "") {
      const parsed = Number(trimmed);
      if (!Number.isNaN(parsed) && parsed > AREA_INPUT_MAX) return;
    }
    setAreaText(raw);
    if (trimmed === "") return;
    const parsed = Number(trimmed);
    if (!Number.isNaN(parsed)) setArea(parsed);
  }

  function handleAreaTextBlur() {
    const parsed = Number(areaText);
    const clamped = areaText.trim() === "" || Number.isNaN(parsed)
      ? AREA_MIN
      : Math.min(AREA_INPUT_MAX, Math.max(AREA_MIN, parsed));
    setArea(clamped);
    setAreaText(String(clamped));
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
              max={AREA_INPUT_MAX}
              value={areaText}
              onChange={(e) => handleAreaTextChange(e.target.value)}
              onBlur={handleAreaTextBlur}
              onWheel={(e) => e.currentTarget.blur()}
              className="w-16 appearance-none border border-paper/20 bg-ink px-2 py-1 text-right text-base font-semibold text-paper tabular-nums transition-shadow duration-300 ease-out [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:text-sm"
              aria-label="Площа фасаду в квадратних метрах. Клікніть, щоб ввести точне значення"
              title="Клікніть, щоб ввести точне значення вручну"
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
          onWheel={(e) => e.currentTarget.blur()}
          className="mt-3 h-2 w-full cursor-pointer accent-orange"
          aria-label="Площа фасаду, повзунок"
        />
        <div className="mt-1 flex justify-between text-xs text-paper-muted" suppressHydrationWarning>
          <span>{AREA_MIN} м²</span>
          <span>{AREA_MAX} м²</span>
        </div>
        <p className="mt-1.5 text-[11px] text-paper-muted/70">
          Можна клікнути на число та ввести точну площу вручну
        </p>
      </div>

      <div className="mt-6 border-t border-paper/15 pt-5" suppressHydrationWarning>
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-orange">
          Вартість під ключ: матеріали + робота
        </span>
        <div className="mt-2 flex flex-wrap items-baseline gap-1.5" suppressHydrationWarning>
          <span className="text-lg font-bold uppercase tracking-wide text-paper-muted sm:text-xl">
            від
          </span>
          <span
            className={`transform-gpu font-mono text-4xl font-extrabold tabular-nums text-orange drop-shadow-[0_0_18px_rgba(255,122,51,0.5)] transition-[transform,opacity] duration-300 ease-out sm:text-5xl ${
              pulse ? "scale-[1.02] opacity-90" : "scale-100 opacity-100"
            }`}
          >
            {formatUAH(total)} ₴
          </span>
        </div>
        <p className="mt-1 text-sm text-paper-muted">
          Вартість за м²: {formatUAH(unitPrice)} ₴
        </p>
        <p className="mt-2 text-xs text-paper-muted/80">
          * Орієнтовна вартість. Точний розрахунок визначається після
          заміру на об'єкті.
        </p>

        <Link
          href="#contact"
          className="mt-6 flex w-full transform-gpu items-center justify-center gap-2 rounded-sm bg-orange px-5 py-3 text-sm font-extrabold uppercase tracking-wide text-ink transition-[transform,filter] duration-300 ease-out hover:scale-[1.02] hover:brightness-110"
        >
          Замовити за цією ціною
          <ArrowRight size={16} weight="bold" />
        </Link>
      </div>
    </div>
  );
}
