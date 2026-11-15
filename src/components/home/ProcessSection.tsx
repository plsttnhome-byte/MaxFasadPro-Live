"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { useInView } from "motion/react";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

const STEPS: { n: string; title: string; text: ReactNode }[] = [
  {
    n: "01",
    title: "Заявка та діагностика",
    text: (
      <>
        Виїжджаємо на об&apos;єкт для діагностики та замірів. Консультація і
        замір у межах Житомира{" "}
        <strong className="font-extrabold text-orange">безкоштовні</strong>.
      </>
    ),
  },
  {
    n: "02",
    title: "Проект і розрахунок",
    text: "Підбираємо матеріали під будинок і бюджет, фіксуємо ціну в договорі.",
  },
  {
    n: "03",
    title: "Монтаж",
    text: "Виконуємо монтаж власною бригадою за технологією виробника.",
  },
  {
    n: "04",
    title: "Здача і гарантія",
    text: "Приймання об'єкта та офіційна гарантія 3 роки.",
  },
];

export default function ProcessSection() {
  const viewportMargin = useResponsiveViewportMargin(120, 60);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0, margin: viewportMargin });

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0, margin: viewportMargin });

  return (
    <section id="process" className="relative z-10 scroll-mt-[65px] overflow-hidden py-8 text-paper sm:scroll-mt-24 sm:py-16 lg:py-20">
      <div className="relative mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <h2
          ref={headingRef}
          className={`text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight text-orange transition-[opacity,translate] duration-300 ease-out sm:text-4xl sm:duration-700 lg:text-5xl ${
            headingInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8 sm:-translate-x-16"
          }`}
        >
          Як ми працюємо
        </h2>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          suppressHydrationWarning
        >
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              style={{ transitionDelay: gridInView ? `${i * 80}ms` : "0ms" }}
              className={`transform-gpu border border-paper/10 bg-[#161616]/80 p-5 shadow-soft backdrop-blur-md transition-[opacity,transform,translate,border-color] duration-[400ms] ease-out hover:scale-[1.02] hover:border-orange/40 sm:p-6 sm:duration-700 ${
                gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 sm:translate-y-16"
              }`}
              suppressHydrationWarning
            >
              <span className="font-mono text-3xl font-extrabold text-paper-muted">{step.n}</span>
              <div className="mt-3 w-10 border-t-2 border-orange" suppressHydrationWarning />
              <h3 className="mt-4 text-base font-extrabold uppercase tracking-tight sm:text-lg">{step.title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-paper-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
