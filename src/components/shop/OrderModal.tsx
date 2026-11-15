"use client";

import { type FormEvent } from "react";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import { useLeadForm } from "@/hooks/useLeadForm";
import type { Product } from "@/lib/shop";
import Modal from "./Modal";

interface OrderModalProps {
  product: Product;
  onClose: () => void;
  selectedCode?: string | null;
}

export default function OrderModal({ product, onClose, selectedCode }: OrderModalProps) {
  const { submitted, phoneTouched, submitting, error, submit, clearPhoneTouched } = useLeadForm();
  const defaultMessage = selectedCode
    ? `${product.name} — обраний варіант: ${selectedCode}`
    : `Замовлення: ${product.name}`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value.trim();
    submit({ name, phone, message: message || defaultMessage });
  }

  return (
    <Modal onClose={onClose} labelledBy="order-modal-title">
      <div className="p-5 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-paper-muted">
          Замовлення товару
        </p>
        <h2 id="order-modal-title" className="mt-1 text-xl font-extrabold uppercase leading-tight tracking-tight sm:text-2xl">
          {product.name}
        </h2>

        {submitted ? (
          <p className="mt-6 flex items-center justify-center rounded-sm border-2 border-paper/20 bg-ink px-5 py-6 text-center font-bold uppercase text-paper">
            Прийнято. Ми зателефонуємо найближчим часом.
          </p>
        ) : (
          <form noValidate className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Ваше ім'я (необов'язково)"
              className="rounded-sm border border-paper/15 bg-ink px-4 py-3.5 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:py-3 sm:text-sm"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Ваш номер телефону *"
              onChange={clearPhoneTouched}
              className={`rounded-sm border bg-ink px-4 py-3.5 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:py-3 sm:text-sm ${
                phoneTouched ? "border-red-400" : "border-paper/15"
              }`}
            />
            <textarea
              name="message"
              placeholder="Повідомлення (необов'язково)"
              defaultValue={selectedCode ? defaultMessage : undefined}
              rows={3}
              className="resize-y rounded-sm border border-paper/15 bg-ink px-4 py-3.5 text-base font-medium text-paper placeholder:text-paper-muted transition-shadow duration-300 ease-out focus:border-orange focus:shadow-[0_0_0_3px_rgba(255,122,51,0.25)] focus:outline-none sm:py-3 sm:text-sm"
            />
            {error && (
              <p className="text-xs font-semibold text-red-400">
                Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.
              </p>
            )}
            <button
              type="submit"
              disabled={submitting}
              className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-orange bg-orange px-6 text-sm font-extrabold uppercase tracking-wide text-ink transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <PaperPlaneTilt size={18} weight="bold" />
              {submitting ? "Надсилаємо..." : "Замовити"}
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
}
