"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, CaretDown, Key, PaintRoller, Ruler, Thermometer } from "@phosphor-icons/react";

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

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
};

export default function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative z-10 scroll-mt-[65px] pb-8 pt-14 text-paper sm:scroll-mt-24 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <div className="mb-3 flex justify-center sm:hidden" aria-hidden suppressHydrationWarning>
          <motion.span
            animate={reduceMotion ? {} : { y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-paper-muted/60"
          >
            <CaretDown size={20} weight="bold" />
          </motion.span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4" suppressHydrationWarning>
          <motion.h2
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl"
          >
            Наші <span className="text-orange">послуги</span>
          </motion.h2>

          <a
            href="#additional-services"
            className="hidden w-fit items-center gap-1.5 rounded-full border border-orange/30 bg-orange/5 px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out hover:border-orange/60 hover:bg-orange/10 sm:inline-flex"
          >
            Додаткові послуги
            <ArrowRight size={14} weight="bold" />
          </a>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0 }}
          variants={container}
          className="mt-4 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          suppressHydrationWarning
        >
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={item}
              className="transform-gpu border border-paper/10 bg-[#161616]/80 p-5 shadow-soft backdrop-blur-md transition-[transform,border-color] duration-300 ease-out hover:scale-[1.02] hover:border-orange/40 sm:p-6"
              suppressHydrationWarning
            >
              <div className="flex h-11 w-11 items-center justify-center border border-orange/50 text-orange" suppressHydrationWarning>
                <Icon size={22} weight="bold" />
              </div>
              <h3 className="mt-5 text-base font-extrabold uppercase tracking-tight sm:text-lg">{title}</h3>
              <p className="mt-2 text-sm leading-[1.6] text-paper-muted">{text}</p>
            </motion.div>
          ))}
        </motion.div>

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
