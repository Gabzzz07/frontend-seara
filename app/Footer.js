
"use client";

import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa6";

const socials = [
  { name: "Instagram", href: "#", icon: FaInstagram },
  { name: "Facebook", href: "#", icon: FaFacebookF },
  { name: "TikTok", href: "#", icon: FaTiktok },
  { name: "X", href: "#", icon: FaXTwitter },
  { name: "YouTube", href: "#", icon: FaYoutube },
  { name: "Pinterest", href: "#", icon: FaPinterestP },
  { name: "LinkedIn", href: "#", icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="bg-[#251F21] px-4 py-10 sm:px-6">

      {/* Redes sociais */}
      <div
        id="redes-sociais"
        className="mb-8 flex flex-wrap items-center justify-center gap-5 sm:gap-8"
      >
        {socials.map(({ name, href, icon: Icon }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex h-[52px] w-[52px] shrink-0
              items-center justify-center
              rounded-full bg-[#FC473D]
              text-white
              transition-all duration-200
              hover:scale-110 hover:bg-[#FC473D            "
          >
            <Icon className="text-[23px]" />
          </a>
        ))}
      </div>

      {/* Links */}
      <nav className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-[11px] font-bold uppercase tracking-[1px] text-white">
        <a href="/regulamento">Regulamento</a>
        <a href="/faq">FAQ</a>
        <a href="/politica-de-privacidade">
          Política de privacidade
        </a>
      </nav>

      {/* Informações legais */}
      <p className="mx-auto max-w-[1100px] text-center text-[10px] leading-relaxed text-white/70">
        Imagens meramente ilustrativas. Certificados de Autorização SRE/ME
        XXXXXXXXXXXX e XXXXXXXXXXXXXXX. Promoção válida para pessoas físicas e
        residentes nos estados de São Paulo e Rio de Janeiro, com idade igual ou
        superior a 18 (dezoito) anos. Participação das 14h do dia 29/06/2023 até
        as 14h do dia 02/08/2023. Limite de cadastro de R$ 900,00, independente
        do número de comprovantes fiscais por CPF. *Sorteio: do 1º ao 5º período
        de participação na Promoção, serão distribuídos 44 pares de ingressos
        para o The Town 2023, na categoria "gramado". No sorteio final, serão
        distribuídos 4 Pacotes de viagem para que o ganhador e 05 acompanhantes
        assistam a 1 show no The Town 2023, em data a critério da Promotora.
        **Vale-brinde: serão distribuídos 45 prêmios instantâneos, sendo eles: 9
        caixas de som, 9 fones de ouvido sem fio, 9 Fritadeira Elétrica sem
        Óleo/Air Fryer, 18 cartões pré-pago no valor de R$ 500,00 cada, imagens
        meramente ilustrativas. ***Para informações completas da Promoção,
        incluindo mais detalhes sobre o Passaporte Crocante, como condições e
        categorias de transporte, hospedagem e traslado, acesse os Regulamentos
      </p>
    </footer>
  );
}
