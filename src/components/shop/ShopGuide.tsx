"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { saveShopScrollPosition } from "@/lib/shopScroll";

const SCENARIOS = [
  {
    question: "Хочу багато кольорів і фактуру",
    answer:
      "BARANEK — акрилова або силіконова декоративна штукатурка з палітрою 720+ кольорів. Акрилова дешевша, силіконова стійкіша до сонця й агресивних середовищ.",
    href: "/shop#catalog",
    product: "Штукатурки акрилова/силіконова BARANEK",
  },
  {
    question: "Хочу натуральний камінь, преміум",
    answer:
      "Штукатурка з натурального мармуру — виготовлена з реального мармурового грануляту без барвників. Природні відтінки, найвища механічна міцність у лінійці.",
    href: "/shop/mfp-stone-natural",
    product: "Штукатурка З Натурального Мармуру",
  },
  {
    question: "Хочу ефект каменю недорого",
    answer:
      "Штукатурка З Декоративного Мармуру MFP STONE — той самий вигляд каменю на штучному гранулаті. Економічніша альтернатива натуральному мармуру за подібною фактурою.",
    href: "/shop/mfp-stone-decorative",
    product: "Штукатурка З Декоративного Мармуру MFP STONE",
  },
];

export default function ShopGuide() {
  return (
    <section id="guide" className="bg-ink pt-[88px] pb-16 sm:pb-20 lg:pb-24 lg:pt-[80px]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="text-2xl font-extrabold uppercase tracking-tight text-paper sm:text-3xl lg:text-4xl">
          Як підібрати <span className="text-orange">матеріал?</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-[1.5] text-paper-muted">
          Оберіть варіант, що найближче описує ваш запит — покажемо, який матеріал підходить.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SCENARIOS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={saveShopScrollPosition}
              className="group flex flex-col border border-paper/15 bg-ink-elevated p-5 transition-colors duration-300 ease-out hover:border-orange/40 sm:p-6"
            >
              <p className="text-sm font-extrabold uppercase leading-tight tracking-tight text-paper sm:text-base">
                {s.question}
              </p>
              <p className="mt-3 flex-1 text-xs leading-[1.6] text-paper-muted sm:text-sm">
                {s.answer}
              </p>
              <span className="mt-4 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-wide text-orange">
                {s.product}
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-orange transition-colors duration-300 ease-out group-hover:bg-orange">
                  <ArrowRight
                    size={12}
                    weight="bold"
                    className="text-orange transition-[transform,color] duration-300 ease-out group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-6 text-xs leading-[1.6] text-paper-muted">
          Незалежно від вибору декоративної штукатурки, під неї потрібен адгезійний ґрунт —{" "}
          <Link
            href="/shop/quarts-grunt"
            onClick={saveShopScrollPosition}
            className="font-semibold text-orange hover:underline"
          >
            Ґрунт Адгезійний Акриловий QUARTS
          </Link>{" "}
          або{" "}
          <Link
            href="/shop/quarts-grunt-silicone"
            onClick={saveShopScrollPosition}
            className="font-semibold text-orange hover:underline"
          >
            Ґрунт Адгезійний Силіконовий QUARTS
          </Link>{" "}
          — під силіконову штукатурку.
        </p>
      </div>
    </section>
  );
}
