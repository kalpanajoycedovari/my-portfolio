"use client";

import { useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function ProjectDialog({ label, card, children }: {
  label: string;
  card: ReactNode;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  return (
    <article className="work-card">
      <button ref={trigger} type="button" className="work-trigger" aria-haspopup="dialog" aria-label={label} onClick={() => {
        dialog.current?.showModal();
        close.current?.focus();
      }}>
        {card}
      </button>
      <dialog ref={dialog} className="project-dialog" aria-label={label} onClose={() => trigger.current?.focus()}>
        <div className="dialog-inner">
          <button ref={close} className="round dialog-close" aria-label="Close project" type="button" onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
          {children}
        </div>
      </dialog>
    </article>
  );
}
