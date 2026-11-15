"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "@phosphor-icons/react";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEWS_COUNT,
  GOOGLE_REVIEWS_HREF,
  REVIEWS,
  type Review,
} from "@/lib/reviews";

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function ReviewText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || expanded) return;
    const measure = () => setClamped(el.scrollHeight - el.clientHeight > 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  return (
    <>
      <p
        ref={ref}
        className={`mt-4 text-sm leading-[1.6] text-paper-muted ${expanded ? "" : "line-clamp-5"}`}
      >
        {text}
      </p>
      {(clamped || expanded) && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-2 w-fit text-xs font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out hover:text-[#FF8F4D]"
        >
          {expanded ? "Згорнути" : "Читати повністю"}
        </button>
      )}
    </>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <article
      role="group"
      aria-roledescription="слайд"
      aria-label={`${index + 1} з ${REVIEWS.length}`}
      className="flex min-w-0 shrink-0 basis-[85%] snap-start flex-col border border-paper/10 bg-[#161616]/80 p-5 shadow-soft transition-colors duration-300 ease-out hover:border-orange/40 sm:basis-[calc((100%-1rem)/2)] sm:p-6 lg:basis-[calc((100%-2rem)/3)]"
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-orange/50 text-base font-extrabold uppercase text-orange"
        >
          {review.name.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-extrabold uppercase tracking-tight text-paper">
            {review.name}
          </p>
          <p className="text-xs text-paper-muted">{review.date}</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-paper-muted">
          <GoogleMark />
          Google
        </span>
      </div>

      <div className="mt-4 flex gap-0.5 text-orange" role="img" aria-label="5 зірок з 5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} weight="fill" />
        ))}
      </div>

      <ReviewText text={review.text} />
    </article>
  );
}

export default function ReviewsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const [view, setView] = useState({ first: 0, visible: 1, canPrev: false, canNext: true });

  const measure = useCallback(() => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstCard) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.offsetWidth + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setView({
      first: Math.min(REVIEWS.length - 1, Math.round(track.scrollLeft / step)),
      visible: Math.max(1, Math.round((track.clientWidth + gap) / step)),
      canPrev: track.scrollLeft > 4,
      canNext: track.scrollLeft < maxScroll - 4,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [measure]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstCard) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = firstCard.offsetWidth + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: Math.max(0, Math.min(maxScroll, index * step)),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, []);

  const go = (direction: 1 | -1) => scrollToIndex(view.first + direction);

  const rangeEnd = Math.min(REVIEWS.length, view.first + view.visible);

  return (
    <section
      id="reviews"
      className="relative z-10 scroll-mt-[65px] py-8 text-paper sm:scroll-mt-24 sm:py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              Відгуки <span className="text-orange">клієнтів</span>
            </h2>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-paper-muted">
              <span className="flex items-center gap-1 font-bold text-paper">
                {GOOGLE_RATING}
                <Star size={14} weight="fill" className="text-orange" />
              </span>
              <span>· {GOOGLE_REVIEWS_COUNT} відгуки на Google</span>
              <a
                href={GOOGLE_REVIEWS_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out hover:text-[#FF8F4D]"
              >
                Усі відгуки
                <ArrowRight size={12} weight="bold" />
              </a>
            </p>
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <span className="text-xs font-semibold tabular-nums text-paper-muted" aria-live="polite">
              {view.first + 1}–{rangeEnd} з {REVIEWS.length}
            </span>
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={!view.canPrev}
              aria-label="Попередній відгук"
              className="flex h-10 w-10 items-center justify-center border border-paper/20 text-paper transition-colors duration-300 ease-out hover:border-orange hover:text-orange disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-paper/20 disabled:hover:text-paper"
            >
              <ArrowLeft size={18} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={!view.canNext}
              aria-label="Наступний відгук"
              className="flex h-10 w-10 items-center justify-center border border-paper/20 text-paper transition-colors duration-300 ease-out hover:border-orange hover:text-orange disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-paper/20 disabled:hover:text-paper"
            >
              <ArrowRight size={18} weight="bold" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-roledescription="карусель"
          aria-label="Відгуки клієнтів"
          tabIndex={0}
          onScroll={() => {
            cancelAnimationFrame(frameRef.current);
            frameRef.current = requestAnimationFrame(measure);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(-1);
            }
          }}
          className="mt-6 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto overscroll-x-contain outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-orange/50 sm:mt-8 [&::-webkit-scrollbar]:hidden"
        >
          {REVIEWS.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i} />
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2 sm:hidden" aria-hidden="true">
          {REVIEWS.map((review, i) => (
            <button
              key={review.name}
              type="button"
              tabIndex={-1}
              onClick={() => scrollToIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ease-out ${
                i === view.first ? "w-5 bg-orange" : "w-2 bg-paper/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
