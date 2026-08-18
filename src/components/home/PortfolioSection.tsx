"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";

const PROJECTS = [
  { src: "/portfolio/work-01.jpg", title: "Багатоквартирний будинок, Житомир" },
  { src: "/portfolio/work-02.jpg", title: "Приватний будинок, Житомирська обл." },
  { src: "/portfolio/work-03.jpg", title: "Приватний будинок, Житомир" },
  { src: "/portfolio/work-04.jpg", title: "Багатоквартирний будинок, Житомир" },
  { src: "/portfolio/work-05.jpg", title: "Багатоквартирний будинок, Житомирська обл." },
  { src: "/portfolio/work-06.jpg", title: "Приватний будинок, сучасний проект" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="relative z-10 scroll-mt-[65px] py-8 text-paper sm:scroll-mt-24 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <h2 className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
          Наші <span className="text-orange">роботи</span>
        </h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
          suppressHydrationWarning
        >
          {PROJECTS.map((project) => (
            <motion.div
              key={project.src}
              variants={item}
              className="group relative h-[200px] overflow-hidden rounded-lg border border-paper/10 bg-[#161616] transition-colors duration-300 ease-out hover:border-orange/50 sm:aspect-[4/3] sm:h-auto sm:rounded-2xl"
              suppressHydrationWarning
            >
              <Image
                src={project.src}
                alt={project.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="transform-gpu object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                style={{ filter: "brightness(0.9) contrast(1.05) saturate(0.9)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-80 transition-opacity duration-300 ease-out group-hover:opacity-95" suppressHydrationWarning />
              <div className="absolute inset-x-0 bottom-0 p-4" suppressHydrationWarning>
                <p className="text-xs font-bold uppercase tracking-tight text-paper sm:text-sm">
                  {project.title}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
