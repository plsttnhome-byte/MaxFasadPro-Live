"use client";

import { useState } from "react";
import { Minus, Plus } from "@phosphor-icons/react";

const FAQ_ITEMS = [
  {
    q: "Скільки висихає штукатурка?",
    a: "BARANEK (акрилова й силіконова) — повне висихання 3 тижні. QUARTS GRUNT і MFP STONE висихають швидше — за 24 години.",
  },
  {
    q: "Чи вигорає штукатурка від сонця?",
    a: "Ні. І акрилова, і силіконова BARANEK не вигорають і не тьмяніють на сонці. Силіконова додатково стійкіша до кислот, лугів і промислових газів.",
  },
  {
    q: "Яка різниця між акриловою та силіконовою BARANEK?",
    a: "Технологія нанесення й фактура однакові. Силіконова версія витриваліша до UV, кислот, лугів і промислових газів — тому краще підходить для складних фасадних умов; акрилова — економічніший варіант для типових об'єктів.",
  },
  {
    q: "Скільки матеріалу потрібно на мій будинок?",
    a: "Залежить від товщини нанесення та фракції наповнювача — орієнтир у таблиці витрат вище. Для точного розрахунку під ваш об'єкт зателефонуйте нам або залиште заявку.",
  },
];

export default function ShopFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-ink pt-[88px] pb-16 sm:pb-20 lg:pb-24 lg:pt-[80px]">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <h2 className="text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-3xl lg:text-4xl">
          Часто <span className="text-orange">питають</span>
        </h2>

        <div className="mt-8 flex flex-col gap-3">
          {FAQ_ITEMS.map((faqItem, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faqItem.q}
                className="border border-paper/15 bg-ink-elevated transition-colors duration-300 ease-out hover:border-orange/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                >
                  <span className="text-sm font-bold uppercase tracking-tight text-paper sm:text-base">
                    {faqItem.q}
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-paper/20 text-paper">
                    {isOpen ? <Minus size={16} weight="bold" /> : <Plus size={16} weight="bold" />}
                  </span>
                </button>
                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="px-4 pb-4 pr-12 text-xs leading-[1.6] text-paper-muted sm:px-5 sm:pb-5 sm:text-sm">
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
