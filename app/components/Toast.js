
"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaCircleCheck,
  FaCircleExclamation,
  FaXmark,
} from "react-icons/fa6";

const STORAGE_KEY = "app:pending-toast";
const TOAST_DURATION = 10000;

export default function Toast() {
  const [toast, setToast] = useState(null);
  const [visible, setVisible] = useState(false);

  const timeoutRef = useRef(null);
  const exitTimeoutRef = useRef(null);

  useEffect(() => {
    function showToast(detail, save = true) {
      clearTimeout(timeoutRef.current);
      clearTimeout(exitTimeoutRef.current);

      const expiresAt =
        detail.expiresAt || Date.now() + TOAST_DURATION;

      const remaining = expiresAt - Date.now();

      if (remaining <= 0) {
        setVisible(false);
        setToast(null);
        sessionStorage.removeItem(STORAGE_KEY);
        return;
      }

      const newToast = {
        type: detail.type || "success",
        message: detail.message || "Operação realizada.",
        expiresAt,
      };

      if (save) {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(newToast)
        );
      }

      setVisible(false);
      setToast(newToast);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setVisible(true);
        });
      });

      timeoutRef.current = setTimeout(() => {
        setVisible(false);

        exitTimeoutRef.current = setTimeout(() => {
          setToast(null);

          const saved = sessionStorage.getItem(STORAGE_KEY);

          if (saved) {
            try {
              const parsed = JSON.parse(saved);

              if (parsed.expiresAt === expiresAt) {
                sessionStorage.removeItem(STORAGE_KEY);
              }
            } catch {
              sessionStorage.removeItem(STORAGE_KEY);
            }
          }
        }, 350);
      }, remaining);
    }

    function handleToast(event) {
      showToast(event.detail || {});
    }

    window.addEventListener("app:toast", handleToast);

    // Recupera o Toast após atualização ou navegação.
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);

      if (saved) {
        const pendingToast = JSON.parse(saved);
        showToast(pendingToast, false);
      }
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    }

    return () => {
      window.removeEventListener("app:toast", handleToast);

      clearTimeout(timeoutRef.current);
      clearTimeout(exitTimeoutRef.current);
    };
  }, []);

  function closeToast() {
    clearTimeout(timeoutRef.current);
    clearTimeout(exitTimeoutRef.current);

    setVisible(false);

    exitTimeoutRef.current = setTimeout(() => {
      setToast(null);
      sessionStorage.removeItem(STORAGE_KEY);
    }, 350);
  }

  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 99999,
        width: "calc(100% - 40px)",
        maxWidth: "400px",
        transform: visible
          ? "translateX(0)"
          : "translateX(120%)",
        opacity: visible ? 1 : 0,
        transition: "transform 350ms ease, opacity 350ms ease",
        pointerEvents: visible ? "auto" : "none",
      }}
      className="flex items-center gap-3 rounded-xl border border-[#FC473D]/40 bg-[#111111] px-5 py-4 text-[#FC473D] shadow-2xl"
    >
      {isSuccess ? (
        <FaCircleCheck className="shrink-0 text-xl" />
      ) : (
        <FaCircleExclamation className="shrink-0 text-xl" />
      )}

      <p className="flex-1 text-sm font-semibold">
        {toast.message}
      </p>

      <button
        type="button"
        onClick={closeToast}
        aria-label="Fechar notificação"
        className="shrink-0 cursor-pointer hover:opacity-60"
      >
        <FaXmark />
      </button>
    </div>
  );
}
