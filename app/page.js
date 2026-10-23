import Image from "next/image";
import Header from "./Header";
import Footer from "./Footer";
import Hero from "./Hero";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#231f20] text-white">
      <Header />

      {/* INÍCIO */}
      <div id="inicio" className="scroll-mt-20 pt-[80px]">
        <Hero />
      </div>

      {/* COMO PARTICIPAR */}
      <section
        id="como-participar"
        className="scroll-mt-20 bg-[#FC473D] px-4 py-12 sm:px-6 md:py-16"
      >
        <h2 className="mb-20 text-center text-3xl font-black uppercase tracking-[1px] sm:text-4xl xl:mb-36">
          Veja como participar
        </h2>

        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-20 xl:grid-cols-3 xl:gap-12">

          {/* PASSO 1 — COMPRE */}
          <div className="flex flex-col items-center">
            <div className="relative flex w-full max-w-[420px] flex-col items-center rounded-xl border-4 border-white px-4 pb-6 pt-14 text-center sm:px-6 sm:pt-16">
              {/* Numeração */}
              <span className="absolute -top-10 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-white bg-[#FF5700] text-5xl font-black text-white sm:h-24 sm:w-24 sm:text-6xl">
                1
              </span>

              <h3 className="text-3xl font-black uppercase leading-none sm:text-4xl">
                Compre
              </h3>

              <p className="mb-4 mt-1 text-lg font-bold uppercase leading-tight sm:text-xl">
                Produtos Cats
              </p>

              <Image
                src="/produtos-cats.png"
                alt="Produtos Cats"
                width={360}
                height={160}
                className="sombra-produtos h-auto w-full object-contain"
              />
            </div>

            <a
              href="#produtos"
              className="mt-5 text-base font-bold uppercase underline underline-offset-4"
            >
              Compre agora
            </a>
          </div>

          {/* PASSO 2 — CADASTRE */}
          <div className="flex flex-col items-center xl:-mt-16">
            <div className="relative flex w-full max-w-[420px] flex-col items-center">
              {/* Numeração */}
              <span className="absolute -top-10 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-white bg-[#FF5700] text-5xl font-black text-white sm:h-24 sm:w-24 sm:text-6xl">
                2
              </span>

              {/* Card de cadastro */}
              <div className="flex w-full flex-col items-center rounded-xl border-4 border-white px-4 pb-0 pt-14 text-center sm:px-6 sm:pt-16">
                <h3 className="text-3xl font-black uppercase leading-none sm:text-4xl">
                  Cadastre
                </h3>

                <p className="mb-4 mt-1 text-base font-bold uppercase leading-tight sm:text-lg">
                  Seu cupom no site
                  <br />
                  ou pelo WhatsApp
                </p>

                {/* Imagem exportada do Figma */}
                <Image
                  src="/card-cadastroo.png"
                  alt="Cadastre seu cupom no site ou pelo WhatsApp"
                  width={598}
                  height={180}
                  className="block h-auto w-[calc(100%+2rem)] max-w-none object-contain sm:w-[calc(100%+3rem)]"
                />
              </div>
            </div>

            {/* Chamada Seara — desktop */}
            <div className="mt-8 hidden items-center gap-3 sm:gap-4 xl:flex">
              <Image
                src="/salsicha-seara.png"
                alt="Salsicha Seara"
                width={160}
                height={160}
                className="h-28 w-28 shrink-0 object-contain sm:h-40 sm:w-40"
              />

              <p className="max-w-[200px] text-left text-lg font-black uppercase leading-tight sm:max-w-[240px] sm:text-xl">
                Salsicha Seara
                <br />
                <span className="text-2xl sm:text-3xl">dobra</span> suas chances
              </p>
            </div>
          </div>

          {/* PASSO 3 — CONCORRA */}
          <div className="flex flex-col items-center">
            <div className="relative flex w-full max-w-[420px] flex-col items-center rounded-xl border-4 border-white px-4 pb-8 pt-14 text-center sm:px-6 sm:pt-16">
              {/* Numeração */}
              <span className="absolute -top-10 left-1/2 z-10 flex h-20 w-20 -translate-x-1/2 items-center justify-center rounded-full border-[5px] border-white bg-[#FF5700] text-5xl font-black text-white sm:h-24 sm:w-24 sm:text-6xl">
                3
              </span>

              <h3 className="text-3xl font-black uppercase leading-none sm:text-4xl">
                E concorra!
              </h3>

              {/* Arte exportada do Figma */}
              <Image
                src="/premios-1-milhao.png"
                alt="Mais de 1 milhão em prêmios e milhares de chances de ganhar"
                width={420}
                height={150}
                className="mt-4 h-auto w-full object-contain"
              />
            </div>

            {/* Chamada Seara — telas menores */}
            <div className="mt-8 flex items-center gap-3 sm:gap-4 xl:hidden">
              <Image
                src="/salsicha-seara.png"
                alt="Salsicha Seara"
                width={160}
                height={160}
                className="h-28 w-28 shrink-0 object-contain sm:h-40 sm:w-40"
              />

              <p className="max-w-[200px] text-left text-lg font-black uppercase leading-tight sm:max-w-[240px] sm:text-xl">
                Salsicha Seara
                <br />
                <span className="text-2xl sm:text-3xl">dobra</span> suas chances
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUTOS PARTICIPANTES */}
      <section
        id="produtos"
        className="relative w-full scroll-mt-20 overflow-hidden"
      >
        {/* Fundo e bancada */}
        <Image
          src="/fundo-bancada.png"
          alt=""
          width={1632}
          height={930}
          className="h-auto w-full"
        />

        {/* Título */}
        <h2 className="absolute left-0 right-0 top-[8%] text-center text-lg font-black uppercase tracking-[1px] text-[#FF453F] sm:text-2xl md:text-3xl">
          Produtos participantes
        </h2>

        {/* Produtos sobre a bancada */}
        <Image
          src="/produtos-participantes.png"
          alt="Produtos participantes da promoção"
          width={1400}
          height={500}
          className="sombra-produtos absolute bottom-[12%] left-1/2 h-auto w-[92%] max-w-[1400px] -translate-x-1/2 md:w-[88%]"
        />
      </section>

      <Footer />
    </main>
  );
}