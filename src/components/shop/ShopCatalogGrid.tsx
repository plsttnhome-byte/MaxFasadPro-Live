"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, type Variants } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import { PRODUCTS, type Product } from "@/lib/shop";
import { formatUAH } from "@/lib/pricing";
import { saveShopScrollPosition } from "@/lib/shopScroll";
import OrderModal from "./OrderModal";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

export default function ShopCatalogGrid() {
  const router = useRouter();
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);

  function goToProduct(slug: string) {
    saveShopScrollPosition();
    router.push(`/shop/${slug}`);
  }

  return (
    <section id="catalog" className="bg-ink-elevated/40 pt-[88px] pb-16 sm:pb-20 lg:pb-24 lg:pt-[80px]">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 className="text-3xl font-extrabold uppercase tracking-tight text-paper sm:text-4xl">
          Каталог <span className="text-orange">товарів</span>
        </h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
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
              <p className="mt-1 text-sm font-bold text-orange">{product.tagline}</p>

              <div className="mt-4 flex flex-col gap-1">
                <p className="font-mono text-2xl font-bold text-orange">
                  {formatUAH(product.priceRetail)} ₴
                  <span className="ml-1 text-xs font-semibold text-paper-muted">(роздріб)</span>
                </p>
              </div>

              <p className="mt-4 text-xs leading-[1.5] text-paper-muted">{product.shortNote}</p>

              <div className="mt-auto flex gap-2 pt-5">
                <Link
                  href={`/shop/${product.slug}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    saveShopScrollPosition();
                  }}
                  className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-sm bg-orange px-2 text-xs font-extrabold uppercase tracking-wide text-ink transition-colors duration-300 ease-out hover:brightness-110"
                >
                  Детальніше
                  <ArrowRight size={14} weight="bold" />
                </Link>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOrderProduct(product);
                  }}
                  className="flex h-11 flex-1 items-center justify-center rounded-sm border border-paper/20 px-2 text-xs font-extrabold uppercase tracking-wide text-paper transition-colors duration-300 ease-out hover:border-orange hover:text-orange"
                >
                  Замовити
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {orderProduct && <OrderModal product={orderProduct} onClose={() => setOrderProduct(null)} />}
    </section>
  );
}
