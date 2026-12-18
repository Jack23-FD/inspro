"use client";

import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({
  isOpen,
  title,
  itemName,
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div
        className="fixed inset-0 bg-[#1F1D1B]/50 backdrop-blur-[2px]"
        onClick={onCancel}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-md skeuo-shell p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-black/[0.08]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 rounded-[var(--radius-control)] bg-[#FCEBEB] border border-[#C94A4A]/25 flex items-center justify-center text-[#C94A4A] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <h2
                id="confirm-delete-title"
                className="font-display text-lg text-[#1F1D1B]"
              >
                {title}
              </h2>
              <p className="text-xs text-[#736D65] mt-0.5">
                This action cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation modal"
            className="skeuo-btn-light h-8 w-8 flex items-center justify-center text-[#736D65] hover:text-[#1F1D1B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-xs sm:text-sm text-[#1F1D1B] leading-relaxed">
          Are you sure you want to delete{" "}
          <span className="text-[#C94A4A]">&ldquo;{itemName}&rdquo;</span>?
        </p>

        <div className="mt-5 pt-4 border-t border-black/[0.08] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="skeuo-btn-light px-4 py-2 text-xs sm:text-sm cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-[var(--radius-control)] bg-gradient-to-b from-[#D95959] to-[#B83E3E] hover:from-[#E06565] hover:to-[#C94A4A] text-[#F7F5F2] border border-[#942D2D] px-4 py-2 text-xs sm:text-sm cursor-pointer shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_4px_10px_-2px_rgba(184,62,62,0.38)] active:translate-y-px transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
