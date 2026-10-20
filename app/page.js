import Image from "next/image";
import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
  FaWhatsapp,
  FaLinkedinIn,
} from "react-icons/fa6";
import Header from "./Header";
import Hero from "./Hero";
import Regulamento from "./Rules";
import Faq from "./Faq";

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
          {/* PASSO 1 */}
          <div className="flex flex-col items-center">
            <div className="relative flex w-full max-w-[420px] flex-col items-center rounded-xl border-4 border-white px-4 pb-6 pt-14 text-center sm:px-6 sm:pt-16">
              <span className="absolute -top-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#FF5700] bg-white text-4xl font-black text-[#FF5700] sm:-top-10 sm:h-20 sm:w-20 sm:text-5xl">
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
                className="h-auto w-full object-contain"
              />
            </div>

            <a
              href="#produtos"
              className="mt-5 text-base font-bold uppercase underline underline-offset-4"
            >
              Compre agora
            </a>
          </div>

          {/* PASSO 2 (sobe só no desktop) */}
          <div className="flex flex-col items-center xl:-mt-16">
            <div className="relative flex w-full max-w-[420px] flex-col items-center rounded-xl border-4 border-white px-4 pb-6 pt-14 text-center sm:px-6 sm:pt-16">
              <span className="absolute -top-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#FF5700] bg-white text-4xl font-black text-[#FF5700] sm:-top-10 sm:h-20 sm:w-20 sm:text-5xl">
                2
              </span>

              <h3 className="text-3xl font-black uppercase leading-none sm:text-4xl">
                Cadastre
              </h3>
              <p className="mb-4 mt-1 text-base font-bold uppercase leading-tight sm:text-lg">
                Seu cupom no site
                <br />
                ou pelo WhatsApp
              </p>

              {/* Ilustração do navegador feita só com Tailwind */}
              <div className="w-full overflow-hidden rounded-md bg-white shadow">
                <div className="flex items-center gap-1.5 border-b border-gray-200 px-3 py-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28c840]" />
                  <span className="ml-2 flex-1 truncate rounded-sm bg-gray-100 px-2 py-[3px] text-left text-[11px] font-normal normal-case text-gray-500">
                    promocatskillet.com.br
                  </span>
                </div>
                <div className="h-14 bg-[#FF5700]" />
              </div>
            </div>

            {/* Chamada Seara */}
            <div className="mt-8 flex items-center gap-3 sm:gap-4">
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
                <span className="text-2xl sm:text-3xl">dobra</span> suas
                chances
              </p>
            </div>
          </div>

          {/* PASSO 3 */}
          <div className="flex flex-col items-center">
            <div className="relative flex w-full max-w-[420px] flex-col items-center rounded-xl border-4 border-white px-4 pb-8 pt-14 text-center sm:px-6 sm:pt-16">
              <span className="absolute -top-8 flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#FF5700] bg-white text-4xl font-black text-[#FF5700] sm:-top-10 sm:h-20 sm:w-20 sm:text-5xl">
                3
              </span>

              <h3 className="text-3xl font-black uppercase leading-none sm:text-4xl">
                E concorra!
              </h3>

              <p className="mt-4 font-black uppercase leading-none text-[#FFD400]">
                <span className="text-xl sm:text-2xl">+ de </span>
                <span className="text-4xl sm:text-5xl">1 milhão</span>
                <span className="mt-2 block text-sm sm:text-base">
                  em prêmios e milhares
                </span>
                <span className="block text-sm sm:text-base">
                  de chances de ganhar
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUTOS PARTICIPANTES */}
      <section id="produtos" className="relative w-full scroll-mt-20 overflow-hidden">
        {/* Fundo + bancada */}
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

        {/* Produtos em cima da bancada */}
        <Image
          src="/produtos-participantes.png"
          alt="Produtos participantes da promoção"
          width={1400}
          height={500}
          className="absolute bottom-[12%] left-1/2 h-auto w-[92%] max-w-[1400px] -translate-x-1/2 md:w-[88%]"
        />
      </section>

      {/* REGULAMENTO */}
      <Regulamento />

      {/* FAQ */}
      <Faq />

      {/* RODAPÉ */}
      <footer className="px-4 py-10 sm:px-6">
        {/* Redes sociais */}
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {[
            { label: "Instagram", href: "#", Icon: FaInstagram },
            { label: "Facebook", href: "#", Icon: FaFacebookF },
            { label: "TikTok", href: "#", Icon: FaTiktok },
            { label: "X", href: "#", Icon: FaXTwitter },
            { label: "YouTube", href: "#", Icon: FaYoutube },
            { label: "WhatsApp", href: "#", Icon: FaWhatsapp },
            { label: "LinkedIn", href: "#", Icon: FaLinkedinIn },
          ].map(({ label, href, Icon }) => (
            <a
              key={label}
              href={label}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF453F]"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        {/* Links */}
        <nav className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-[11px] font-bold uppercase tracking-[1px]">
          <a href="#regulamento">Regulamento</a>
          <a href="#contato">Fale conosco</a>
          <a href="#faq">FAQ</a>
          <a href="#privacidade">Política de privacidade</a>
          <a href="#rte">RTE Seara</a>
        </nav>

        {/* Texto legal */}
        <p className="mx-auto max-w-[1100px] text-center text-[10px] leading-relaxed text-white/70">
          Imagens meramente ilustrativas. Certificados de Autorização SRE/ME
          XXXXXXXXXXXX e XXXXXXXXXXXXXXX. Promoção válida para pessoas físicas e
          residentes nos estados de São Paulo e Rio de Janeiro, com idade igual
          ou superior a 18 (dezoito) anos. Participação das 14h do dia
          29/06/2023 até as 14h do dia 02/08/2023. Limite de cadastro de R$
          900,00, independente do número de comprovantes fiscais por CPF.
          *Sorteio: do 1º ao 5º período de participação na Promoção, serão
          distribuídos 44 pares de ingressos para o The Town 2023, na categoria
          "gramado". No sorteio final, serão distribuídos 4 Pacotes de viagem
          para que o ganhador e 05 acompanhantes assistam a 1 show no The Town
          2023, em data a critério da Promotora. **Vale-brinde: serão
          distribuídos 45 prêmios instantâneos, sendo eles: 9 caixas de som, 9
          fones de ouvido sem fio, 9 Fritadeira Elétrica sem Óleo/Air Fryer, 18
          cartões pré-pago no valor de R$ 500,00 cada, imagens meramente
          ilustrativas. ***Para informações completas da Promoção, incluindo
          mais detalhes sobre o Passaporte Crocante, como condições e
          categorias de transporte, hospedagem e traslado, acesse os
          Regulamentos
        </p>
      </footer>
    </main>
  );
}