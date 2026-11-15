"use client";

import Link from "next/link";
import { ArrowRight, Wrench } from "@phosphor-icons/react";

export default function ShopServiceCTA() {
  return (
    <section className="bg-orange px-4 py-5 sm:py-6">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-1.5 text-center">
        <p className="flex items-center gap-2 text-base font-extrabold uppercase tracking-tight text-paper sm:text-lg">
          <Wrench size={18} weight="bold" className="shrink-0" />
          Замовити професійне утеплення
        </p>
        <p className="text-sm font-medium text-paper/90 sm:text-base">
          Матеріали обрали? Доручіть роботу професіоналам!
        </p>
        <Link
          href="/"
          className="mt-1.5 flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-ink px-6 text-sm font-extrabold uppercase tracking-wide text-paper transition-transform duration-300 ease-out hover:scale-[1.02] sm:w-fit"
        >
          Замовити послугу
          <ArrowRight size={16} weight="bold" />
        </Link>
      </div>
    </section>
  );
}
