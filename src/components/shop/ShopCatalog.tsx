"use client";

import { useMemo, useState } from "react";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Package, Warning } from "@phosphor-icons/react";
import { PRODUCTS, type Product } from "@/lib/shop";
import { formatUAH } from "@/lib/pricing";
import ProductModal from "./ProductModal";
import OrderModal from "./OrderModal";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const ALL_CATEGORY = "Усі товари";

export default function ShopCatalog() {
  const categories = useMemo(
    () => [ALL_CATEGORY, ...Array.from(new Set(PRODUCTS.map((p) => p.category)))],
    []
  );
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [orderProduct, setOrderProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === ALL_CATEGORY
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section className="relative z-10 py-8 text-paper sm:py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <motion.h1
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="text-[28px] font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl"
        >
          Каталог <span className="text-orange">товарів</span>
        </motion.h1>
        <p className="mt-2 max-w-2xl text-sm leading-[1.5] text-paper-muted">
          Матеріали та комплектуючі для утеплення фасаду. Розділ наповнюється —
          зв&apos;яжіться з нами для актуального прайсу.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-sm border border-orange/30 bg-orange/5 px-4 py-3.5 sm:items-center">
          <Warning size={18} weight="bold" className="mt-0.5 shrink-0 text-orange sm:mt-0" />
          <p className="text-xs leading-[1.5] text-paper-muted sm:text-sm">
            Розділ у розробці: товари, фото та ціни нижче — тимчасові заглушки.
            Реальний асортимент з&apos;явиться найближчим часом.
          </p>
        </div>

        {/* Mobile category filter: horizontal scrollable pills */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition-colors duration-300 ease-out ${
                activeCategory === cat
                  ? "border-orange bg-orange text-ink"
                  : "border-paper/20 bg-transparent text-paper-muted hover:border-orange/50 hover:text-orange"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 lg:grid lg:grid-cols-[220px_1fr] lg:gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-1 border border-paper/15 bg-ink-elevated p-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-sm px-3 py-2.5 text-left text-sm font-semibold uppercase tracking-wide transition-colors duration-300 ease-out ${
                    activeCategory === cat
                      ? "bg-orange/10 text-orange"
                      : "text-paper-muted hover:text-orange"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </aside>

          <motion.div
            key={activeCategory}
            initial="hidden"
            animate="show"
            variants={container}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-0 xl:grid-cols-3"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={item}
                onClick={() => setActiveProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setActiveProduct(product);
                }}
                className="flex h-full cursor-pointer flex-col border border-paper/15 bg-ink-elevated text-paper shadow-soft transition-[border-color] duration-300 ease-out hover:border-orange/30"
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-paper/10 bg-ink">
                  <div className="absolute inset-4 flex items-center justify-center overflow-hidden rounded-lg bg-white sm:inset-6 sm:rounded-xl">
                    <Package size={56} weight="thin" className="text-ink/15" />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full border border-paper/15 bg-ink/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-paper-muted backdrop-blur-sm">
                    Заглушка
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-paper-muted">
                      {product.category}
                    </p>
                    <h3 className="mt-1 text-base font-extrabold uppercase leading-tight tracking-tight sm:text-lg">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-lg font-extrabold text-orange sm:text-xl">
                      {formatUAH(product.price)} ₴
                      <span className="text-xs font-semibold text-paper-muted">/{product.unit}</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOrderProduct(product);
                      }}
                      className="flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-paper/20 px-4 text-xs font-extrabold uppercase tracking-wide text-paper transition-colors duration-300 ease-out hover:border-orange hover:text-orange sm:text-sm"
                    >
                      Замовити
                      <ArrowRight size={14} weight="bold" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          onOrder={(product) => {
            setActiveProduct(null);
            setOrderProduct(product);
          }}
        />
      )}

      {orderProduct && <OrderModal product={orderProduct} onClose={() => setOrderProduct(null)} />}
    </section>
  );
}
