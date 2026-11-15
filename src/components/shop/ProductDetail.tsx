"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle } from "@phosphor-icons/react";
import { formatUAH } from "@/lib/pricing";
import type { Product } from "@/lib/shop";
import Modal from "./Modal";
import OrderModal from "./OrderModal";

interface ProductDetailProps {
  product: Product;
  hideOrderButton?: boolean;
  showWholesalePrice?: boolean;
  backHref?: string;
}

const COLLAPSED_COLOR_COUNT = 8;

export default function ProductDetail({
  product,
  hideOrderButton = false,
  showWholesalePrice = false,
  backHref = "/shop",
}: ProductDetailProps) {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const [colorsExpanded, setColorsExpanded] = useState(false);
  const [lightboxCode, setLightboxCode] = useState<string | null>(null);
  const colorsToggleRef = useRef<HTMLButtonElement>(null);

  // Clicking a catalog card near the bottom of a long /shop or
  // /max-contractor-catalog-2024xyz grid could land here already scrolled
  // partway down: the Lenis resync effect in SmoothScrollProvider just
  // adopts whatever window.scrollY happens to be right after navigation
  // instead of resetting it, so if the browser didn't already reset
  // scroll to 0 (long source page, mobile in particular) the product
  // page opens mid-page instead of at the top. Forcing it here — a
  // couple of follow-up passes included, in case something else nudges
  // it again a moment later — makes every entry point land at the top
  // regardless of where on the grid it was clicked from.
  useEffect(() => {
    window.scrollTo(0, 0);
    const t1 = window.setTimeout(() => window.scrollTo(0, 0), 60);
    const t2 = window.setTimeout(() => window.scrollTo(0, 0), 200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [product.slug]);

  const toggleColorsExpanded = () => {
    const wasExpanded = colorsExpanded;

    if (wasExpanded) {
      // Collapsing after scrolling through 20-30+ swatches would leave
      // the user staring at whatever text now sits below the
      // much-shorter grid, with no view of the (now 8-item) palette at
      // all — so jump back to the top of the palette section instead of
      // trying to hold the scroll position steady. "instant" (not
      // "smooth") is deliberate: this site's Lenis instance plus the
      // global `scroll-smooth` CSS class fight over a native smooth
      // scrollIntoView and badly overshoot the target.
      setColorsExpanded(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document
            .getElementById("color-palette-section")
            ?.scrollIntoView({ behavior: "instant", block: "start" });
        });
      });
      return;
    }

    // Expanding only ever adds swatches below the fold, so nothing above
    // the toggle button ever needs to move — but measure and correct
    // anyway (a few passes, to also catch residual touch-fling momentum
    // on phones) in case anything else on the page shifts at the same
    // time.
    const beforeTop = colorsToggleRef.current?.getBoundingClientRect().top ?? 0;
    setColorsExpanded(true);

    const correct = () => {
      const afterTop = colorsToggleRef.current?.getBoundingClientRect().top ?? 0;
      const shift = afterTop - beforeTop;
      if (shift !== 0) {
        window.scrollBy(0, shift);
      }
    };

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        correct();
        window.setTimeout(correct, 60);
        window.setTimeout(correct, 200);
      });
    });
  };

  return (
    <div className="bg-ink">
      <div className="mx-auto max-w-4xl px-4 py-10 md:px-8 lg:py-16">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-paper-muted transition-colors duration-300 ease-out hover:text-orange"
        >
          <ArrowLeft size={14} weight="bold" />
          Назад до каталогу
        </Link>

        {product.photo ? (
          <div className="relative mt-6 h-56 w-full overflow-hidden rounded-sm bg-[#fdfdfd] sm:h-64">
            <Image
              src={product.photo}
              alt={product.name}
              fill
              sizes="(min-width: 768px) 896px, 100vw"
              className="object-contain p-6"
              priority
            />
          </div>
        ) : (
          <div
            className="mt-6 h-40 w-full rounded-sm"
            style={{
              background: `linear-gradient(135deg, ${product.swatchGradient[0]}, ${product.swatchGradient[1]})`,
            }}
          />
        )}

        <div className="mt-6 border-b border-paper/15 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
            {product.familyLabel}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold uppercase leading-tight tracking-tight text-paper sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-1 text-base font-semibold text-paper-muted sm:text-lg">
            Фасування: {product.unit}
          </p>
          <p className="mt-2 text-sm text-paper-muted">{product.subcategory}</p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {showWholesalePrice ? (
              <p className="font-mono text-3xl font-bold text-orange">
                {formatUAH(product.priceWholesale)} ₴
                <span className="ml-1 text-sm font-semibold text-paper-muted">(опт)</span>
              </p>
            ) : (
              <p className="font-mono text-3xl font-bold text-orange">
                {formatUAH(product.priceRetail)} ₴
                <span className="ml-1 text-sm font-semibold text-paper-muted">(роздріб)</span>
              </p>
            )}
            {!hideOrderButton && (
              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-orange px-6 text-sm font-extrabold uppercase tracking-wide text-ink transition-transform duration-300 ease-out hover:scale-[1.02] sm:flex-none"
              >
                Замовити
                <ArrowRight size={16} weight="bold" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {product.description.map((paragraph, i) => (
            <p key={i} className="text-sm leading-[1.7] text-paper-muted sm:text-base">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="text-lg font-extrabold uppercase tracking-tight text-paper">
            Характеристики
          </h2>
          <div className="mt-4 overflow-hidden rounded-sm border border-paper/15">
            {product.characteristics.map((c) => (
              <div
                key={c.label}
                className="flex flex-col gap-1 border-b border-paper/15 bg-ink-elevated px-4 py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
                  {c.label}
                </span>
                <span className="text-sm text-paper sm:text-right">{c.value}</span>
              </div>
            ))}
            <div className="flex flex-col gap-1 border-b border-paper/15 bg-ink-elevated px-4 py-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
                Висихання
              </span>
              <span className="text-sm text-paper sm:text-right">{product.dryingTime}</span>
            </div>
          </div>

          {product.consumption && (
            <div className="mt-4 overflow-hidden rounded-sm border border-paper/15">
              {product.consumption.map((row) => (
                <div
                  key={row.thickness}
                  className="flex items-center justify-between border-b border-paper/15 bg-ink-elevated px-4 py-3 last:border-b-0"
                >
                  <span className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
                    Витрата, {row.thickness}
                  </span>
                  <span className="font-mono text-sm font-bold text-paper">{row.amount}</span>
                </div>
              ))}
            </div>
          )}
          {product.consumptionNote && (
            <p className="mt-2 text-xs leading-[1.5] text-paper-muted">
              {product.consumptionNote}
            </p>
          )}
        </div>

        {product.hasColorCatalog && (
          <div className="mt-6 scroll-mt-[80px] sm:scroll-mt-24" id="color-palette-section">
            <h2 className="text-lg font-extrabold uppercase tracking-tight text-paper">
              Варіанти кольору
            </h2>
            <p className="mt-1 text-xs text-paper-muted">{product.colorCatalogNote}</p>

            {product.colorVariants && product.colorVariants.length > 0 && (
              <>
                {product.colorPhotoFolder ? (
                  <>
                    <div className="mt-3 grid grid-cols-2 justify-items-center gap-2.5 sm:grid-cols-4">
                      {(colorsExpanded
                        ? product.colorVariants
                        : product.colorVariants.slice(0, COLLAPSED_COLOR_COUNT)
                      ).map((v) => {
                        const isSelected = selectedCode === v.code;
                        return (
                          <button
                            key={v.code}
                            type="button"
                            onClick={() => {
                              setSelectedCode(isSelected ? null : v.code);
                              setLightboxCode(v.code);
                            }}
                            aria-pressed={isSelected}
                            className={`flex w-full flex-col items-center gap-1.5 rounded-sm border px-2 py-2 transition-[border-color,background-color] duration-300 ease-out ${
                              isSelected
                                ? "border-orange bg-orange/10"
                                : "border-paper/20 bg-ink-elevated hover:border-orange/50"
                            }`}
                          >
                            <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-sm border border-paper/10">
                              <Image
                                src={`/colors/${product.colorPhotoFolder}/${v.code}.jpg`}
                                alt={`Зразок кольору ${v.code}`}
                                fill
                                sizes="96px"
                                className="object-cover"
                              />
                            </span>
                            <span
                              className={`shrink-0 font-mono text-xs font-bold uppercase tracking-wide ${
                                isSelected ? "text-orange" : "text-paper-muted"
                              }`}
                            >
                              {v.code}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {product.colorVariants.length > COLLAPSED_COLOR_COUNT && (
                      <button
                        ref={colorsToggleRef}
                        type="button"
                        onClick={toggleColorsExpanded}
                        className="mt-3 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-orange transition-colors duration-300 ease-out hover:text-[#FF8F4D]"
                      >
                        {colorsExpanded
                          ? "Згорнути"
                          : `Переглянути усі ${product.colorVariants.length} варіанти`}
                        <ArrowRight
                          size={12}
                          weight="bold"
                          className={`transition-transform duration-300 ease-out ${
                            colorsExpanded ? "-rotate-90" : "rotate-90"
                          }`}
                        />
                      </button>
                    )}
                  </>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.colorVariants.map((v) => {
                      const isSelected = selectedCode === v.code;
                      return (
                        <button
                          key={v.code}
                          type="button"
                          onClick={() => setSelectedCode(isSelected ? null : v.code)}
                          aria-pressed={isSelected}
                          className={`rounded-sm border px-3 py-2 font-mono text-xs font-bold uppercase tracking-wide transition-[transform,border-color,background-color,color] duration-300 ease-out ${
                            isSelected
                              ? "scale-105 border-orange bg-orange text-ink"
                              : "border-paper/20 bg-ink-elevated text-paper-muted hover:border-orange/50 hover:text-paper"
                          }`}
                        >
                          {v.code}
                        </button>
                      );
                    })}
                  </div>
                )}
                {product.colorVariantsMoreNote && (
                  <p className="mt-3 text-xs text-paper-muted">{product.colorVariantsMoreNote}</p>
                )}
                <div
                  className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out ${
                    selectedCode ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <p className="min-h-0 pt-3 text-xs text-paper-muted">
                    Обраний варіант:{" "}
                    <span className="font-mono font-bold text-orange">{selectedCode}</span> — код
                    підставиться в заявку при замовленні.
                  </p>
                </div>
              </>
            )}

            {!product.colorPhotoFolder && (
              <p className="mt-3 text-[11px] leading-[1.5] text-paper-muted/70">
                Фото зразків додамо найближчим часом. Точний відтінок і фактуру можна побачити на
                фізичному зразку — запитайте під час консультації.
              </p>
            )}
          </div>
        )}

        <div className="mt-6">
          <h2 className="text-lg font-extrabold uppercase tracking-tight text-paper">
            Як наносити
          </h2>
          <ol className="mt-4 flex flex-col gap-3">
            {product.applicationSteps.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-orange/40 font-mono text-xs font-bold text-orange">
                  {i + 1}
                </span>
                <span className="text-sm leading-[1.6] text-paper-muted">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 border border-orange/30 bg-orange/5 p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <CheckCircle size={20} weight="fill" className="text-orange" />
            <p className="text-sm font-extrabold uppercase tracking-wide text-paper">
              Повне забезпечення фасадних робіт
            </p>
          </div>
          <p className="mt-3 text-sm leading-[1.6] text-paper-muted">
            Ми пропонуємо все необхідне для якісного утеплення та оздоблення вашого фасаду:
          </p>
          <ul className="mt-3 flex flex-col gap-1.5 text-sm text-paper-muted">
            <li>• Штукатурка (цей товар)</li>
            <li>• Ґрунти адгезійні</li>
            <li>• Матеріали під роботу</li>
            <li>• Професійне виконання (на замовлення)</li>
          </ul>
          <p className="mt-4 text-sm font-semibold text-paper">
            Запросіть розрахунок вартості повного комплексу робіт!
          </p>
        </div>

        <Link
          href={backHref}
          className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide text-paper-muted transition-colors duration-300 ease-out hover:text-orange"
        >
          <ArrowLeft size={14} weight="bold" />
          Назад до каталогу
        </Link>
      </div>

      {lightboxCode && product.colorPhotoFolder && (
        <Modal onClose={() => setLightboxCode(null)} labelledBy="color-lightbox-title">
          <div className="flex flex-col items-center p-5 sm:p-8">
            <div className="relative h-64 w-64 overflow-hidden rounded-sm border border-paper/15 sm:h-80 sm:w-80">
              <Image
                src={`/colors/${product.colorPhotoFolder}/${lightboxCode}.jpg`}
                alt={`Зразок кольору ${lightboxCode}`}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <p
              id="color-lightbox-title"
              className="mt-4 font-mono text-xl font-bold uppercase tracking-wide text-orange"
            >
              {lightboxCode}
            </p>
          </div>
        </Modal>
      )}

      {orderOpen && (
        <OrderModal
          product={product}
          selectedCode={selectedCode}
          onClose={() => setOrderOpen(false)}
        />
      )}
    </div>
  );
}
