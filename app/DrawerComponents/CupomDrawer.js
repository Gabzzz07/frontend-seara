
"use client";

import { useState, useRef, useEffect } from "react";
import {
  FaXmark,
  FaTrash,
  FaArrowUpFromBracket,
  FaPlus,
  FaCircleCheck,
} from "react-icons/fa6";

import { maskCnpj, maskDate, maskNumber } from "../components/masks.js";
import { apiFetch } from "../lib/apiFetch.js";
import ComponentsD from "./ComponentsD.js";

const inputClass =
  "h-14 w-full rounded-md border border-gray-300 bg-white px-5 text-base font-medium outline-none placeholder:text-sm placeholder:font-normal placeholder:text-gray-500 focus:border-[#FC473D] focus:ring-1 focus:ring-[#FC473D]";

const MAX_FILE_MB = 8;

function notifyToast(type, message) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("app:toast", { detail: { type, message } })
    );
  }
}

function isValidPurchaseDate(value) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;

  const [day, month, year] = value.split("/").map(Number);
  const date = new Date(year, month - 1, day);

  if (
    date.getDate() !== day ||
    date.getMonth() !== month - 1 ||
    date.getFullYear() !== year
  ) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  return date <= today;
}

export default function CupomDrawer({ open, onClose }) {
  const drawerRef = useRef(null);

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [productError, setProductError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [productToSelect, setProductToSelect] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedProducts, setAddedProducts] = useState([]);

  const [cnpj, setCnpj] = useState("");
  const [dataCompra, setDataCompra] = useState("");
  const [numeroCupom, setNumeroCupom] = useState("");

  const [cupomFile, setCupomFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const fileInputRef = useRef(null);

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showLuckyNumbers, setShowLuckyNumbers] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const isPurchaseDateInvalid =
    dataCompra.length === 10 && !isValidPurchaseDate(dataCompra);

  const isFormValid =
    cnpj.trim().length > 0 &&
    isValidPurchaseDate(dataCompra) &&
    /^\d+$/.test(numeroCupom.trim()) &&
    addedProducts.length > 0 &&
    cupomFile !== null &&
    addedProducts.every(
      (product) => Number.isInteger(product.qty) && product.qty > 0
    );

  useEffect(() => {
    if (!open) return;

    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        setProductError("");

        const response = await apiFetch("/api/promotions/products/");
        const data = await response.json();

        if (!response.ok) throw new Error(`Erro ${response.status}`);

        setProducts(
          data.map((product) => ({
            id: product.id,
            name: product.name,
            isAccelerator: product.is_accelerator,
            multiplier: product.multiplier,
          }))
        );
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);
        setProductError(
          "Não foi possível carregar os produtos. Tente novamente."
        );
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProducts();
  }, [open]);

  const resetForm = () => {
    setSearchQuery("");
    setShowDropdown(false);
    setProductToSelect(null);
    setQuantity(1);
    setAddedProducts([]);
    setCnpj("");
    setDataCompra("");
    setNumeroCupom("");
    setCupomFile(null);
    setFileError("");
    setShowConfirmation(false);
    setShowLuckyNumbers(false);
    setIsSuccess(false);
    setSubmitError("");
    setProductError("");

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectProduct = (product) => {
    setProductToSelect(product);
    setQuantity(1);
    setShowDropdown(false);
    setSearchQuery("");
  };

  const confirmAddProduct = () => {
    if (!productToSelect) return;

    setAddedProducts((previous) => [
      ...previous,
      { ...productToSelect, qty: quantity },
    ]);

    setProductToSelect(null);
  };

  const removeProduct = (index) => {
    setAddedProducts((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const handleFinalizeClick = () => {
    if (!cnpj.trim()) return setSubmitError("Informe o CNPJ.");

    if (!isValidPurchaseDate(dataCompra)) {
      return setSubmitError(
        "Informe uma data de compra válida e não futura."
      );
    }

    if (!/^\d+$/.test(numeroCupom.trim())) {
      return setSubmitError("Informe um número de cupom válido.");
    }

    if (!addedProducts.length) {
      return setSubmitError("Adicione pelo menos um produto.");
    }

    if (!cupomFile) {
      setFileError("A imagem do cupom fiscal é obrigatória.");
      return setSubmitError(
        "Anexe a imagem do cupom fiscal para continuar."
      );
    }

    if (
      !addedProducts.every(
        (product) => Number.isInteger(product.qty) && product.qty > 0
      )
    ) {
      return setSubmitError("Confira a quantidade dos produtos.");
    }

    setSubmitError("");
    setFileError("");
    setShowConfirmation(true);
  };

  const submitCoupon = async () => {
    if (submitting) return;

    if (!cupomFile) {
      setFileError("A imagem do cupom fiscal é obrigatória.");
      setSubmitError("Anexe a imagem do cupom fiscal para continuar.");
      setShowConfirmation(false);
      return;
    }

    if (!isFormValid) {
      setSubmitError("Confira os dados e anexe a imagem do cupom.");
      return;
    }

    try {
      setSubmitting(true);
      setSubmitError("");

      const [day, month, year] = dataCompra.split("/");
      const formData = new FormData();

      formData.append("cnpj", cnpj);
      formData.append("purchase_date", `${year}-${month}-${day}`);
      formData.append("invoice_number", numeroCupom);

      formData.append(
        "items",
        JSON.stringify(
          addedProducts.map((product) => ({
            product: product.id,
            quantity: product.qty,
          }))
        )
      );

      formData.append("image", cupomFile);

      const response = await apiFetch("/api/promotions/invoices/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          data?.error ||
          data?.detail ||
          "Não foi possível cadastrar o cupom. Confira os dados e tente novamente.";

        throw new Error(
          typeof message === "string"
            ? message
            : "Verifique os dados informados e tente novamente."
        );
      }

      setShowConfirmation(false);
      setIsSuccess(true);
      notifyToast("success", "Cupom cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar cupom:", error);

      const message = error.message || "Erro ao cadastrar o cupom.";
      setSubmitError(message);
      notifyToast("error", message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setCupomFile(null);
      setFileError("Envie uma imagem do cupom fiscal.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setCupomFile(null);
      setFileError(`O arquivo deve ter no máximo ${MAX_FILE_MB}MB.`);
      e.target.value = "";
      return;
    }

    setFileError("");
    setSubmitError("");
    setCupomFile(file);
  };

  const removeFile = () => {
    setCupomFile(null);
    setFileError("A imagem do cupom fiscal é obrigatória.");

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[60] bg-black/60 transition-opacity"
        onClick={handleClose}
      />

      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Cadastrar cupom fiscal"
        className="drawer-panel fixed right-0 top-0 z-[70] isolate flex h-dvh w-full min-w-0 flex-col overflow-y-auto bg-[#F2F2F2] text-[#251F21] shadow-2xl"
      >
        {!isSuccess && (
          <header className="drawer-header relative shrink-0 bg-[#FC473D] text-white">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar"
              className="drawer-close absolute text-white transition-opacity hover:opacity-80"
            >
              <FaXmark />
            </button>

            <h2 className="drawer-title pr-10 font-black uppercase tracking-[1px]">
              Cadastrar Cupom Fiscal
            </h2>

            <p className="drawer-subtitle mt-1 font-medium">
              Aumente as suas chances!
            </p>
          </header>
        )}

        {isSuccess ? (
          <div className="relative flex min-h-full flex-1 flex-col items-center justify-center bg-white px-8 py-12 text-center sm:px-12">
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar"
              className="absolute right-6 top-6 text-gray-500 hover:text-black"
            >
              <FaXmark size={28} />
            </button>

            <FaCircleCheck className="mb-8 text-[90px] text-[#FC473D]" />

            <h2 className="mb-12 text-2xl font-black uppercase tracking-wider text-[#251F21]">
              Cupom Fiscal
              <br />
              Cadastrado com sucesso
            </h2>

            <button
              type="button"
              onClick={resetForm}
              className="mb-6 w-full max-w-[460px] rounded-full bg-[#FC473D] py-4 text-base font-black uppercase tracking-widest text-white shadow-md transition-all hover:scale-[1.02]"
            >
              Cadastrar novo cupom fiscal
            </button>

            <button
              type="button"
              onClick={() => setShowLuckyNumbers(true)}
              className="text-sm font-black uppercase tracking-wider text-[#251F21] underline underline-offset-4 hover:text-[#FC473D]"
            >
              Meus números da sorte
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
            <div className="mb-10 rounded-xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-7 text-lg font-black uppercase leading-snug tracking-wide text-[#251F21]">
                Encontre o produto Seara
                <br />
                que está no seu cupom
              </h3>

              <div className="relative mb-8">
                <label className="absolute -top-2 left-3 z-[1] bg-white px-1 text-xs font-bold text-gray-600">
                  Produto Seara
                </label>

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Digite aqui o nome do produto"
                  className={inputClass}
                  style={{ color: "black", WebkitTextFillColor: "black" }}
                />

                {showDropdown && searchQuery && (
                  <div className="absolute left-0 top-full z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg">
                    {loadingProducts ? (
                      <p className="px-4 py-3 text-sm text-gray-500">
                        Carregando produtos...
                      </p>
                    ) : productError ? (
                      <p className="px-4 py-3 text-sm text-red-600">
                        {productError}
                      </p>
                    ) : filteredProducts.length ? (
                      filteredProducts.map((product) => (
                        <button
                          type="button"
                          key={product.id}
                          onClick={() => handleSelectProduct(product)}
                          className="w-full border-b border-gray-100 px-4 py-4 text-left text-sm font-bold text-gray-700 hover:bg-[#FFD400] hover:text-black"
                        >
                          {product.name}
                          {product.isAccelerator && (
                            <span className="ml-1 text-[#FC473D]">
                              | PRODUTO ACELERADOR • VALE {product.multiplier}X
                            </span>
                          )}
                        </button>
                      ))
                    ) : (
                      <p className="px-4 py-3 text-sm text-gray-500">
                        Nenhum produto encontrado.
                      </p>
                    )}
                  </div>
                )}

                {productError && !showDropdown && (
                  <p className="mt-2 text-sm text-red-600">{productError}</p>
                )}
              </div>

              <h4 className="mb-4 text-sm font-black uppercase tracking-wide text-[#251F21]">
                Produtos adicionados
              </h4>

              <div className="flex min-h-[340px] flex-col">
                {addedProducts.length ? (
                  <div className="space-y-4">
                    {addedProducts.map((product, index) => (
                      <div
                        key={`${product.id}-${index}`}
                        className="relative flex items-center justify-between gap-4 rounded-md bg-[#FC473D] p-4 text-white"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold">{product.name}</p>
                          <p className="mt-2 text-xs text-white/90">
                            Quantidade: {product.qty}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          {product.isAccelerator && (
                            <span className="flex flex-col items-center rounded-b-md bg-[#FFD400] px-2 pb-2 pt-2 text-[#FC473D]">
                              <span className="text-center text-[9px] font-bold leading-tight">
                                Produto
                                <br />
                                acelerador
                              </span>
                              <span className="mt-1 flex items-baseline gap-1">
                                <span className="text-[9px] font-bold">vale</span>
                                <span className="text-lg font-black leading-none">
                                  {product.multiplier}x
                                </span>
                              </span>
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => removeProduct(index)}
                            aria-label="Remover produto"
                            className="text-white hover:text-gray-200"
                          >
                            <FaTrash size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center gap-4">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-200 text-gray-500">
                      <FaPlus size={22} />
                    </span>
                    <p className="text-sm font-medium text-gray-600">
                      Nenhum produto adicionado
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-[#FC473D]/40" />
              <div className="h-10" />
            </div>

            <div>
              <h3 className="mb-7 text-lg font-black uppercase tracking-wide text-[#251F21]">
                Informe os dados do cupom fiscal
              </h3>

              <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="relative block min-w-0">
                  <span className="absolute -top-2 left-3 z-[1] bg-[#F2F2F2] px-1 text-xs font-bold text-gray-600">
                    CNPJ*
                  </span>
                  <input
                    type="text"
                    value={cnpj}
                    onChange={(e) => {
                      setCnpj(maskCnpj(e.target.value));
                      setSubmitError("");
                    }}
                    inputMode="numeric"
                    placeholder="Digite"
                    className={inputClass}
                    style={{ color: "black", WebkitTextFillColor: "black" }}
                  />
                </label>

                <div className="min-w-0">
                  <label className="relative block">
                    <span className="absolute -top-2 left-3 z-[1] bg-[#F2F2F2] px-1 text-xs font-bold text-gray-600">
                      Data da compra*
                    </span>
                    <input
                      type="text"
                      value={dataCompra}
                      onChange={(e) => {
                        setDataCompra(maskDate(e.target.value));
                        setSubmitError("");
                      }}
                      inputMode="numeric"
                      placeholder="DD/MM/AAAA"
                      aria-invalid={isPurchaseDateInvalid}
                      className={`${inputClass} ${
                        isPurchaseDateInvalid
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                          : ""
                      }`}
                      style={{ color: "black", WebkitTextFillColor: "black" }}
                    />
                  </label>

                  {isPurchaseDateInvalid && (
                    <p className="mt-2 text-xs font-bold text-red-600">
                      Informe uma data válida. Não são permitidas datas
                      inexistentes ou futuras.
                    </p>
                  )}
                </div>
              </div>

              <label className="relative mb-7 block">
                <span className="absolute -top-2 left-3 z-[1] bg-[#F2F2F2] px-1 text-xs font-bold text-gray-600">
                  <span className="hidden sm:inline">
                    Número do Cupom Fiscal (COO, SAT, DANFE, Extrato)*
                  </span>
                  <span className="sm:hidden">Número do cupom fiscal*</span>
                </span>
                <input
                  type="text"
                  value={numeroCupom}
                  onChange={(e) => {
                    setNumeroCupom(maskNumber(e.target.value));
                    setSubmitError("");
                  }}
                  inputMode="numeric"
                  placeholder="Digite"
                  className={inputClass}
                  style={{ color: "black", WebkitTextFillColor: "black" }}
                />
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                required
                onChange={handleFileChange}
                className="hidden"
              />

              {cupomFile ? (
                <div className="flex h-14 w-full items-center gap-3 rounded-md border border-gray-300 bg-white px-4">
                  <FaArrowUpFromBracket
                    size={18}
                    className="shrink-0 text-gray-500"
                  />
                  <span className="flex-1 truncate text-sm text-gray-700">
                    {cupomFile.name}
                  </span>
                  <button
                    type="button"
                    onClick={removeFile}
                    aria-label="Remover arquivo"
                    className="text-gray-500 hover:text-[#FC473D]"
                  >
                    <FaTrash size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex min-h-[150px] w-full flex-col items-center justify-center gap-3 rounded-md border border-dashed border-gray-400 bg-white px-4 text-center transition-colors hover:border-[#FC473D]"
                >
                  <FaArrowUpFromBracket
                    size={22}
                    className="text-[#251F21]"
                  />
                  <span className="text-sm font-medium text-[#251F21] underline underline-offset-2">
                    Envie a imagem do seu cupom fiscal *
                  </span>
                  <span className="text-xs text-gray-500">
                    Seu arquivo deve ter no máximo {MAX_FILE_MB}MB
                  </span>
                </button>
              )}

              {fileError && (
                <p className="mt-3 text-center text-sm font-bold text-red-600">
                  {fileError}
                </p>
              )}

              {!cupomFile && !fileError && (
                <p className="mt-2 text-center text-xs text-gray-500">
                  A imagem do cupom fiscal é obrigatória.
                </p>
              )}

              {submitError && !showConfirmation && (
                <p className="mt-3 text-center text-sm font-bold text-red-600">
                  {submitError}
                </p>
              )}

              <button
                type="button"
                onClick={handleFinalizeClick}
                disabled={!isFormValid || submitting}
                className={`mx-auto mt-8 block h-12 w-full max-w-[460px] rounded-full text-sm font-black uppercase tracking-wider text-white transition-colors ${
                  isFormValid && !submitting
                    ? "cursor-pointer bg-[#FC473D] hover:bg-[#FC473D]"
                    : "cursor-not-allowed bg-[#9E9E9E]"
                }`}
              >
                Cadastrar Cupom
              </button>
            </div>
          </div>
        )}

        <ComponentsD
          drawerRef={drawerRef}
          productToSelect={productToSelect}
          setProductToSelect={setProductToSelect}
          quantity={quantity}
          setQuantity={setQuantity}
          confirmAddProduct={confirmAddProduct}
          showConfirmation={showConfirmation}
          setShowConfirmation={setShowConfirmation}
          submitCoupon={submitCoupon}
          submitting={submitting}
          submitError={submitError}
          setSubmitError={setSubmitError}
          showLuckyNumbers={showLuckyNumbers}
          setShowLuckyNumbers={setShowLuckyNumbers}
        />
      </aside>
    </>
  );
}
