"use client";

import { motion } from "motion/react";

const STATS = [
  { value: "30-40%", label: "економія на опаленні за перший рік" },
  { value: "+15°C", label: "тепліше в оселі в холодну пору року" },
  { value: "50-80", label: "років служби утеплювального контуру" },
];

export default function ValueSection() {
  return (
    <section className="border-t border-border bg-bg-elevated">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8 md:py-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[52ch] text-lg leading-relaxed text-text sm:text-xl"
        >
          Неутеплений фасад втрачає до третини тепла будинку взимку. Правильний
          теплоізоляційний контур знижує рахунки за опалення, прибирає холодні
          стіни та цвіль, і захищає конструкцію будинку на десятиліття вперед.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {STATS.map((s) => (
            <div key={s.label} className="px-4 py-5 sm:py-0">
              <span className="font-mono text-3xl font-bold tabular-nums text-accent sm:text-4xl">
                {s.value}
              </span>
              <p className="mt-2 text-sm text-text-muted">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
