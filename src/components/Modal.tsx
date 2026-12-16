"use client";

import { useEffect } from "react";
import { motion } from "motion/react";
import { steps } from "@/lib/motion";

type Props = {
  onClose: () => void;
  labelledBy: string;
  children: React.ReactNode;
};

/** Janela em pixel: sobe do rodapé no celular, aparece no centro no desktop. */
export function Modal({ onClose, labelledBy, children }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-end justify-center bg-[#0c0918]/70 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15, ease: steps(2) }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        initial={{ y: 80, scale: 0.9 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 80, scale: 0.9 }}
        transition={{ duration: 0.25, ease: steps(4) }}
        className="px-box max-h-[92dvh] w-full max-w-md overflow-y-auto bg-paper p-5 sm:p-6"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
