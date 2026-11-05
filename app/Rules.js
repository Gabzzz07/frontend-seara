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
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-16">

          {/* Cartão */}
          <div className="w-full overflow-hidden rounded-xl bg-white shadow-lg">
            <h1 className="bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] sm:px-8 sm:text-3xl">
              Regulamento
            </h1>

            <div className="flex flex-col items-center px-4 py-6 text-[#251F21] sm:px-8 sm:py-8">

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
                <div className="h-[500px] w-full overflow-hidden border border-gray-300 bg-white sm:h-[600px]">
                  <iframe
                    src={`${rules.pdf_url}#toolbar=0&navpanes=0&scrollbar=0`}
                    title="Regulamento da promoção"
                    className="h-full w-full"
                  />
                </div>
              )}

              {!loading && !error && !rules?.pdf_url && (
                <p className="py-6 text-center text-sm">
                  Regulamento indisponível no momento.
                </p>
              )}

            </div>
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