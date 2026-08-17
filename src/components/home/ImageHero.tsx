"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { HERO_BUILDING_SRC } from "@/lib/assets";
import { SITE } from "@/lib/constants";

const STATS = [
  { value: `${SITE.yearsExperience} років`, label: "досвіду" },
  { value: SITE.projectsCompleted, label: "об'єктів" },
  { value: `${SITE.warrantyYears} років`, label: "гарантії" },
];

export default function ImageHero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-ink">
      <Image
        src={HERO_BUILDING_SRC}
        alt="Фасад будинку"
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ filter: "grayscale(0.25) contrast(1.1) brightness(0.65)" }}
      />
      <div className="absolute inset-0 bg-ink/60" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-32 md:px-8 md:pb-20"
      >
        <span className="inline-block border-2 border-orange px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide text-orange">
          Утеплення фасадів з {SITE.foundedYear} року
        </span>

        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-paper sm:text-5xl md:text-6xl">
          Ваш фасад. <span className="text-orange">Наша професія.</span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper-muted md:text-lg">
          Власна бригада, фіксована ціна в розрахунку та гарантія{" "}
          {SITE.warrantyYears} років на всі види фасадних робіт.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#calculator"
            className="border-2 border-ink bg-orange px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-ink shadow-hard transition-transform duration-150 ease-out active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            Безкоштовний прорахунок
          </a>
          <a
            href="#materials"
            className="border-2 border-paper px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide text-paper transition-colors duration-150 ease-out hover:bg-paper hover:text-ink"
          >
            Приклади робіт
          </a>
        </div>

        <div className="mt-10 flex max-w-lg divide-x divide-paper/25 border-t border-paper/25 pt-5">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex-1 px-4 first:pl-0">
              <span className="block font-mono text-xl font-extrabold text-paper md:text-2xl">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-wide text-paper-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
