"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";

export default function Faq() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchFaqs() {
      try {
        const response = await fetch("/api/wcmtpolitics/faqs/", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Não foi possível carregar as perguntas.");
        }

        const data = await response.json();
        setFaqs(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        console.error("Erro ao buscar FAQ:", err);
        setError("Não foi possível carregar as dúvidas frequentes.");
      } finally {
        setLoading(false);
      }
    }

    fetchFaqs();
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#251F21] text-white">
      <Header />

      <section className="pt-[80px]">
        <div className="mx-auto flex w-full max-w-[1542px] flex-col items-center gap-10 px-4 py-12 2xl:flex-row 2xl:items-center 2xl:justify-center 2xl:gap-16">

          {/* Cartão de Dúvidas Frequentes */}
          <div className="flex h-[840px] w-full max-w-[958px] flex-col overflow-hidden rounded-[20px] bg-white shadow-lg">

            {/* Título */}
            <h1 className="shrink-0 bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] text-white sm:px-8 sm:text-3xl">
              Dúvidas frequentes
            </h1>

            {/* Conteúdo */}
            <div className="flex min-h-0 flex-1 flex-col text-[#251F21]">

              <ul className="min-h-0 flex-1 divide-y divide-gray-100 overflow-y-auto px-4 py-4 sm:px-8 sm:py-6">

                {loading && (
                  <li className="py-6 text-center text-sm">
                    Carregando perguntas...
                  </li>
                )}

                {error && (
                  <li className="py-6 text-center text-sm text-red-600">
                    {error}
                  </li>
                )}

                {!loading && !error && faqs.length === 0 && (
                  <li className="py-6 text-center text-sm">
                    Nenhuma dúvida frequente disponível no momento.
                  </li>
                )}

                {!loading && !error && faqs.map((faq, i) => (
                  <li key={faq.id}>
                    <details className="group py-4" open={i === 0}>
                      <summary className="flex cursor-pointer list-none items-start gap-3 text-sm font-bold leading-relaxed marker:content-none [&::-webkit-details-marker]:hidden sm:text-base">

                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="mt-1 h-4 w-4 shrink-0 -rotate-90 transition-transform group-open:rotate-0"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>

                        <span>
                          {i + 1}. {faq.question}
                        </span>
                      </summary>

                      <div className="mt-3 pl-7">
                        <p className="text-sm leading-relaxed text-[#251F21]/80 sm:text-base">
                          {faq.answer}
                        </p>

                        {faq.image_url && (
                          <img
                            src={faq.image_url}
                            alt={`Imagem relacionada a ${faq.question}`}
                            className="mt-4 h-auto max-w-full rounded-lg object-contain"
                          />
                        )}
                      </div>
                    </details>
                  </li>
                ))}

              </ul>
            </div>
          </div>

          {/* Geladeira */}
          <div className="flex w-full justify-center 2xl:w-[520px] 2xl:shrink-0">
            <Image
              src="/geladas-vip.png"
              alt="Geladeira Catskillet - Te leva pro VIP do Big Brother Brasil"
              width={520}
              height={640}
              priority
              className="h-auto w-full max-w-[320px] object-contain sm:max-w-[420px] 2xl:max-w-[520px]"
            />
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}