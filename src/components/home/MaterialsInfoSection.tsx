"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { useInView } from "motion/react";
import { MATERIALS, SELECT_MATERIAL_EVENT, type MaterialId } from "@/lib/pricing";
import { MATERIAL_IMAGES } from "@/lib/assets";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

interface Fact {
  title: string;
  text: string;
}

const DISPLAY_NAME: Record<MaterialId, string> = {
  graphite: "Графіт",
  styrofoam: "Пінопласт",
  mineralWool: "Мінеральна вата",
};

const CARD_META: Record<MaterialId, { facts: Fact[] }> = {
  graphite: {
    facts: [
      {
        title: "Висока теплоізоляція",
        text: "Зберігає на 20% більше тепла порівняно зі звичайним пінопластом.",
      },
      {
        title: "Тонший шар",
        text: "Економить простір без зайвого навантаження на конструкцію.",
      },
      {
        title: "Стійкість до деформацій",
        text: "Стабільна форма при перепадах температур.",
      },
    ],
  },
  styrofoam: {
    facts: [
      {
        title: "Доступна ціна",
        text: "Найекономічніший варіант утеплення під ключ.",
      },
      {
        title: "Легкість монтажу",
        text: "Не навантажує фундамент і швидко встановлюється.",
      },
      {
        title: "Нульове водопоглинання",
        text: "Зберігає ізоляційні властивості у сиру погоду.",
      },
    ],
  },
  mineralWool: {
    facts: [
      {
        title: "Абсолютна негорючість",
        text: "Витримує понад 1000°C і не горить.",
      },
      {
        title: "Дихаючий фасад",
        text: "Запобігає появі цвілі та грибка.",
      },
      {
        title: "Висока звукоізоляція",
        text: "Гасить зовнішні шуми для затишку в будинку.",
      },
    ],
  },
};

const MOBILE_POINTS: Record<MaterialId, string[]> = {
  styrofoam: ["Найекономічніший варіант", "Легкий монтаж", "Не боїться вологи"],
  graphite: ["Зберігає 20% більше тепла", "Тонший шар", "Стійкість до деформацій"],
  mineralWool: ["Не горить (1000°С)", "Дихаючий фасад", "Звукоізоляція"],
};

const DISPLAY_ORDER: MaterialId[] = ["styrofoam", "graphite", "mineralWool"];

export default function MaterialsInfoSection() {
  const orderedMaterials = DISPLAY_ORDER.map((id) => MATERIALS.find((m) => m.id === id)!);
  const viewportMargin = useResponsiveViewportMargin(120, 60);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0, margin: viewportMargin });

  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, amount: 0, margin: viewportMargin });

  return (
    <section id="materials" className="relative z-10 scroll-mt-[65px] py-8 text-paper sm:scroll-mt-24 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8" suppressHydrationWarning>
        <h2
          ref={headingRef}
          className={`text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight transition-[opacity,translate] duration-300 ease-out sm:text-4xl sm:duration-700 lg:text-5xl ${
            headingInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8 sm:-translate-x-16"
          }`}
        >
          Три матеріали. <span className="text-orange">Один результат.</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-[1.5] text-paper-muted">
          Утеплення фасаду приватного будинку ціна залежить від матеріалу і
          товщини. Порівняйте варіанти нижче.
        </p>

        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          suppressHydrationWarning
        >
          {orderedMaterials.map((material, i) => {
            const meta = CARD_META[material.id];
            return (
              <div
                key={material.id}
                style={{ transitionDelay: gridInView ? `${i * 100}ms` : "0ms" }}
                className={`flex h-full flex-col border border-paper/15 bg-ink-elevated text-paper shadow-soft transition-[opacity,translate,border-color] duration-[450ms] ease-out hover:border-orange/30 sm:duration-700 ${
                  gridInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 sm:translate-y-16"
                }`}
                suppressHydrationWarning
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-paper/10 bg-ink" suppressHydrationWarning>
                  <div className="absolute inset-4 overflow-hidden rounded-lg bg-white sm:inset-6 sm:rounded-xl" suppressHydrationWarning>
                    <Image
                      src={MATERIAL_IMAGES[material.id]}
                      alt={material.name}
                      fill
                      sizes="360px"
                      className="transform-gpu object-contain p-3 transition-transform duration-500 ease-out hover:scale-105 sm:p-5"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4" suppressHydrationWarning>
                  <div suppressHydrationWarning>
                    <h3 className="text-base font-extrabold uppercase leading-tight tracking-tight sm:text-xl">
                      {DISPLAY_NAME[material.id]}
                    </h3>

                    <div className="mt-2 flex flex-col gap-1.5 text-xs text-paper-muted sm:hidden" suppressHydrationWarning>
                      {MOBILE_POINTS[material.id].map((point) => (
                        <div key={point} className="flex items-center gap-2" suppressHydrationWarning>
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange" />
                          {point}
                        </div>
                      ))}
                    </div>

                    <ul className="mt-3 hidden flex-col gap-2.5 sm:flex">
                      {meta.facts.map((fact) => (
                        <li key={fact.title}>
                          <span className="text-sm font-bold text-orange">{fact.title}:</span>{" "}
                          <span className="text-xs leading-[1.4] text-paper-muted sm:text-sm">
                            {fact.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#calculator"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.dispatchEvent(
                        new CustomEvent(SELECT_MATERIAL_EVENT, { detail: material.id })
                      );
                      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
                      if (isDesktop) {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else {
                        document
                          .getElementById("calculator")
                          ?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-orange text-sm font-extrabold uppercase tracking-wide text-ink transition-colors duration-300 ease-out sm:h-auto sm:w-fit sm:justify-start sm:bg-transparent sm:text-base sm:text-orange sm:drop-shadow-[0_0_10px_rgba(255,122,51,0.35)] sm:hover:text-[#FF9A5C]"
                  >
                    Дізнатися вартість
                    <ArrowRight size={16} weight="bold" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
