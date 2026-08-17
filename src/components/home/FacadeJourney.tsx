"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { FACADE_BASE_SRC, FACADE_TINTS } from "@/lib/assets";
import TintedImage from "@/components/visual/TintedImage";

const PARTICLE_OFFSETS = [-140, -90, -40, 20, 70, 120, -20, 60];

export default function FacadeJourney() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const facadeLayerRef = useRef<HTMLDivElement>(null);
  const facadeBoxRef = useRef<HTMLDivElement>(null);
  const coldRef = useRef<HTMLDivElement>(null);
  const installingRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const particleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const facadeLayer = facadeLayerRef.current;
    const facadeBox = facadeBoxRef.current;
    if (!wrapper || !facadeLayer || !facadeBox) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onToggle: (self) => {
          gsap.to(facadeLayer, { opacity: self.isActive ? 1 : 0, duration: 0.3, overwrite: true });
        },
        onUpdate: (self) => {
          const p = self.progress;
          const stage = Math.min(2, Math.floor(p * 3));
          const t = p * 3 - stage;

          let x: number, y: number, rotation: number;
          if (stage === 0) {
            x = lerp(34, 26, t);
            y = lerp(-22, -14, t);
            rotation = lerp(-8, -3, t);
          } else if (stage === 1) {
            x = lerp(26, -26, t);
            y = lerp(-14, 2, t);
            rotation = lerp(-3, 5, t);
          } else {
            x = lerp(-26, 0, t);
            y = lerp(2, 14, t);
            rotation = lerp(5, 0, t);
          }
          gsap.set(facadeBox, { xPercent: 0, x: `${x}vw`, y: `${y}vh`, rotation });

          let coldOp = 0;
          let installingOp = 0;
          let finishedOp = 0;
          if (stage === 0) {
            coldOp = 1;
          } else if (stage === 1) {
            if (t < 0.5) {
              coldOp = 1 - t / 0.5;
              installingOp = t / 0.5;
            } else {
              installingOp = 1 - (t - 0.5) / 0.5;
              finishedOp = (t - 0.5) / 0.5;
            }
          } else {
            finishedOp = 1;
          }
          if (coldRef.current) gsap.set(coldRef.current, { opacity: coldOp });
          if (installingRef.current) gsap.set(installingRef.current, { opacity: installingOp });
          if (finishedRef.current) gsap.set(finishedRef.current, { opacity: finishedOp });

          particleRefs.current.forEach((el, i) => {
            if (!el) return;
            if (stage === 1) {
              const fall = 1 - t;
              gsap.set(el, {
                opacity: Math.sin(t * Math.PI),
                x: PARTICLE_OFFSETS[i],
                y: -220 * fall,
              });
            } else {
              gsap.set(el, { opacity: 0 });
            }
          });

          if (detailRef.current) {
            const dT = stage === 2 ? t : stage < 2 ? 0 : 1;
            gsap.set(detailRef.current, {
              y: `${lerp(30, 0, dT)}vh`,
              opacity: dT,
            });
          }
        },
      });

      return () => st.kill();
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrapperRef} className="relative bg-paper text-ink">
      <div
        ref={facadeLayerRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 z-40 opacity-0"
      >
        <div
          ref={facadeBoxRef}
          className="absolute left-1/2 top-1/2 h-[280px] w-[220px] -translate-x-1/2 -translate-y-1/2 border-[5px] border-ink bg-ink shadow-hard md:h-[440px] md:w-[340px]"
        >
          <div ref={coldRef} className="absolute inset-0">
            <TintedImage src={FACADE_BASE_SRC} alt="Неутеплений фасад" sizes="340px" {...FACADE_TINTS.cold} />
          </div>
          <div ref={installingRef} className="absolute inset-0 opacity-0">
            <TintedImage
              src={FACADE_BASE_SRC}
              alt="Фасад в процесі утеплення"
              sizes="340px"
              {...FACADE_TINTS.installing}
            />
          </div>
          <div ref={finishedRef} className="absolute inset-0 opacity-0">
            <TintedImage
              src={FACADE_BASE_SRC}
              alt="Утеплений фасад"
              sizes="340px"
              {...FACADE_TINTS.finished}
            />
          </div>
        </div>

        <div
          ref={detailRef}
          className="absolute left-1/2 top-1/2 h-[180px] w-[150px] translate-x-[60%] translate-y-[10%] border-4 border-orange bg-ink shadow-hard-orange opacity-0 md:h-[240px] md:w-[200px] md:translate-x-[85%]"
        >
          <TintedImage
            src={FACADE_BASE_SRC}
            alt="Деталь готового утеплення"
            sizes="200px"
            {...FACADE_TINTS.finished}
          />
        </div>

        {PARTICLE_OFFSETS.map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              particleRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 h-3.5 w-3.5 border-2 border-ink bg-orange opacity-0"
          />
        ))}
      </div>

      <div className="relative z-10 flex min-h-screen items-center px-4 md:px-8">
        <div className="max-w-md">
          <span className="inline-block border-2 border-ink px-2 py-1 font-mono text-xs font-bold">
            01 / 03
          </span>
          <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
            Холодний
            <br />
            бетон.
          </h2>
          <p className="mt-5 text-lg leading-snug text-ink-muted">
            Неутеплений фасад втрачає третину тепла. Ви платите за опалення
            вулиці, а не власного будинку.
          </p>
          <p className="mt-4 font-mono text-sm font-bold uppercase">
            -30% тепла крізь голі стіни щозими
          </p>
        </div>
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-end px-4 md:px-8">
        <div className="max-w-md text-right">
          <span className="inline-block border-2 border-ink px-2 py-1 font-mono text-xs font-bold">
            02 / 03
          </span>
          <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
            Монтаж
            <br />
            триває.
          </h2>
          <p className="mt-5 text-lg leading-snug text-ink-muted">
            Утеплювач, клей, армуюча сітка, дюбелі. Пошарово, за технологією,
            без компромісів.
          </p>
          <p className="mt-4 font-mono text-sm font-bold uppercase">
            7 днів від замірів до фінішної штукатурки
          </p>
        </div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-start px-4 pt-24 text-center md:px-8">
        <div className="max-w-lg">
          <span className="inline-block border-2 border-ink px-2 py-1 font-mono text-xs font-bold">
            03 / 03
          </span>
          <h2 className="mt-4 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
            Готово. І тепло.
          </h2>
          <p className="mt-5 text-lg leading-snug text-ink-muted">
            Стіни тримають тепло, рахунки падають, а фасад виглядає так, як і
            повинен.
          </p>
          <p className="mt-4 font-mono text-sm font-bold uppercase">
            -35% на опаленні з першого сезону · гарантія 10 років
          </p>
        </div>
      </div>
    </section>
  );
}
