"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";

export default function Rules() {
  const [rules, setRules] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRules() {
      try {
        const response = await fetch(
          "/api/wcmtpolitics/rules/",
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Não foi possível carregar o regulamento.");
        }

        const data = await response.json();
        setRules(data);
      } catch (err) {
        console.error("Erro ao buscar regulamento:", err);
        setError("Não foi possível carregar o regulamento.");
      } finally {
        setLoading(false);
      }
    }

    fetchRules();
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#251F21] text-white">
      <Header />

      <section className="pt-[80px]">
        <div className="mx-auto flex w-full max-w-[1542px] flex-col items-center gap-10 px-4 py-12 2xl:flex-row 2xl:items-center 2xl:justify-center 2xl:gap-16">

          {/* Cartão de Regulamento */}
          <div className="flex h-[840px] w-full max-w-[958px] flex-col overflow-hidden rounded-[20px] bg-white shadow-lg">

            {/* Título */}
            <h1 className="shrink-0 bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] text-white sm:px-8 sm:text-3xl">
              Regulamento
            </h1>

            {/* Conteúdo */}
            <div className="flex min-h-0 flex-1 flex-col items-center px-4 py-6 text-[#251F21] sm:px-8 sm:py-8">

              {loading && (
                <p className="py-6 text-sm">
                  Carregando regulamento...
                </p>
              )}

              {error && (
                <p className="py-6 text-center text-sm text-red-600">
                  {error}
                </p>
              )}

              {!loading && !error && rules?.pdf_url && (
                <>
                  {/* Visualização do PDF */}
                  <div className="min-h-0 w-full flex-1 overflow-hidden bg-white">
                    <iframe
                      src={`${rules.pdf_url}#toolbar=0&navpanes=0&scrollbar=0`}
                      title="Regulamento da promoção"
                      className="h-full w-full"
                    />
                  </div>

                  {/* Botão de download */}
                  <a
                    href={rules.pdf_url}
                    download="regulamento.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 flex h-[68px] w-full max-w-[405px] shrink-0 items-center justify-center rounded-full bg-[#FC473D] text-xl font-black uppercase text-white transition-colors hover:bg-[#e83d35]"
                  >
                    BAIXAR PDF
                  </a>
                </>
              )}

              {!loading && !error && !rules?.pdf_url && (
                <p className="py-6 text-center text-sm">
                  Regulamento indisponível no momento.
                </p>
              )}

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