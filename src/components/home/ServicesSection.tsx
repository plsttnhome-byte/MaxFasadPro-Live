"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { ArrowRight, Key, PaintRoller, Ruler, Thermometer } from "@phosphor-icons/react";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

const SERVICES = [
  {
    icon: Thermometer,
    title: "Утеплення фасадів",
    text: "Пінопласт, мінеральна вата, графіт. Підбір системи під ваш будинок.",
  },
  {
    icon: PaintRoller,
    title: "Декоративна штукатурка",
    text: "Короїд, баранець, мозаїка. Різні фактури та кольори.",
  },
  {
    icon: Ruler,
    title: "Архітектурний декор",
    text: "Молдинги, карнизи, відноси та інші фасадні елементи будь-якої складності.",
  },
  {
    icon: Key,
    title: "Роботи під ключ",
    text: "Від замірів до фарбування. Один відповідальний, одна точка контакту.",
  },
];

export default function ServicesSection() {
  const viewportMargin = useResponsiveViewportMargin(120, 60);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0, margin: viewportMargin });

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0, margin: viewportMargin });

  return (
    <section id="services" className="relative z-10 scroll-mt-[65px] pb-8 pt-5 text-paper sm:scroll-mt-24 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <div className="flex flex-wrap items-center justify-between gap-4" suppressHydrationWarning>
          <h2
            ref={headingRef}
            className={`text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight transition-[opacity,translate] duration-300 ease-out sm:text-4xl sm:duration-700 lg:text-5xl ${
              headingInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8 sm:-translate-x-16"
            }`}
          >
            Наші <span className="text-orange">послуги</span>
          </h2>

          <a
            href="#additional-services"
            className="hidden w-fit items-center gap-1.5 rounded-full border border-orange/30 bg-orange/5 px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out hover:border-orange/60 hover:bg-orange/10 sm:inline-flex"
          >
            Додаткові послуги
            <ArrowRight size={14} weight="bold" />
          </a>
        </div>

        <div
          ref={gridRef}
          className="mt-4 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          suppressHydrationWarning
        >
          {SERVICES.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              style={{ transitionDelay: gridInView ? `${i * 40}ms` : "0ms" }}
              className={`transform-gpu border border-paper/10 bg-[#161616]/80 p-5 shadow-soft backdrop-blur-md transition-[opacity,transform,translate,border-color] duration-[250ms] ease-out hover:scale-[1.02] hover:border-orange/40 sm:p-6 sm:duration-700 ${
                gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 sm:translate-y-16"
              }`}
              suppressHydrationWarning
            >
              <div className="flex h-11 w-11 items-center justify-center border border-orange/50 text-orange" suppressHydrationWarning>
                <Icon size={22} weight="bold" />
              </div>
              <h3 className="mt-5 text-base font-extrabold uppercase tracking-tight sm:text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-paper-muted">{text}</p>
            </div>
          ))}
        </div>

        <a
          href="#additional-services"
          className="mt-6 flex h-11 w-full items-center justify-center gap-1.5 rounded-full border border-orange/30 bg-orange/5 text-xs font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out sm:hidden"
        >
          Додаткові послуги
          <ArrowRight size={14} weight="bold" />
        </a>
      </div>
    </section>
  );
}
