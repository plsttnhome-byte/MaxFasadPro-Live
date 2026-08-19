"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { Drop, PaintBrush, Toolbox, Waves } from "@phosphor-icons/react";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

const ADDITIONAL_SERVICES = [
  {
    icon: Toolbox,
    title: "Монтаж підшивки",
    text: "Захисний металевий елемент по нижньому краю цоколя.",
  },
  {
    icon: Drop,
    title: "Водостічна труба",
    text: "Організований відвід дощової води з даху та фасаду.",
  },
  {
    icon: Waves,
    title: "Дренаж",
    text: "Захист фундаменту від ґрунтових і талих вод.",
  },
  {
    icon: PaintBrush,
    title: "Оздоблення декору",
    text: "Фарбування та фінішна обробка архітектурних елементів.",
  },
];

export default function AdditionalServicesSection() {
  const viewportMargin = useResponsiveViewportMargin(120, 0);

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0, margin: viewportMargin });

  return (
    <section id="additional-services" className="relative z-10 scroll-mt-[65px] py-8 text-paper sm:scroll-mt-24 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <h2 className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight text-orange sm:text-4xl lg:text-5xl">
          Додаткові послуги
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-[1.6] text-paper-muted">
          Робіть усе в комплексі — це дешевше, ніж наймати окремих майстрів
          після утеплення.
        </p>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-2 gap-4 max-[374px]:grid-cols-1 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          suppressHydrationWarning
        >
          {ADDITIONAL_SERVICES.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              style={{ transitionDelay: gridInView ? `${i * 80}ms` : "0ms" }}
              className={`transform-gpu border border-paper/15 bg-ink-elevated p-4 shadow-soft transition-[opacity,transform,translate,border-color] duration-[400ms] ease-out hover:scale-[1.02] hover:border-orange/30 sm:p-6 sm:duration-700 ${
                gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 sm:translate-y-16"
              }`}
              suppressHydrationWarning
            >
              <div className="flex h-8 w-8 items-center justify-center border border-orange/50 text-orange sm:h-11 sm:w-11" suppressHydrationWarning>
                <Icon size={20} weight="bold" />
              </div>
              <h3 className="mt-4 text-sm font-extrabold uppercase tracking-tight sm:text-base">{title}</h3>
              <p className="mt-2 text-[11px] leading-[1.6] text-paper-muted sm:text-sm">{text}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs text-paper-muted">Ціни уточнюються при консультації</p>
      </div>
    </section>
  );
}
