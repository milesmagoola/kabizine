"use client";

import type { ReactNode } from "react";

// Full screen popup with a close button (Add Product, Donation)
export default function Modal({
  onClose,
  dark = false,
  children,
}: {
  onClose: () => void;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={dark ? "kz-modal kz-modal-dark" : "kz-modal"}>
      <button className="kz-close" aria-label="close" onClick={onClose}>
        ✕
      </button>
      {children}
    </div>
  );
}
