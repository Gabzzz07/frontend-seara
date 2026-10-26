import Image from "next/image";
import Header from "./Header";   
import Footer from "./Footer";


export default function Rules() {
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
              {/* Caixa de rolagem com o texto do regulamento */}
              <div className="h-[300px] w-full overflow-y-auto border border-gray-300 bg-white px-5 py-5 text-[11px] leading-relaxed sm:h-[340px] sm:px-8 sm:text-xs">
                <h2 className="text-center font-bold uppercase underline">
                  Regulamento da promoção
                </h2>
                <p className="mb-6 mt-3 text-center font-bold uppercase">
                  &quot;Promoção Bora pro Show Allianz&quot;
                </p>

                <h3 className="mb-2 font-bold uppercase">
                  1. Dados da promotora:
                </h3>
                <p className="mb-6">
                  <strong>1.1. ALLIANZ SEGUROS S.A</strong>, situada na Rua
                  Eugênio de Medeiros nº 303, andares 1º parte, 2º ao 8º, 15º e
                  16º, Pinheiros, São Paulo - CEP: 05425-000, inscrita no
                  CNPJ/ME nº 61.573.796/0001-66, doravante adiante, apenas como{" "}
                  <strong>&quot;Promotora&quot;</strong>.
                </p>

                <h3 className="mb-2 font-bold uppercase">
                  2. Modalidade da operação:
                </h3>
                <p className="mb-6">
                  <strong>2.1.</strong> Assemelhada a Sorteio.
                </p>

                <h3 className="mb-2 font-bold uppercase">
                  3. Área de execução da promoção:
                </h3>
                <p className="mb-6">
                  <strong>3.1.</strong> Em todo Território Nacional.
                </p>
              </div>

              <a
                href="/regulamento.pdf"
                download
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#FC473D] px-10 py-3 text-sm font-black uppercase tracking-[1px] text-white transition hover:brightness-110"
              >
                Baixar PDF
              </a>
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