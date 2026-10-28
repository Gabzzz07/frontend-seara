"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import {
  FaChevronUp,
  FaChevronDown,
  FaReceipt,
  FaXmark,
} from "react-icons/fa6";

const mockCouponsDefault = [
  {
    numero: "0000 0000 0000 00",
    cnpj: "0000 0000 0000 00",
    data: "00/00/0000",
    products: [
      {
        name: "Empanado Chicken Crispy Supreme Seara - 300g",
        qty: 10,
        price: 5.22,
      },
      {
        name: "Filé de Frango à Milanesa Seara - 400g",
        qty: 10,
        price: 5.22,
      },
    ],
    luckyNumbers: Array(8).fill("0000 00000"),
  },
];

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

  useEffect(() => {
    const savedName = Cookies.get("user_name");

    if (savedName) {
      setUserName(decodeURIComponent(savedName).trim().split(/\s+/)[0]);
    }
  }, []);

  if (!open) return null;

  const displayCoupons =
    coupons.length > 0 ? coupons : mockCouponsDefault;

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

              {/* Lista de cupons */}
              <div className="mb-10 flex flex-col gap-4">
                {displayCoupons.map((cupom, idx) => {
                  const isExpanded = expandedIndex === idx;

                  const totalProdutos =
                    cupom.products?.reduce(
                      (acc, p) => acc + (p.qty || 1),
                      0
                    ) || 2;

                  const valorTotal =
                    cupom.products?.reduce(
                      (acc, p) => acc + p.price * (p.qty || 1),
                      0
                    ) || 70.2;

                  return (
                    <div
                      key={idx}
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
                            Cadastro em: {cupom.data || "00/00/0000"}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex flex-col items-end gap-0.5">
                            <span className="text-[9px] font-black uppercase text-[#251F21]">
                              {totalProdutos}{" "}
                              {totalProdutos === 1 ? "Produto" : "Produtos"}
                            </span>

                            <span className="text-[11px] font-black text-[#251F21]">
                              R$ {valorTotal.toFixed(2).replace(".", ",")}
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
                                {cupom.numero || "0000 0000 0000 00"}
                              </p>

                              <p>
                                <span className="text-gray-800">CNPJ:</span>{" "}
                                {cupom.cnpj || "0000 0000 0000 00"}
                              </p>

                              <p>
                                <span className="text-gray-800">
                                  Data da Nota Fiscal:
                                </span>{" "}
                                {cupom.data || "00/00/0000"}
                              </p>
                            </div>

                            {/* Botões de ação */}
                            <div className="mt-1 flex shrink-0 flex-col gap-1.5 sm:mt-0 sm:items-end">
                              <button
                                type="button"
                                onClick={() => handleOpenProducts(cupom)}
                                className="flex h-[28px] w-[160px] items-center justify-center rounded-full border border-[#FC473D] bg-white text-[8px] font-black uppercase tracking-wider text-[#FC473D] shadow-sm transition-all hover:bg-[#FC473D] hover:text-white"
                              >
                                PRODUTOS NESSE CUPOM
                              </button>

                              <button
                                type="button"
                                onClick={() => handleOpenLuckyNumbers(cupom)}
                                className="flex h-[28px] w-[160px] items-center justify-center rounded-full border border-[#FC473D] bg-white text-[8px] font-black uppercase tracking-wider text-[#FC473D] shadow-sm transition-all hover:bg-[#FC473D] hover:text-white"
                              >
                                NÚMEROS DA SORTE
                              </button>

                              <button
                                type="button"
                                className="flex h-[28px] w-[160px] items-center justify-center gap-1 rounded-full bg-[#FC473D] text-[8px] font-black uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#e63c32]"
                              >
                                <FaReceipt size={10} className="shrink-0" />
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

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    if (onOpenCupom) onOpenCupom();
                  }}
                  className="w-full max-w-[320px] rounded-full bg-[#FC473D] py-4 text-xs font-black uppercase tracking-widest text-white shadow-md transition-all hover:scale-105 hover:bg-[#e63c32]"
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
                {selectedCupom.products?.map((prod, pIdx) => {
                  const valorTotalProd = (
                    prod.price * prod.qty
                  )
                    .toFixed(2)
                    .replace(".", ",");

                  return (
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

                      <p className="text-xs font-bold text-gray-500">
                        <span className="font-black text-[#251F21]">
                          Valor:
                        </span>{" "}
                        R$ {valorTotalProd}
                      </p>
                    </div>
                  );
                })}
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
                {(selectedCupom.luckyNumbers ||
                  Array(8).fill("0000 00000")).map((numero, idx) => (
                  <li
                    key={idx}
                    className="border-b border-gray-300 py-3.5 tracking-widest last:border-b-0"
                  >
                    {numero}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
