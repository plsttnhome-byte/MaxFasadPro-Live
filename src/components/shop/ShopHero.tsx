"use client";

import { motion, type Variants } from "motion/react";
import { ArrowRight, CaretDown, Diamond, PaintBrushBroad, Wrench } from "@phosphor-icons/react";
import { FAMILY_META, getProductsByFamily, type FamilyMeta } from "@/lib/shop";
import AmbientBackground from "@/components/visual/AmbientBackground";

const STATS = ["Європейська якість", "720+ кольорів", "Власне виробництво"];

const MOBILE_CARDS = [
  { icon: "paint" as const, text: "Декоративна штукатурка BARANEK (720+ кольорів)" },
  {
    icon: "diamond" as const,
    text: "Штукатурка з натурального мармуру MFP STONE (10+ варіантів)",
  },
  {
    icon: "diamond" as const,
    text: "Штукатурка з декоративного мармуру MFP STONE (10+ варіантів)",
  },
  { icon: "wrench" as const, text: "Адгезійні ґрунти QUARTS" },
];

const ICONS: Record<FamilyMeta["icon"], typeof PaintBrushBroad> = {
  paint: PaintBrushBroad,
  diamond: Diamond,
  wrench: Wrench,
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function ShopHero() {
  return (
    <section
      id="possibilities"
      className="relative overflow-hidden bg-ink px-5 pt-8 pb-10 sm:px-8 sm:pt-10 sm:pb-16 lg:px-10 lg:pt-16 lg:pb-20"
    >
      <AmbientBackground />
      <div className="relative z-10 mx-auto max-w-[1200px] text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="pb-4 text-4xl font-black uppercase leading-[1.3] tracking-[0.5px] text-paper sm:pb-0 sm:text-5xl sm:font-extrabold sm:leading-[1.2] sm:tracking-tight lg:text-[80px]"
        >
          <span className="sm:hidden">
            <span className="block whitespace-nowrap text-orange">Матеріали</span>
            <span className="block whitespace-nowrap">Для фасадних</span>
            <span className="block whitespace-nowrap">Робіт</span>
          </span>
          <span className="hidden sm:inline">
            <span className="block">
              Повний асортимент <span className="text-orange">матеріалів</span>
            </span>
            <span className="block">для фасадних робіт</span>
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mt-2 flex flex-col gap-3 text-left sm:hidden"
        >
          {MOBILE_CARDS.map(({ icon, text }) => {
            const Icon = ICONS[icon];
            return (
              <a
                key={text}
                href="#catalog"
                className="flex items-start gap-2.5 rounded-md border border-orange bg-ink-elevated px-4 py-3.5 text-[13px] leading-[1.5] text-paper shadow-[0_2px_8px_rgba(255,122,51,0.1)] transition-[background-color,border-color,box-shadow] duration-300 ease-out hover:border-[#FF8F4D] hover:bg-[#252525] hover:shadow-[0_4px_12px_rgba(255,122,51,0.2)]"
              >
                <Icon size={16} weight="bold" className="mt-0.5 w-4 shrink-0 text-orange" />
                <span className="flex-1">{text}</span>
              </a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="mx-auto mt-6 hidden max-w-2xl flex-wrap items-center justify-center gap-3 sm:flex"
        >
          {STATS.map((stat, i) => (
            <span key={stat} className="flex items-center gap-3">
              <span className="text-sm text-paper-muted">{stat}</span>
              {i < STATS.length - 1 && <span className="text-orange">×</span>}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="mt-10 hidden gap-6 text-left sm:grid sm:grid-cols-2 lg:grid-cols-3"
        >
          {FAMILY_META.map(({ family, title, icon }) => {
            const FamilyIcon = ICONS[icon];
            const variants = getProductsByFamily(family);
            return (
              <motion.div
                key={family}
                variants={item}
                className="flex flex-col rounded border border-orange bg-ink-elevated p-7 transition-[border-color,box-shadow] duration-300 ease-out hover:border-[#FF8F4D] hover:shadow-[0_8px_24px_rgba(255,122,51,0.12)]"
              >
                <div className="flex items-center gap-2.5">
                  <FamilyIcon size={24} weight="bold" className="shrink-0 text-orange" />
                  <h3 className="text-base font-extrabold uppercase leading-tight tracking-tight text-paper">
                    {title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-col divide-y divide-paper/10">
                  {variants.map((v) => (
                    <div key={v.slug} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-sm font-bold uppercase tracking-wide text-paper">
                        {v.name}
                      </p>
                      {v.possibilityLines.map((line) => (
                        <p key={line} className="mt-1 text-xs leading-[1.4] text-paper-muted">
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.a
          href="#catalog"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.7 }}
          className="mt-8 mb-5 flex w-full items-center justify-center gap-2 rounded bg-orange px-8 py-3.5 text-base font-extrabold uppercase tracking-wide text-paper transition-[transform,background-color] duration-300 ease-out hover:scale-105 hover:bg-[#FF8F4D] sm:mt-10 sm:mb-0 sm:inline-flex sm:w-auto sm:px-10"
        >
          Переглянути каталог
          <ArrowRight size={18} weight="bold" />
        </motion.a>

        <a
          href="#catalog"
          aria-label="Прогорнути до каталогу"
          className="hidden text-paper-muted/50 transition-colors duration-300 ease-out hover:text-orange sm:mt-4 sm:flex sm:justify-center"
        >
          <CaretDown size={20} weight="bold" className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
