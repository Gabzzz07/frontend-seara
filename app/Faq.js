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

        // Suporta tanto uma lista direta quanto uma resposta paginada.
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
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-16">

          {/* Cartão */}
          <div className="w-full min-w-0 overflow-hidden rounded-xl bg-white shadow-lg">
            <h1 className="bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] sm:px-8 sm:text-3xl">
              Dúvidas frequentes
            </h1>

            <ul className="divide-y divide-gray-100 px-4 py-4 text-[#251F21] sm:px-8 sm:py-6">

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
                  <details className="group py-3" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start gap-3 text-xs font-bold leading-snug marker:content-none [&::-webkit-details-marker]:hidden sm:text-sm">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-4 w-4 shrink-0 -rotate-90 transition-transform group-open:rotate-0"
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

                    <div className="mt-2 pl-7">
                      <p className="text-xs leading-relaxed text-[#251F21]/80 sm:text-sm">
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

          {/* Geladeira */}
          <div className="flex justify-center">
            <Image
              src="/geladas-vip.png"
              alt="Geladeira Catskillet - Te leva pro VIP do Big Brother Brasil"
              width={520}
              height={640}
              priority
              className="h-auto w-full max-w-[320px] object-contain sm:max-w-[420px] lg:max-w-[520px]"
            />
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}