"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronDown, FaChevronRight } from "react-icons/fa6";

export default function Faq({ faqs = [] }) {
  // Guarda o índice da pergunta aberta (null fecha todas)
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full scroll-mt-20 bg-[#231f20] px-4 py-16 sm:px-6 xl:px-16">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Card FAQ */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl lg:col-span-7 xl:col-span-8">
          {/* Topo Vermelho */}
          <div className="bg-[#FC473D] px-6 py-5 sm:px-10">
            <h2 className="text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">
              Dúvidas Frequentes
            </h2>
          </div>

          {/* Lista com as dúvidas cadastradas pelo admin */}
          <div className="divide-y divide-gray-100 p-6 sm:p-10">
            {faqs.length > 0 ? (
              faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                // Lê independente de o back enviar em português ou inglês
                const pergunta = faq.pergunta || faq.question || faq.titulo;
                const resposta = faq.resposta || faq.answer || faq.conteudo;

                return (
                  <div key={faq.id || index} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => toggleItem(index)}
                      className="flex w-full items-start gap-3 text-left font-bold text-[#231f20] transition-colors hover:text-[#FC473D]"
                    >
                      {/* Seta pequena fixa à esquerda */}
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center text-[#231f20]">
                        {isOpen ? (
                          <FaChevronDown className="h-3 w-3" />
                        ) : (
                          <FaChevronRight className="h-3 w-3" />
                        )}
                      </span>

                      <span className="text-sm font-bold leading-snug sm:text-base">
                        {pergunta}
                      </span>
                    </button>

                    {/* Resposta exibida ao expandir */}
                    {isOpen && resposta && (
                      <div className="ml-7 mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm">
                        <p className="whitespace-pre-line">{resposta}</p>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="py-6 text-center text-sm text-gray-400">
                Nenhuma dúvida frequente cadastrada no momento.
              </p>
            )}
          </div>
        </div>

        {/* Destaque VIP / Geladeira */}
        <div className="flex flex-col items-center justify-center lg:col-span-5 xl:col-span-4">
          <Image
            src="/hero-vip.png"
            alt="Destaque VIP da Promoção"
            width={420}
            height={520}
            className="h-auto w-full max-w-[380px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}