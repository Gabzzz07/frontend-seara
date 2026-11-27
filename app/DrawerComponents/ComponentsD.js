
"use client";

import { useEffect, useState } from "react";
import { FaXmark, FaMinus, FaPlus } from "react-icons/fa6";

const mockLuckyNumbers = Array(8).fill("0000 00000");

function ModalOverlay({ children, drawerRef, zIndex = 80 }) {
  const [bounds, setBounds] = useState(null);

  useEffect(() => {
    const drawer = drawerRef?.current;
    if (!drawer) return;

    const updateBounds = () => {
      const rect = drawer.getBoundingClientRect();

      setBounds({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      });
    };

    updateBounds();

    const observer = new ResizeObserver(updateBounds);
    observer.observe(drawer);

    window.addEventListener("resize", updateBounds);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, [drawerRef]);

  if (!bounds) return null;

  return (
    <div
      className="fixed flex items-center justify-center bg-black/60 p-4"
      style={{
        top: bounds.top,
        left: bounds.left,
        width: bounds.width,
        height: bounds.height,
        zIndex,
      }}
    >
      {children}
    </div>
  );
}

export default function ComponentsD({
  drawerRef,
  productToSelect,
  setProductToSelect,
  quantity,
  setQuantity,
  confirmAddProduct,
  showConfirmation,
  setShowConfirmation,
  submitCoupon,
  submitting,
  submitError,
  setSubmitError,
  showLuckyNumbers,
  setShowLuckyNumbers,
}) {
  return (
    <>
      {/* Modal: quantidade */}
      {productToSelect && (
        <ModalOverlay drawerRef={drawerRef} zIndex={80}>
          <div className="relative w-full max-w-[440px] rounded-2xl bg-white p-8 text-center shadow-xl sm:p-10">
            <button
              type="button"
              onClick={() => setProductToSelect(null)}
              aria-label="Fechar"
              className="absolute right-4 top-4 text-gray-400 hover:text-black"
            >
              <FaXmark size={22} />
            </button>

            <h3 className="mb-8 mt-4 text-lg font-black uppercase text-black">
              {productToSelect.name}
            </h3>

            <p className="mb-4 text-sm font-bold text-gray-600">
              Quantidade
            </p>

            <div className="mx-auto mb-8 flex w-36 items-center justify-between rounded-full border border-gray-200 p-1">
              <button
                type="button"
                onClick={() =>
                  setQuantity((previous) => Math.max(1, previous - 1))
                }
                aria-label="Diminuir quantidade"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white"
              >
                <FaMinus size={14} />
              </button>

              <span className="text-lg font-bold text-black">
                {String(quantity).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((previous) => previous + 1)}
                aria-label="Aumentar quantidade"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white"
              >
                <FaPlus size={14} />
              </button>
            </div>

            <button
              type="button"
              onClick={confirmAddProduct}
              className="h-12 w-full rounded-full bg-[#FC473D] text-sm font-black uppercase text-white"
            >
              Adicionar Produto
            </button>
          </div>
        </ModalOverlay>
      )}

      {/* Modal: confirmação */}
      {showConfirmation && (
        <ModalOverlay drawerRef={drawerRef} zIndex={90}>
          <div className="relative w-full max-w-[420px] rounded-2xl bg-white px-8 py-10 text-center shadow-xl sm:px-10">
            <button
              type="button"
              onClick={() => {
                if (!submitting) {
                  setShowConfirmation(false);
                  setSubmitError("");
                }
              }}
              aria-label="Fechar"
              disabled={submitting}
              className="absolute right-4 top-4 text-gray-400 hover:text-black disabled:opacity-40"
            >
              <FaXmark size={22} />
            </button>

            <h3 className="mb-5 text-lg font-black uppercase text-[#251F21]">
              Deseja finalizar o cadastro de cupom?
            </h3>

            <p className="mb-8 text-sm leading-relaxed text-gray-600">
              Caso esteja faltando algo, volte e repita a seleção.
              <br />
              Lembre-se! Após finalizar o cadastro do cupom, você não poderá
              alterá-lo.
            </p>

            {submitError && (
              <p className="mb-5 text-sm font-bold text-red-600">
                {submitError}
              </p>
            )}

            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  if (!submitting) {
                    setShowConfirmation(false);
                    setSubmitError("");
                  }
                }}
                disabled={submitting}
                className="w-full rounded-full bg-[#FC473D] py-4 text-sm font-black uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                Voltar e refazer seleção
              </button>

              <button
                type="button"
                onClick={submitCoupon}
                disabled={submitting}
                className="w-full rounded-full bg-[#FC473D] py-4 text-sm font-black uppercase tracking-wider text-white disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Cadastrando..."
                  : "Finalizar cadastro de cupom"}
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Modal: números da sorte */}
      {showLuckyNumbers && (
        <ModalOverlay drawerRef={drawerRef} zIndex={100}>
          <div className="relative flex max-h-[85%] w-full max-w-[440px] flex-col rounded-lg bg-[#F2F2F2] px-8 py-10 shadow-2xl sm:px-10">
            <button
              type="button"
              onClick={() => setShowLuckyNumbers(false)}
              aria-label="Fechar números da sorte"
              className="absolute right-5 top-5 text-gray-500 hover:text-black"
            >
              <FaXmark size={22} />
            </button>

            <h2 className="text-xl font-black uppercase tracking-wide text-[#251F21]">
              Números da Sorte
            </h2>

            <p className="mt-3 text-sm text-gray-700">
              Esses são os números da sorte deste cupom.
            </p>

            <hr className="my-6 border-gray-300" />

            <div className="min-h-0 flex-1 overflow-y-auto pr-2">
              <ul className="flex flex-col gap-4 text-sm text-gray-600">
                {mockLuckyNumbers.map((numero, index) => (
                  <li key={index} className="tracking-widest">
                    {numero}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowLuckyNumbers(false)}
                className="text-xs font-bold uppercase tracking-wider text-gray-500 underline underline-offset-4 transition-colors hover:text-[#FC473D]"
              >
                Voltar
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}
    </>
  );
}
