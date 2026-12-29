import { createPortal } from "react-dom";
import type { ReactNode } from "react";

type ModalContainerProps = {
  children: ReactNode;
  onClose?: () => void;
};

export default function EditModal({ children, onClose }: ModalContainerProps) {
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
      onClick={onClose}
    >
      <div
        className="bg-surface shadow-overlay max-h-[90vh] max-w-[90vw] overflow-auto rounded-xl p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
