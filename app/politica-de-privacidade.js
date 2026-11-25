"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";

export default function Privacy() {
  const [policy, setPolicy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPrivacyPolicy() {
      try {
        const response = await fetch(
          "/api/wcmtpolitics/privacy-policy/",
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Não foi possível carregar a política.");
        }

        const data = await response.json();
        setPolicy(data);
      } catch (err) {
        console.error("Erro ao buscar política:", err);
        setError("Não foi possível carregar a política de privacidade.");
      } finally {
        setLoading(false);
      }
    }

    fetchPrivacyPolicy();
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#251F21] text-white">
      <Header />

      <section className="pt-[80px]">
        <div className="mx-auto flex w-full max-w-[1542px] flex-col items-center gap-10 px-4 py-12 2xl:flex-row 2xl:items-center 2xl:justify-center 2xl:gap-16">

          {/* Cartão de Política de Privacidade */}
          <div className="flex h-[840px] w-full max-w-[958px] flex-col overflow-hidden rounded-[20px] bg-white shadow-lg">

            {/* Título */}
            <h1 className="shrink-0 bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] text-white sm:px-8 sm:text-3xl">
              Política de privacidade
            </h1>

            {/* Conteúdo */}
            <div className="flex min-h-0 flex-1 flex-col items-center px-4 py-6 text-[#251F21] sm:px-8 sm:py-8">

              {loading && (
                <p className="py-6 text-sm">
                  Carregando política de privacidade...
                </p>
              )}

              {error && (
                <p className="py-6 text-center text-sm text-red-600">
                  {error}
                </p>
              )}

              {!loading && !error && policy?.pdf_url && (
                <div className="min-h-0 w-full flex-1 overflow-hidden border border-gray-300 bg-white">
                  <iframe
                    src={`${policy.pdf_url}#toolbar=0&navpanes=0&scrollbar=0`}
                    title="Política de Privacidade"
                    className="h-full w-full"
                  />
                </div>
              )}

              {!loading && !error && !policy?.pdf_url && (
                <p className="py-6 text-center text-sm">
                  Política de privacidade indisponível no momento.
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

      <Footer showSocial={true} />
    </main>
  );
}