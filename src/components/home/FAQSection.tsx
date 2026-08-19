"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { Minus, Plus } from "@phosphor-icons/react";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

const FAQ_ITEMS = [
  {
    q: "Навіщо потрібне утеплення фасаду?",
    a: "Неутеплений фасад втрачає до третини тепла будинку взимку. Утеплення фасадів (ціна в Житомирі стартує від 1500 ₴/м²) знижує рахунки за опалення, прибирає холодні стіни та цвіль усередині приміщень.",
  },
  {
    q: "Які матеріали використовуються для утеплення?",
    a: "Пінопласт, графітний пінопласт (NeoPor) та мінеральна вата. Матеріал підбираємо під тип стін, бюджет і вимоги до пожежної безпеки.",
  },
  {
    q: "Як проходить утеплення будинків?",
    a: "Виїжджаємо на замір, готуємо точний розрахунок з фіксованою ціною, монтуємо систему власною бригадою за 5-7 днів і здаємо об'єкт із гарантією.",
  },
  {
    q: "Утеплення квартир у Житомирі: чи варто інвестувати?",
    a: "Так, особливо для кутових та верхніх поверхів. Утеплення фасаду квартири знижує тепловтрати й окупається економією на опаленні за кілька сезонів.",
  },
  {
    q: "Типові помилки при утепленні та як ми їх уникаємо",
    a: "Інші підрядники економлять на дюбелях, недбало армують сітку та залишають містки холоду на стиках плит утеплювача. Ми монтуємо суворо за технологією виробника: правильна дюбелізація, суцільне армування та герметичні стики — це гарантує нульові тепловтрати і довговічність фасаду.",
  },
  {
    q: "На скільки років вистачить утеплення?",
    a: "Пінопласт служить 50+ років, графітний пінопласт 70+ років, мінеральна вата 50-80 років за умови правильного монтажу та догляду.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const viewportMargin = useResponsiveViewportMargin(120, 60);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0, margin: viewportMargin });

  return (
    <section id="faq" className="scroll-mt-[65px] bg-paper py-8 text-ink sm:scroll-mt-24 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-4 md:px-8" suppressHydrationWarning>
        <h2
          ref={headingRef}
          className={`text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight transition-[opacity,translate] duration-300 ease-out sm:text-4xl sm:duration-700 lg:text-5xl ${
            headingInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8 sm:-translate-x-16"
          }`}
        >
          Питання & <span className="text-orange">відповіді</span>
        </h2>

        <div className="mt-10 flex flex-col gap-3" suppressHydrationWarning>
          {FAQ_ITEMS.map((faqItem, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faqItem.q}
                className="border border-ink/12 bg-paper shadow-soft transition-colors duration-300 ease-out hover:border-orange/40"
                suppressHydrationWarning
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                >
                  <span className="text-sm font-bold uppercase tracking-tight sm:text-lg">
                    {faqItem.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-ink/20 text-ink">
                    {isOpen ? <Minus size={16} weight="bold" /> : <Plus size={16} weight="bold" />}
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out-strong ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                  suppressHydrationWarning
                >
                  <div className="min-h-0" suppressHydrationWarning>
                    <p className="px-4 pb-4 pr-12 text-xs leading-[1.6] text-ink-muted sm:px-5 sm:pb-5 sm:text-sm">
                      {faqItem.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
