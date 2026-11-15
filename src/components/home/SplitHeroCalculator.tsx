"use client";

import { Fragment, useEffect, useRef } from "react";
import { animate, motion, useInView } from "motion/react";
import { ArrowRight, Star } from "@phosphor-icons/react";
import Calculator from "./Calculator";
import { GOOGLE_RATING, GOOGLE_REVIEWS_COUNT } from "@/lib/reviews";
import { useResponsiveViewportMargin } from "@/hooks/useResponsiveViewportMargin";

const STATS = [
  { target: 8, mobileSuffix: "", desktopSuffix: " років", mobileLabel: "років досвіду", label: "досвіду" },
  { target: 200, mobileSuffix: "+", desktopSuffix: "+", mobileLabel: "об'єктів", label: "об'єктів" },
  { target: 3, mobileSuffix: "", desktopSuffix: " роки", mobileLabel: "роки гарантії", label: "гарантії" },
];

function useCountUp(ref: React.RefObject<HTMLSpanElement | null>, isInView: boolean, target: number, suffix: string) {
  useEffect(() => {
    if (!isInView || !ref.current) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      ref.current.textContent = `${target}${suffix}`;
      return;
    }
    const controls = animate(0, target, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(value) {
        if (ref.current) ref.current.textContent = `${Math.round(value)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [ref, isInView, target, suffix]);
}

function AnimatedStat({
  target,
  mobileSuffix,
  desktopSuffix,
  mobileLabel,
  label,
}: {
  target: number;
  mobileSuffix: string;
  desktopSuffix: string;
  mobileLabel: string;
  label: string;
}) {
  const mobileRef = useRef<HTMLSpanElement>(null);
  const desktopRef = useRef<HTMLSpanElement>(null);
  const viewportMargin = useResponsiveViewportMargin(120, 160);
  const mobileInView = useInView(mobileRef, { once: true, margin: viewportMargin });
  const desktopInView = useInView(desktopRef, { once: true, margin: viewportMargin });

  useCountUp(mobileRef, mobileInView, target, mobileSuffix);
  useCountUp(desktopRef, desktopInView, target, desktopSuffix);

  return (
    <div className="w-full leading-tight" suppressHydrationWarning>
      <div className="flex flex-col items-center justify-center text-center sm:hidden" suppressHydrationWarning>
        <div className="text-xl font-bold leading-none text-orange" suppressHydrationWarning>
          <span ref={mobileRef}>0{mobileSuffix}</span>
        </div>
        <div className="mt-1 text-[11px] uppercase leading-tight tracking-wider text-paper-muted" suppressHydrationWarning>
          {mobileLabel}
        </div>
      </div>
      <div className="hidden flex-col items-center justify-center text-center sm:flex" suppressHydrationWarning>
        <div className="text-xl font-bold leading-none text-orange" suppressHydrationWarning>
          <span ref={desktopRef}>0{desktopSuffix}</span>
        </div>
        <div className="mt-1 text-[11px] uppercase leading-tight tracking-wider text-paper-muted" suppressHydrationWarning>
          {label}
        </div>
      </div>
    </div>
  );
}

export default function SplitHeroCalculator() {
  return (
    <section className="relative overflow-hidden bg-[#111111] lg:min-h-[80vh]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden suppressHydrationWarning>
        <div
          className="absolute right-10 top-6 h-48 w-48 rounded-full bg-orange/20 blur-2xl sm:right-20 sm:top-10 sm:h-96 sm:w-96 sm:blur-3xl"
          style={{ animation: "float-slow 20s ease-in-out infinite" }}
          suppressHydrationWarning
        />
        <div
          className="absolute -bottom-16 -left-20 h-40 w-40 rounded-full bg-orange/15 blur-2xl sm:-bottom-32 sm:-left-40 sm:h-80 sm:w-80 sm:blur-3xl"
          style={{ animation: "float-medium 25s ease-in-out infinite" }}
          suppressHydrationWarning
        />
        <div
          className="absolute left-1/4 top-1/2 h-36 w-36 rounded-full bg-orange/10 blur-2xl sm:h-72 sm:w-72 sm:blur-3xl"
          style={{ animation: "float-slow-reverse 30s ease-in-out infinite" }}
          suppressHydrationWarning
        />
        <div
          className="absolute bottom-1/3 right-1/3 h-32 w-32 rounded-full bg-orange/12 blur-2xl sm:h-64 sm:w-64 sm:blur-3xl"
          style={{ animation: "float-medium-reverse 28s ease-in-out infinite" }}
          suppressHydrationWarning
        />
      </div>

      <div
        className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 pb-10 pt-10 sm:px-6 sm:pb-16 sm:pt-10 lg:grid-cols-[55%_45%] lg:gap-12 lg:px-12 lg:pb-24 lg:pt-12"
        suppressHydrationWarning
      >
        <div className="flex flex-col justify-center" suppressHydrationWarning>
          <motion.h1
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mb-5 max-w-2xl text-[26px] font-extrabold uppercase leading-[1.2] tracking-tight text-paper sm:mb-6 sm:text-[34px] md:text-[45px]"
          >
            Утеплення будинків
            <br />
            та квартир
            <br />
            <span className="text-orange">у Житомирі та області</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mb-8 max-w-sm text-sm leading-[1.6] text-paper-muted sm:hidden"
          >
            Професійне утеплення надійними матеріалами з економією{" "}
            <span className="font-bold text-orange">до 30%</span> на{" "}
            опаленні. Власна бригада, фіксована ціна в договорі та гарантія 3
            роки. Працюємо з будинками до{" "}
            <span className="font-bold text-orange">3 поверху</span>.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mb-5 hidden max-w-lg text-[14px] font-semibold uppercase leading-[1.4] text-paper/85 sm:block sm:text-[15px] lg:text-[18px]"
          >
            Професійне оздоблення стін, яке знизить витрати на опаленні до{" "}
            <span className="text-orange font-bold">30%</span> щомісяця
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="mb-8 hidden max-w-md text-[14px] leading-[1.6] text-paper-muted sm:block sm:text-[15px] lg:text-[16px]"
          >
            Власна бригада, фіксована ціна в договорі та офіційна гарантія 3
            роки. Працюємо з приватними будинками, котеджами та квартирами до{" "}
            <span className="font-bold text-orange">3 поверху</span>.
          </motion.p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap" suppressHydrationWarning>
            <a
              href="#contact"
              className="inline-flex h-12 w-full transform-gpu items-center justify-center rounded border-2 border-transparent bg-orange px-8 text-sm font-extrabold uppercase tracking-wide text-ink transition-[transform,filter] duration-300 ease-out hover:scale-105 hover:brightness-90 sm:h-auto sm:w-auto sm:py-4"
            >
              Проконсультуватися
            </a>
            <a
              href="#calculator"
              className="inline-flex h-12 w-full transform-gpu items-center justify-center gap-2 rounded border-2 border-paper/40 px-8 text-sm font-extrabold uppercase tracking-wide text-paper transition-[transform,border-color] duration-300 ease-out hover:scale-105 hover:border-orange sm:hidden"
            >
              Дізнатися ціни
              <ArrowRight size={16} weight="bold" />
            </a>
            <a
              href="#portfolio"
              className="hidden transform-gpu items-center gap-2 rounded border-2 border-paper/40 px-8 py-4 text-sm font-extrabold uppercase tracking-wide text-paper transition-[transform,border-color] duration-300 ease-out hover:scale-105 hover:border-orange sm:inline-flex"
            >
              Приклади робіт
              <ArrowRight size={16} weight="bold" />
            </a>
          </div>

          <a
            href="#faq"
            className="mt-4 hidden w-fit items-center gap-1.5 text-sm font-extrabold uppercase tracking-wide text-orange underline-offset-4 transition-opacity duration-300 ease-out hover:underline hover:opacity-80 sm:inline-flex"
          >
            Поширені запитання клієнтів
            <ArrowRight size={16} weight="bold" />
          </a>

          <div
            className="mt-6 flex w-full items-center gap-3 border-t border-paper/10 pt-6 sm:mt-10 sm:w-auto sm:gap-8"
            suppressHydrationWarning
          >
            {STATS.map((stat, i) => (
              <Fragment key={stat.label}>
                <div
                  className="flex flex-1 flex-col items-center justify-center text-center sm:flex-none sm:flex-row sm:text-left"
                  suppressHydrationWarning
                >
                  <AnimatedStat {...stat} />
                </div>
                {i < STATS.length - 1 && (
                  <div className="h-8 w-px shrink-0 bg-paper/15" aria-hidden suppressHydrationWarning />
                )}
              </Fragment>
            ))}
            <div className="hidden h-8 w-px shrink-0 bg-paper/15 sm:block" aria-hidden suppressHydrationWarning />
            <a
              href="#reviews"
              className="hidden flex-none flex-col items-center justify-center text-center leading-tight transition-opacity duration-300 ease-out hover:opacity-80 sm:flex"
            >
              <span className="flex items-center gap-1 text-xl font-bold leading-none text-orange">
                {GOOGLE_RATING}
                <Star size={16} weight="fill" />
              </span>
              <span className="mt-1 text-[11px] uppercase leading-tight tracking-wider text-paper-muted">
                {GOOGLE_REVIEWS_COUNT} відгуки Google
              </span>
            </a>
          </div>
        </div>

        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          suppressHydrationWarning
        >
          <Calculator />
        </motion.div>
      </div>
    </section>
  );
}
