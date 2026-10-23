import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
  FaWhatsapp,
  FaLinkedinIn,
} from "react-icons/fa6";

const socials = [
  { label: "Instagram", href: "#", Icon: FaInstagram },
  { label: "Facebook", href: "#", Icon: FaFacebookF },
  { label: "TikTok", href: "#", Icon: FaTiktok },
  { label: "X", href: "#", Icon: FaXTwitter },
  { label: "YouTube", href: "#", Icon: FaYoutube },
  { label: "WhatsApp", href: "#", Icon: FaWhatsapp },
  { label: "LinkedIn", href: "#", Icon: FaLinkedinIn },
];

/**
 * Rodapé compartilhado.
 * showSocial: mostra os ícones de redes sociais (home).
 * Nas páginas internas use <Footer showSocial={false} />.
 */
export default function Footer({ showSocial = true }) {
  return (
    <footer className="bg-[#171415] px-4 py-10 sm:px-6">
      {showSocial && (
        <div
          id="redes-sociais"
          className="mb-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FC473D]"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      )}

      <nav className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-[11px] font-bold uppercase tracking-[1px]">
        <a href="/regulamento">Regulamento</a>
        <a href="/#contato">Fale conosco</a>
        <a href="/faq">FAQ</a>
        <a href="/politica-de-privacidade">Política de privacidade</a>
          <a href="/#redes-sociais">Redes sociais</a>       
      </nav>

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