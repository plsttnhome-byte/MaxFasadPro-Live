"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, type Variants } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { PRODUCTS } from "@/lib/shop";
import { formatUAH } from "@/lib/pricing";
import { saveScrollPosition } from "@/lib/shopScroll";
import ShopScrollRestore from "./ShopScrollRestore";

const SCROLL_KEY = "contractor:scrollY";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function ContractorCatalogGrid() {
  const router = useRouter();

  function goToProduct(slug: string) {
    saveScrollPosition(SCROLL_KEY);
    router.push(`/max-contractor-catalog-2024xyz/${slug}`);
  }

  return (
    <div className="min-h-screen bg-ink px-4 pb-16 pt-8 md:px-8 lg:pt-10">
      <ShopScrollRestore storageKey={SCROLL_KEY} />
      <div className="mx-auto max-w-7xl">
        <h1 className="text-lg font-bold uppercase tracking-wide text-paper">Каталог</h1>

        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PRODUCTS.map((product) => (
            <motion.article
              key={product.slug}
              variants={item}
              role="link"
              tabIndex={0}
              onClick={() => goToProduct(product.slug)}
              onKeyDown={(e) => {
                if (e.key === "Enter") goToProduct(product.slug);
              }}
              className="flex h-full cursor-pointer flex-col rounded-sm border border-orange bg-ink-elevated p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-[#FF8F4D] hover:shadow-[0_8px_24px_rgba(255,122,51,0.08)]"
            >
              {product.photo ? (
                <div className="relative h-40 w-full overflow-hidden rounded-sm bg-[#fdfdfd]">
                  <Image
                    src={product.photo}
                    alt={product.name}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-3"
                  />
                </div>
              ) : (
                <div
                  className="h-40 w-full rounded-sm"
                  style={{
                    background: `linear-gradient(135deg, ${product.swatchGradient[0]}, ${product.swatchGradient[1]})`,
                  }}
                />
              )}

              <h3 className="mt-5 text-lg font-extrabold uppercase leading-tight tracking-tight text-paper">
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-paper-muted">
                Фасування: {product.unit}
              </p>

              <p className="mt-4 font-mono text-2xl font-bold text-orange">
                {formatUAH(product.priceWholesale)} ₴
                <span className="ml-1 text-xs font-semibold text-paper-muted">
                  від {product.wholesaleMinQty} {product.wholesaleUnit}
                </span>
              </p>

              <Link
                href={`/max-contractor-catalog-2024xyz/${product.slug}`}
                onClick={(e) => {
                  e.stopPropagation();
                  saveScrollPosition(SCROLL_KEY);
                }}
                className="mt-4 flex h-11 w-full items-center justify-center gap-1.5 rounded-sm bg-orange px-2 text-xs font-extrabold uppercase tracking-wide text-ink transition-colors duration-300 ease-out hover:brightness-110"
              >
                Детальніше
                <ArrowRight size={14} weight="bold" />
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
