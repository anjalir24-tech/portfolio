"use client";

import { useRef } from "react";
import { X } from "lucide-react";

export function CaseStudy({ title, children }: { title: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="read-case" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <span>View case study<span className="sr-only">: {title}</span></span>
      </button>
      <dialog className="case-dialog" aria-label={title} ref={dialog} data-lenis-prevent
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="relative">
          <button className="icon-button" aria-label="Close case study" onClick={() => dialog.current?.close()}>
            <X size={18} />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
