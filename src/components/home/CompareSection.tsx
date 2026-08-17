"use client";

import { motion } from "motion/react";
import CompareSlider from "./CompareSlider";

export default function CompareSection() {
  return (
    <section className="border-t border-border bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">
            Порівняйте якість матеріалів
          </h2>
          <p className="mt-3 text-text-muted">
            Потягніть повзунок, щоб побачити фасад до та після утеплення.
            Результат за 7 днів.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-10 max-w-4xl"
        >
          <CompareSlider
            beforeSrc="https://picsum.photos/seed/maxfasadpro-house-before/1200/750"
            afterSrc="https://picsum.photos/seed/maxfasadpro-house-after/1200/750"
            beforeLabel="До"
            afterLabel="Після"
          />
        </motion.div>
      </div>
    </section>
  );
}
