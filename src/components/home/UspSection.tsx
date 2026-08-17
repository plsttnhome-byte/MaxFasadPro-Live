"use client";

import { motion, type Variants } from "motion/react";
import { ClockCountdown, PhoneCall, ShieldCheck, Thermometer } from "@phosphor-icons/react";

const USPS = [
  {
    icon: Thermometer,
    stat: "+15°C",
    label: "Тепліше в холодну пору завдяки суцільному теплоізоляційному контуру",
  },
  {
    icon: ShieldCheck,
    stat: "10 років",
    label: "Гарантії на якість монтажу та матеріали від MaxFasadPro",
  },
  {
    icon: ClockCountdown,
    stat: "7 днів",
    label: "Типовий термін виконання робіт для приватного будинку",
  },
  {
    icon: PhoneCall,
    stat: "24/7",
    label: "Консультація та виїзд на замір доступні у будь-який час",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function UspSection() {
  return (
    <section className="border-t border-border bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {USPS.map(({ icon: Icon, stat, label }) => (
            <motion.div
              key={stat}
              variants={item}
              className="rounded-xl border border-border bg-bg-elevated p-5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/12 text-accent">
                <Icon size={20} weight="bold" />
              </div>
              <span className="mt-4 block text-2xl font-bold tracking-tight text-text">
                {stat}
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
