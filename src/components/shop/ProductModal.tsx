"use client";

import { Package, ArrowRight } from "@phosphor-icons/react";
import { formatUAH } from "@/lib/pricing";
import type { Product } from "@/lib/shop";
import Modal from "./Modal";

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onOrder: (product: Product) => void;
}

export default function ProductModal({ product, onClose, onOrder }: ProductModalProps) {
  return (
    <Modal onClose={onClose} labelledBy={`product-modal-title-${product.id}`}>
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-paper/10 bg-ink">
        <div className="absolute inset-6 flex items-center justify-center overflow-hidden rounded-lg bg-white sm:inset-8 sm:rounded-xl">
          <Package size={88} weight="thin" className="text-ink/15" />
        </div>
        <span className="absolute left-4 top-4 rounded-full border border-paper/15 bg-ink/85 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide text-paper-muted backdrop-blur-sm">
          Заглушка
        </span>
      </div>

      <div className="p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
          {product.category}
        </p>
        <h2
          id={`product-modal-title-${product.id}`}
          className="mt-1 text-xl font-extrabold uppercase leading-tight tracking-tight sm:text-2xl"
        >
          {product.name}
        </h2>

        <p className="mt-4 text-sm leading-[1.6] text-paper-muted">{product.description}</p>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-paper/10 pt-5">
          <span className="text-2xl font-extrabold text-orange">
            {formatUAH(product.price)} ₴
            <span className="text-sm font-semibold text-paper-muted">/{product.unit}</span>
          </span>

          <button
            type="button"
            onClick={() => onOrder(product)}
            className="flex h-11 shrink-0 items-center justify-center gap-2 rounded-sm bg-orange px-6 text-sm font-extrabold uppercase tracking-wide text-ink transition-transform duration-300 ease-out hover:scale-105"
          >
            Замовити
            <ArrowRight size={16} weight="bold" />
          </button>
        </div>
      </div>
    </Modal>
  );
}
