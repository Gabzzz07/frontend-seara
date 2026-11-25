
"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { apiFetch } from "./lib/apiFetch.js";

import {
  FaChevronUp,
  FaChevronDown,
  FaReceipt,
  FaXmark,
} from "react-icons/fa6";

function formatDate(date) {
  if (!date) return "Não informada";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Não informada";
  }

  return parsedDate.toLocaleDateString("pt-BR");
}

function formatDateTime(date) {
  if (!date) return "Não informada";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Não informada";
  }

  return parsedDate.toLocaleDateString("pt-BR");
}

export default function ProfileDrawer({
  open,
  onClose,
  onOpenCupom,
  coupons = [],
}) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [activeView, setActiveView] = useState("list");
  const [selectedCupom, setSelectedCupom] = useState(null);
  const [userName, setUserName] = useState("");

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedName = Cookies.get("user_name");

    if (savedName) {
      setUserName(
        decodeURIComponent(savedName).trim().split(/\s+/)[0]
      );
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function loadInvoices() {
      try {
        setLoading(true);
        setError("");

        const response = await apiFetch(
          "/api/promotions/invoices/",
          {
            method: "GET",
          }
        );

        if (!response.ok) {
          throw new Error("Não foi possível carregar seus cupons.");
        }

        const data = await response.json();

        if (!cancelled) {
          setInvoices(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        console.error("Erro ao carregar cupons:", err);

        if (!cancelled) {
          setError(
            err.message || "Ocorreu um erro ao carregar seus cupons."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadInvoices();

    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) return null;

  const displayCoupons = invoices.map((invoice) => ({
    id: invoice.id,
    numero: invoice.invoice_number,
    couponCode: invoice.coupon_code,
    cnpj: invoice.cnpj,
    data: invoice.purchase_date,
    registrationDate: invoice.created_at,
    products: (invoice.items || []).map((item) => ({
      name: item.product_name || `Produto ${item.product}`,
      qty: item.quantity,
    })),
    luckyNumbers: (invoice.numbers || []).map(
      (number) => number.number
    ),
    image: invoice.image_url || invoice.image,
    numberQuantity: invoice.number_quantity,
  }));

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleOpenProducts = (cupom) => {
    setSelectedCupom(cupom);
    setActiveView("products");
  };

  const handleOpenLuckyNumbers = (cupom) => {
    setSelectedCupom(cupom);
    setActiveView("luckyNumbers");
  };

  const handleBackToList = () => {
    setActiveView("list");
    setSelectedCupom(null);
  };

  const handleOpenImage = (image) => {
    if (image) {
      window.open(image, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      {/* Overlay escuro */}
      <div
        className="fixed inset-0 z-[60] bg-black/60 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer lateral único */}
      <div className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-[620px] flex-col overflow-y-auto bg-[#F2F2F2] shadow-2xl">

        {/* Vista 1: Lista principal de cupons */}
        {activeView === "list" && (
          <>
            {/* Cabeçalho vermelho */}
            <div className="relative shrink-0 bg-[#FC473D] px-8 py-8 text-white">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-6 top-8 text-white transition-opacity hover:opacity-80"
                aria-label="Fechar painel"
              >
                <FaChevronUp size={24} />
              </button>

              <h2 className="text-2xl font-black uppercase tracking-wider">
                Olá, {userName || "usuário"}!
              </h2>

              <p className="mt-1 text-sm font-medium">
                É bom ter você aqui!
              </p>
            </div>

            {/* Corpo do painel */}
            <div className="flex-1 p-8">
              <h3 className="text-base font-black uppercase tracking-wider text-[#251F21]">
                Meus Cupons e Números
              </h3>

              <p className="mb-8 mt-2 text-xs text-gray-600">
                Confira abaixo o seu histórico da sua participação.
              </p>

              {/* Carregamento */}
              {loading && (
                <div className="py-10 text-center">
                  <p className="text-sm font-bold text-gray-500">
                    Carregando seus cupons...
                  </p>
                </div>
              )}

              {/* Erro */}
              {!loading && error && (
                <div className="mb-6 rounded-xl bg-white p-5 text-center shadow-sm">
                  <p className="text-sm font-bold text-red-500">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setInvoices([]);
                      setError("");
                      setLoading(true);

                      apiFetch("/api/promotions/invoices/", {
                        method: "GET",
                      })
                        .then(async (response) => {
                          if (!response.ok) {
                            throw new Error(
                              "Não foi possível carregar seus cupons."
                            );
                          }

                          const data = await response.json();
                          setInvoices(Array.isArray(data) ? data : []);
                        })
                        .catch((err) => {
                          setError(err.message);
                        })
                        .finally(() => {
                          setLoading(false);
                        });
                    }}
                    className="mt-3 text-xs font-black uppercase text-[#FC473D] hover:opacity-70"
                  >
                    Tentar novamente
                  </button>
                </div>
              )}

              {/* Estado vazio */}
              {!loading && !error && displayCoupons.length === 0 && (
                <div className="rounded-xl bg-white px-5 py-10 text-center shadow-sm">
                  <FaReceipt
                    size={30}
                    className="mx-auto mb-4 text-gray-300"
                  />

                  <p className="text-sm font-black uppercase text-[#251F21]">
                    Você ainda não possui cupons
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    Cadastre sua primeira nota fiscal para participar!
                  </p>
                </div>
              )}

              {/* Lista de cupons */}
              {!loading && !error && displayCoupons.length > 0 && (
                <div className="mb-10 flex flex-col gap-4">
                  {displayCoupons.map((cupom, idx) => {
                    const isExpanded = expandedIndex === idx;

                    const totalProdutos =
                      cupom.products.reduce(
                        (acc, product) => acc + (product.qty || 0),
                        0
                      );

                    return (
                      <div
                        key={cupom.id}
                        className="flex flex-col rounded-xl bg-white p-4 shadow-sm transition-all"
                      >
                        {/* Cabeçalho do card */}
                        <div
                          className="flex cursor-pointer items-center justify-between"
                          onClick={() => toggleExpand(idx)}
                        >
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-black uppercase text-[#251F21]">
                              Cupom Fiscal
                            </span>

                            <span className="text-[8px] font-bold uppercase text-gray-400">
                              Cadastro em:{" "}
                              {formatDateTime(cupom.registrationDate)}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="flex flex-col items-end gap-0.5">
                              <span className="text-[9px] font-black uppercase text-[#251F21]">
                                {totalProdutos}{" "}
                                {totalProdutos === 1
                                  ? "Produto"
                                  : "Produtos"}
                              </span>

                              <span className="text-[9px] font-bold text-gray-500">
                                {cupom.luckyNumbers.length}{" "}
                                {cupom.luckyNumbers.length === 1
                                  ? "Número da sorte"
                                  : "Números da sorte"}
                              </span>
                            </div>

                            <FaChevronDown
                              size={12}
                              className={`text-[#251F21] transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </div>
                        </div>

                        {/* Conteúdo expandido */}
                        {isExpanded && (
                          <div className="mt-3 border-t border-gray-200 pt-3">
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                              <div className="flex flex-col gap-1 text-[8px] font-bold uppercase text-gray-600">
                                <p>
                                  <span className="text-gray-800">
                                    Número da Nota Fiscal:
                                  </span>{" "}
                                  {cupom.numero || "Não informado"}
                                </p>

                                <p>
                                  <span className="text-gray-800">
                                    CNPJ:
                                  </span>{" "}
                                  {cupom.cnpj || "Não informado"}
                                </p>

                                <p>
                                  <span className="text-gray-800">
                                    Data da Nota Fiscal:
                                  </span>{" "}
                                  {formatDate(cupom.data)}
                                </p>

                                <p>
                                  <span className="text-gray-800">
                                    Código do Cupom:
                                  </span>{" "}
                                  {cupom.couponCode || "Em processamento"}
                                </p>
                              </div>

                              {/* Botões de ação */}
                              <div className="mt-1 flex shrink-0 flex-col gap-1.5 sm:mt-0 sm:items-end">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleOpenProducts(cupom)
                                  }
                                  className="flex h-[28px] w-[160px] items-center justify-center rounded-full border border-[#FC473D] bg-white text-[8px] font-black uppercase tracking-wider text-[#FC473D] shadow-sm transition-all hover:bg-[#FC473D] hover:text-white"
                                >
                                  PRODUTOS NESSE CUPOM
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleOpenLuckyNumbers(cupom)
                                  }
                                  className="flex h-[28px] w-[160px] items-center justify-center rounded-full border border-[#FC473D] bg-white text-[8px] font-black uppercase tracking-wider text-[#FC473D] shadow-sm transition-all hover:bg-[#FC473D] hover:text-white"
                                >
                                  NÚMEROS DA SORTE
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleOpenImage(cupom.image)
                                  }
                                  disabled={!cupom.image}
                                  className="flex h-[28px] w-[160px] items-center justify-center gap-1 rounded-full bg-[#FC473D] text-[8px] font-black uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#FC473D] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                  <FaReceipt
                                    size={10}
                                    className="shrink-0"
                                  />
                                  IMAGEM ENVIADA
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onOpenCupom) onOpenCupom();
                  }}
                  className="w-full max-w-[320px] rounded-full bg-[#FC473D] py-4 text-xs font-black uppercase tracking-widest text-white shadow-md transition-all hover:scale-105 hover:bg-[#FC473D]"
                >
                  Cadastrar Cupom Fiscal
                </button>
              </div>
            </div>
          </>
        )}

        {/* Vista 2: Produtos nesse cupom */}
        {activeView === "products" && selectedCupom && (
          <div className="drawer-content-slide flex h-full flex-col px-10 py-12">
            <button
              type="button"
              onClick={handleBackToList}
              aria-label="Voltar"
              className="absolute right-6 top-8 text-gray-800 transition-opacity hover:opacity-70"
            >
              <FaXmark size={24} />
            </button>

            <h2 className="text-xl font-black uppercase tracking-wide text-[#251F21]">
              Produtos nesse cupom
            </h2>

            <p className="mt-2 text-xs font-medium text-gray-600">
              Esses foram os produtos cadastrados neste cupom.
            </p>

            <hr className="my-6 border-gray-300" />

            <div className="flex-1 overflow-y-auto pr-2">
              <div className="flex flex-col gap-6">
                {selectedCupom.products.map((prod, pIdx) => (
                  <div
                    key={pIdx}
                    className="border-b border-gray-300 pb-5 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-sm font-black uppercase tracking-wide text-[#251F21]">
                      {prod.name}
                    </h3>

                    <p className="mt-2 text-xs font-bold text-gray-500">
                      <span className="font-black text-[#251F21]">
                        Quantidade:
                      </span>{" "}
                      {prod.qty} unidades
                    </p>
                  </div>
                ))}

                {selectedCupom.products.length === 0 && (
                  <p className="text-xs text-gray-500">
                    Nenhum produto encontrado neste cupom.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Vista 3: Números da sorte */}
        {activeView === "luckyNumbers" && selectedCupom && (
          <div className="drawer-content-slide flex h-full flex-col px-10 py-12">
            <button
              type="button"
              onClick={handleBackToList}
              aria-label="Voltar"
              className="absolute right-6 top-8 text-gray-800 transition-opacity hover:opacity-70"
            >
              <FaXmark size={24} />
            </button>

            <h2 className="text-xl font-black uppercase tracking-wide text-[#251F21]">
              Números da Sorte
            </h2>

            <p className="mt-2 text-xs font-medium text-gray-600">
              Esses são os números da sorte deste cupom.
            </p>

            <hr className="my-6 border-gray-300" />

            <div className="flex-1 overflow-y-auto pr-2">
              <ul className="flex flex-col text-sm font-black text-[#251F21]">
                {selectedCupom.luckyNumbers.map((numero, idx) => (
                  <li
                    key={idx}
                    className="border-b border-gray-300 py-3.5 tracking-widest last:border-b-0"
                  >
                    {numero}
                  </li>
                ))}
              </ul>

              {selectedCupom.luckyNumbers.length === 0 && (
                <p className="text-xs text-gray-500">
                  Os números da sorte ainda estão sendo gerados.
                  Consulte novamente em alguns instantes.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
