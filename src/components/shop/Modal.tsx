"use client";

import { useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "@phosphor-icons/react";

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
  labelledBy: string;
}

export default function Modal({ onClose, children, labelledBy }: ModalProps) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
          onClick={(e) => e.stopPropagation()}
          className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-paper/15 bg-ink-elevated text-paper shadow-lg sm:rounded-xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити"
            className="absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-sm border border-paper/20 bg-ink text-paper transition-colors duration-300 ease-out hover:border-orange hover:text-orange sm:right-3 sm:top-3 sm:h-9 sm:w-9"
          >
            <X size={14} weight="bold" className="sm:hidden" />
            <X size={18} weight="bold" className="hidden sm:block" />
          </button>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
