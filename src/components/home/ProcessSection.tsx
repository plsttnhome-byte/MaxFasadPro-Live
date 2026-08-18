"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

const STEPS: { n: string; title: string; text: ReactNode }[] = [
  {
    n: "01",
    title: "Заявка та діагностика",
    text: (
      <>
        Виїжджаємо на об&apos;єкт, проводимо діагностику стану стін та{" "}
        <strong className="font-extrabold text-orange">безкоштовно</strong>{" "}
        заміряємо площу.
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

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function ProcessSection() {
  return (
    <section id="process" className="relative z-10 scroll-mt-[65px] overflow-hidden py-8 text-paper sm:scroll-mt-24 sm:py-16 lg:py-20">
      <div className="relative mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <motion.h2
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight text-orange sm:text-4xl lg:text-5xl"
        >
          Як ми працюємо
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          suppressHydrationWarning
        >
          {STEPS.map((step) => (
            <motion.div
              key={step.n}
              variants={item}
              className="transform-gpu border border-paper/10 bg-[#161616]/80 p-5 shadow-soft backdrop-blur-md transition-[transform,border-color] duration-300 ease-out hover:scale-[1.02] hover:border-orange/40 sm:p-6"
              suppressHydrationWarning
            >
              <span className="font-mono text-3xl font-extrabold text-paper-muted">{step.n}</span>
              <div className="mt-3 w-10 border-t-2 border-orange" suppressHydrationWarning />
              <h3 className="mt-4 text-sm font-extrabold uppercase tracking-tight sm:text-lg">{step.title}</h3>
              <p className="mt-2 text-xs leading-[1.6] text-paper-muted sm:text-sm">{step.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
