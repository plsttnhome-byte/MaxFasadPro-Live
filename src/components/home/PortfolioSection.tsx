"use client";

import { useRef } from "react";
import Image from "next/image";
import { useInView } from "motion/react";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

const PROJECTS = [
  { src: "/portfolio/work-01.webp", title: "Багатоквартирний будинок, Житомир" },
  { src: "/portfolio/work-02.webp", title: "Приватний будинок, Житомирська обл." },
  { src: "/portfolio/work-03.webp", title: "Приватний будинок, Житомир" },
  { src: "/portfolio/work-04.webp", title: "Багатоквартирний будинок, Житомир" },
  { src: "/portfolio/work-05.webp", title: "Багатоквартирний будинок, Житомирська обл." },
  { src: "/portfolio/work-06.webp", title: "Приватний будинок, сучасний проект" },
];

export default function PortfolioSection() {
  const viewportMargin = useResponsiveViewportMargin(120, 0);

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0, margin: viewportMargin });

  return (
    <section id="portfolio" className="relative z-10 scroll-mt-[65px] py-8 text-paper sm:scroll-mt-24 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <h2 className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
          Наші <span className="text-orange">роботи</span>
        </h2>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
          suppressHydrationWarning
        >
          {PROJECTS.map((project, i) => (
            <div
              key={project.src}
              style={{ transitionDelay: gridInView ? `${i * 80}ms` : "0ms" }}
              className={`group relative h-[200px] overflow-hidden rounded-lg border border-paper/10 bg-[#161616] transition-[opacity,translate,border-color] duration-[400ms] ease-out hover:border-orange/50 sm:aspect-[4/3] sm:h-auto sm:rounded-2xl sm:duration-700 ${
                gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 sm:translate-y-16"
              }`}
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
