"use client";

import { useEffect, useRef } from "react";
import { FaXmark } from "react-icons/fa6";

export default function Drawer({
  open,
  onClose,
  title,
  subtitle,
  titleId,
  initialFocusRef,
  children,
}) {
  const panelRef = useRef(null);

  // Trava o scroll da página, fecha com ESC e move o foco para o painel ao abrir
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const timer = setTimeout(() => {
      (initialFocusRef?.current ?? panelRef.current)?.focus();
    }, 300);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(timer);
    };
  }, [open, onClose, initialFocusRef]);

  return (
    <>
      {/* Fundo escurecido */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Painel lateral (gaveta) */}
      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-full max-w-[480px] flex-col bg-[#F2F2F2] text-[#231f20] shadow-2xl outline-none transition-[translate,visibility] duration-300 ease-out motion-reduce:transition-none ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        {/* Cabeçalho vermelho */}
        <div className="relative bg-[#FC473D] px-6 py-6 text-white sm:px-8">
          <h2
            id={titleId}
            className="text-lg font-black uppercase tracking-[1px]"
          >
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm font-medium">{subtitle}</p>}

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="absolute right-6 top-6 sm:right-8"
          >
            <FaXmark size={28} />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex flex-1 flex-col overflow-y-auto">{children}</div>
      </aside>
    </>
  );
}