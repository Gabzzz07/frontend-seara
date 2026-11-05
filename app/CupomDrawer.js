
"use client";

import { useState, useRef, useEffect } from "react";
import {
  FaXmark,
  FaTrash,
  FaArrowUpFromBracket,
  FaMinus,
  FaPlus,
  FaCircleCheck,
} from "react-icons/fa6";
import { maskCnpj, maskDate, maskNumber } from "./masks";
import { apiFetch } from "./lib/apiFetch.js";

const mockLuckyNumbers = Array(8).fill("0000 00000");

const inputClass =
  "h-14 w-full rounded-md border border-gray-300 bg-white px-5 text-base font-medium outline-none " +
  "placeholder:text-sm placeholder:font-normal placeholder:text-gray-500 " +
  "focus:border-[#FC473D] focus:ring-1 focus:ring-[#FC473D]";

const MAX_FILE_MB = 8;

export default function CupomDrawer({ open, onClose }) {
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

  // Busca os produtos cadastrados no Django Admin.
  useEffect(() => {
    if (!open) return;

    const fetchProducts = async () => {
      try {
        setLoadingProducts(true);
        setProductError("");

        const response = await apiFetch("/api/promotions/products/");

        console.log("Status dos produtos:", response.status);

        const responseData = await response.json();

        console.log("Resposta da API:", responseData);

        if (!response.ok) {
          throw new Error(
            `Erro ${response.status}: ${JSON.stringify(responseData)}`
          );
        }

        setProducts(
          responseData.map((product) => ({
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
    if (productToSelect) {
      setAddedProducts((previous) => [
        ...previous,
        { ...productToSelect, qty: quantity },
      ]);
      setProductToSelect(null);
    }
  };

  const removeProduct = (indexToRemove) => {
    setAddedProducts((previous) =>
      previous.filter((_, index) => index !== indexToRemove)
    );
  };

  const handleFinalizeClick = () => {
    if (!cnpj || !dataCompra || !numeroCupom) {
      setSubmitError(
        "Preencha o CNPJ, a data da compra e o número do cupom."
      );
      return;
    }

    if (cnpj.replace(/\D/g, "").length !== 14) {
      setSubmitError("Informe um CNPJ válido.");
      return;
    }

    if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dataCompra)) {
      setSubmitError(
        "Informe uma data válida no formato DD/MM/AAAA."
      );
      return;
    }

    const [day, month, year] = dataCompra.split("/").map(Number);
    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      setSubmitError("A data informada não é válida.");
      return;
    }

    if (addedProducts.length === 0) {
      setSubmitError("Adicione pelo menos um produto.");
      return;
    }

    setSubmitError("");
    setShowConfirmation(true);
  };

  // Envia o cupom fiscal para a API do Django.
  const submitCoupon = async () => {
    if (submitting) return;

    try {
      setSubmitting(true);
      setSubmitError("");

      const [day, month, year] = dataCompra.split("/");
      const purchaseDate = `${year}-${month}-${day}`;

      const formData = new FormData();

      formData.append("cnpj", cnpj);
      formData.append("purchase_date", purchaseDate);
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

      if (cupomFile) {
        formData.append("image", cupomFile);
      }

      const response = await apiFetch("/api/promotions/invoices/", {
        method: "POST",
        body: formData,
      });

      const responseData = await response.json().catch(() => null);

      if (!response.ok) {
        console.error("Erro retornado pela API:", responseData);

        const errorMessage =
          responseData?.error ||
          responseData?.detail ||
          "Não foi possível cadastrar o cupom. Confira os dados e tente novamente.";

        throw new Error(
          typeof errorMessage === "string"
            ? errorMessage
            : "Verifique os dados informados e tente novamente."
        );
      }

      setShowConfirmation(false);
      setIsSuccess(true);
    } catch (error) {
      console.error("Erro ao cadastrar cupom:", error);
      setSubmitError(error.message || "Erro ao cadastrar o cupom.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setShowLuckyNumbers(false);
    setAddedProducts([]);
    setSearchQuery("");
    setCnpj("");
    setDataCompra("");
    setNumeroCupom("");
    setCupomFile(null);
    setFileError("");
    setSubmitError("");
    setProductToSelect(null);
    setQuantity(1);
    setShowConfirmation(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] ?? null;

    if (file && !file.type.startsWith("image/")) {
      setCupomFile(null);
      setFileError("Envie uma imagem do cupom fiscal.");
      e.target.value = "";
      return;
    }

    if (file && file.size > MAX_FILE_MB * 1024 * 1024) {
      setCupomFile(null);
      setFileError(`O arquivo deve ter no máximo ${MAX_FILE_MB}MB.`);
      e.target.value = "";
      return;
    }

    setFileError("");
    setCupomFile(file);
  };

  const removeFile = () => {
    setFileError("");
    setCupomFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay escuro */}
      <div
        className="fixed inset-0 z-[60] bg-black/60 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer principal */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Cadastrar cupom fiscal"
        className="drawer-panel fixed right-0 top-0 z-[70] flex h-dvh w-full min-w-0 flex-col overflow-y-auto bg-[#F2F2F2] text-[#251F21] shadow-2xl"
      >
        {!isSuccess && (
          <header className="drawer-header relative shrink-0 bg-[#FC473D] text-white">
            <button
              type="button"
              onClick={onClose}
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
          <div className="relative flex min-h-full flex-1 flex-col items-center justify-center bg-[#F2F2F2] px-8 py-12 text-center sm:px-12">
            <button
              type="button"
              onClick={onClose}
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
              className="mb-6 w-full max-w-[460px] rounded-full bg-[#FC473D] py-4 text-base font-black uppercase tracking-widest text-white shadow-md transition-all hover:scale-[1.02] hover:bg-[#e63c32]"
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
            {/* Cartão de busca de produtos */}
            <div className="mb-10 rounded-xl bg-white p-6 shadow-sm sm:p-8">
              <h3 className="mb-7 text-lg font-black uppercase leading-snug tracking-wide text-[#251F21]">
                Encontre o produto Seara
                <br />
                que está no seu cupom
              </h3>

              {/* Busca de produtos */}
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
                  style={{
                    color: "black",
                    WebkitTextFillColor: "black",
                  }}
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
                    ) : filteredProducts.length > 0 ? (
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
                  <p className="mt-2 text-sm text-red-600">
                    {productError}
                  </p>
                )}
              </div>

              <h4 className="mb-4 text-sm font-black uppercase tracking-wide text-[#251F21]">
                Produtos adicionados
              </h4>

              <div className="flex min-h-[340px] flex-col">
                {addedProducts.length > 0 ? (
                  <div className="space-y-4">
                    {addedProducts.map((product, index) => (
                      <div
                        key={`${product.id}-${index}`}
                        className="relative flex items-center justify-between gap-4 rounded-md bg-[#FC473D] p-4 text-white"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold">
                            {product.name}
                          </p>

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
                                <span className="text-[9px] font-bold">
                                  vale
                                </span>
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

            {/* Dados do cupom fiscal */}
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
                    onChange={(e) => setCnpj(maskCnpj(e.target.value))}
                    inputMode="numeric"
                    placeholder="Digite"
                    className={inputClass}
                    style={{
                      color: "black",
                      WebkitTextFillColor: "black",
                    }}
                  />
                </label>

                <label className="relative block min-w-0">
                  <span className="absolute -top-2 left-3 z-[1] bg-[#F2F2F2] px-1 text-xs font-bold text-gray-600">
                    Data da compra*
                  </span>

                  <input
                    type="text"
                    value={dataCompra}
                    onChange={(e) =>
                      setDataCompra(maskDate(e.target.value))
                    }
                    inputMode="numeric"
                    placeholder="DD/MM/AAAA"
                    className={inputClass}
                    style={{
                      color: "black",
                      WebkitTextFillColor: "black",
                    }}
                  />
                </label>
              </div>

              <label className="relative mb-7 block">
                <span className="absolute -top-2 left-3 z-[1] bg-[#F2F2F2] px-1 text-xs font-bold text-gray-600">
                  <span className="hidden sm:inline">
                    Número do Cupom Fiscal (COO, SAT, DANFE, Extrato)*
                  </span>
                  <span className="sm:hidden">
                    Número do cupom fiscal*
                  </span>
                </span>

                <input
                  type="text"
                  value={numeroCupom}
                  onChange={(e) =>
                    setNumeroCupom(maskNumber(e.target.value))
                  }
                  inputMode="numeric"
                  placeholder="Digite"
                  className={inputClass}
                  style={{
                    color: "black",
                    WebkitTextFillColor: "black",
                  }}
                />
              </label>

              {/* Anexo do cupom fiscal */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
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
                    Envie a imagem do seu cupom fiscal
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

              {submitError && !showConfirmation && (
                <p className="mt-3 text-center text-sm font-bold text-red-600">
                  {submitError}
                </p>
              )}

              <button
                type="button"
                onClick={handleFinalizeClick}
                disabled={addedProducts.length === 0}
                className={`mx-auto mt-8 block h-12 w-full max-w-[460px] rounded-full text-sm font-black uppercase tracking-wider text-white transition-colors ${
                  addedProducts.length > 0
                    ? "bg-[#FC473D] hover:bg-[#e63c32]"
                    : "cursor-not-allowed bg-[#9E9E9E]"
                }`}
              >
                Cadastrar Cupom
              </button>
            </div>

            {/* Nota de rodapé */}
            <div className="mt-auto flex items-start gap-3 pt-10 text-xs leading-relaxed text-gray-600">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FC473D"
                strokeWidth="2"
                strokeLinecap="round"
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 11v6" />
                <circle cx="12" cy="7.5" r="0.6" fill="#FC473D" />
              </svg>

              <p>
                Para participar, a compra precisa ser de no mínimo{" "}
                <span className="font-bold text-[#FC473D]">
                  R$ 30,00 reais
                </span>
                . A promoção não é acumulativa. Compras com valores
                excedentes a R$ 30,00, que não completem seus múltiplos,
                serão desprezados.
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* Modal: quantidade */}
      {productToSelect && !isSuccess && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4">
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
              className="h-12 w-full rounded-full bg-[#FC473D] text-sm font-black uppercase text-white hover:bg-[#e63c32]"
            >
              Adicionar Produto
            </button>
          </div>
        </div>
      )}

      {/* Modal: confirmação */}
      {showConfirmation && !isSuccess && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4">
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
              Lembre-se! Após finalizar o cadastro do cupom, você não
              poderá alterá-lo.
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
                  setShowConfirmation(false);
                  setSubmitError("");
                }}
                disabled={submitting}
                className="w-full rounded-full bg-[#FC473D] py-4 text-sm font-black uppercase tracking-wider text-white hover:bg-[#e63c32] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Voltar e refazer seleção
              </button>

              <button
                type="button"
                onClick={submitCoupon}
                disabled={submitting}
                className="w-full rounded-full bg-[#FC473D] py-4 text-sm font-black uppercase tracking-wider text-white hover:bg-[#e63c32] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? "Cadastrando..."
                  : "Finalizar cadastro de cupom"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: números da sorte */}
      {showLuckyNumbers && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 sm:p-6">
          <div className="relative flex max-h-[85vh] w-full max-w-[440px] flex-col rounded-lg bg-[#F2F2F2] px-8 py-10 shadow-2xl sm:px-10">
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

            <div className="flex-1 overflow-y-auto pr-2">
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
        </div>
      )}
    </>
  );
}
