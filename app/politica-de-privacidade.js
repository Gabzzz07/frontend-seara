import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";

// Coloque o PDF em public/ com este nome (ou altere o caminho aqui).
const PDF_URL = "/politica-de-privacidade.pdf";

export default function Privacy() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#231f20] text-white">
      <Header />

      <section className="pt-[80px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-16">
          {/* Cartão */}
          <div className="w-full overflow-hidden rounded-xl bg-white shadow-lg">
            <h1 className="bg-[#FC473D] px-6 py-5 text-2xl font-black uppercase tracking-[1px] sm:px-8 sm:text-3xl">
              Política de privacidade
            </h1>

            <div className="flex flex-col items-center px-4 py-6 text-[#231f20] sm:px-8 sm:py-8">
              {/* Caixa com o PDF da política de privacidade */}
              <div className="h-[300px] w-full overflow-hidden border border-gray-300 bg-white sm:h-[340px]">
                <iframe
                  src={`${PDF_URL}#view=FitH`}
                  title="Política de privacidade"
                  className="h-full w-full"
                />
              </div>

              <a
                href={PDF_URL}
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

      <Footer showSocial={false} />
    </main>
  );
}