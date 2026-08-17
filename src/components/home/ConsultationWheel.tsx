"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { SITE } from "@/lib/constants";

const CAPSULES = [
  { id: "paper", angle: 0, color: "var(--color-paper)", border: "var(--color-ink)" },
  { id: "orange", angle: 120, color: "var(--color-orange)", border: "var(--color-ink)" },
  { id: "ink", angle: 240, color: "var(--color-ink)", border: "var(--color-paper)" },
];

export default function ConsultationWheel() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const drumRef = useRef<HTMLDivElement>(null);
  const paperCapsuleRef = useRef<HTMLDivElement>(null);
  const inkCapsuleRef = useRef<HTMLDivElement>(null);
  const orangeCapsuleRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const drum = drumRef.current;
    if (!wrapper || !drum) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setRevealed(true);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "+=220%",
        pin: true,
        scrub: 0.4,
        onLeaveBack: () => setRevealed(false),
        onUpdate: (self) => {
          const p = self.progress;

          if (p < 0.72) {
            const spinP = p / 0.72;
            const eased = 1 - Math.pow(1 - spinP, 3);
            gsap.set(drum, { rotation: eased * 620, opacity: 1 });
            [paperCapsuleRef, inkCapsuleRef].forEach((ref) => {
              if (ref.current) gsap.set(ref.current, { opacity: 1, scale: 1 });
            });
            if (orangeCapsuleRef.current) {
              gsap.set(orangeCapsuleRef.current, { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 });
            }
            if (p < 0.71) setRevealed(false);
          } else {
            const dropP = Math.min(1, (p - 0.72) / 0.28);
            [paperCapsuleRef, inkCapsuleRef].forEach((ref) => {
              if (ref.current) gsap.set(ref.current, { opacity: 1 - dropP, scale: 1 - dropP * 0.4 });
            });
            if (orangeCapsuleRef.current) {
              gsap.set(orangeCapsuleRef.current, {
                y: dropP * 160,
                scale: 1 + dropP * 0.6,
                rotate: dropP * 8,
              });
            }
            if (dropP >= 0.85) setRevealed(true);
          }
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className={`relative h-screen overflow-hidden transition-colors duration-500 ${
        revealed ? "bg-orange" : "bg-ink"
      } text-paper`}
    >
      <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 md:px-8">
        {!revealed && (
          <>
            <span className="border-2 border-paper px-2 py-1 font-mono text-xs font-bold uppercase">
              Крутіть далі
            </span>
            <h2 className="mt-6 text-center text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">
              Один дзвінок.
              <br />
              Один результат.
            </h2>

            <div className="relative mt-10 h-[280px] w-[280px] md:h-[360px] md:w-[360px]">
              <div ref={drumRef} className="absolute inset-0">
                {CAPSULES.map((capsule) => (
                  <div
                    key={capsule.id}
                    ref={
                      capsule.id === "paper"
                        ? paperCapsuleRef
                        : capsule.id === "orange"
                          ? orangeCapsuleRef
                          : inkCapsuleRef
                    }
                    className="absolute left-1/2 top-1/2 h-16 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] md:h-20 md:w-36"
                    style={{
                      background: capsule.color,
                      borderColor: capsule.border,
                      transform: `rotate(${capsule.angle}deg) translateY(-120px)`,
                    }}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {revealed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-md text-center text-ink"
          >
            <span className="inline-block border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase">
              Капсула розкрита
            </span>
            <h2 className="mt-5 text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-5xl">
              Безкоштовний
              <br />
              виїзд на замір
            </h2>
            <p className="mt-3 text-sm font-semibold text-ink/80">
              Залиште номер, і ми зателефонуємо протягом дня.
            </p>

            {submitted ? (
              <p className="mt-8 border-[3px] border-ink bg-paper px-5 py-6 font-bold uppercase">
                Прийнято. Ми зателефонуємо найближчим часом.
              </p>
            ) : (
              <form
                className="mt-8 flex flex-col gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <input
                  type="tel"
                  required
                  placeholder="Ваш номер телефону"
                  className="border-[3px] border-ink bg-paper px-4 py-3 font-semibold text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email (необов'язково)"
                  className="border-[3px] border-ink bg-paper px-4 py-3 font-semibold text-ink placeholder:text-ink-muted focus:outline-none"
                />
                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="mt-1 border-[3px] border-ink bg-ink px-5 py-3.5 font-extrabold uppercase tracking-wide text-paper shadow-hard"
                >
                  Отримати замір
                </motion.button>
                <a
                  href={SITE.phoneHref}
                  className="mt-1 text-sm font-bold uppercase tracking-wide text-ink underline underline-offset-4"
                >
                  Або дзвоніть: {SITE.phoneDisplay}
                </a>
              </form>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
