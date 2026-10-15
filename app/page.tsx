
import Image from "next/image";

function Header() {
  return (
    <header className="flex h-[80px] w-full items-center bg-[#231f20] px-[84px] text-base font-bold text-white font-sans">
  {/* Logo à esquerda */}
  <a href="/" className="shrink-0">
    <Image
      src="/logo-catskillet.png"
      alt="Catskillet"
      width={65}
      height={47}
      priority
      className="h-[47px] w-[65px] object-contain"
    />
  </a>

  {/* Menu */}
  <nav className="ml-[55px] flex items-center gap-4 whitespace-nowrap uppercase tracking-[1px]">
    <a href="#inicio">Início</a>
    <a href="#como-participar">Como participar</a>
    <a href="#premios">Prêmios</a>
    <a href="#produtos">Produtos participantes</a>
    <a href="#regulamento">Regulamento</a>
  </nav>

  {/* Botões no canto direito */}
  <div className="ml-auto flex shrink-0 items-center gap-6 uppercase tracking-[1px]">
    <a
      href="#participar"
      className="rounded-full bg-[#ff453f] px-6 py-2"
    >
      Participar
    </a>
    <a href="#login">Entrar</a>
  </div>
</header>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#231f20] text-white">
      <Header />

      <section id="inicio" className="w-full">
        <Image
          
          src="/Mask%20group.png"
          alt="Promoção Catskillet: Te leva pro VIP"
          width={1632}
          height={920}
          priority
          className="h-auto w-full"
        />
      </section>

      <section
  id="como-participar"
  className="min-h-[500px] bg-[#FC473D] px-6 py-8 text-white"
>
  <h2 className="mb-20 text-center font-sans text-3xl font-black uppercase tracking-[1px]">
    Veja como participar
  </h2>

  <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-16 md:grid-cols-3">

    {/* PASSO 1 */}
    <div className="relative flex flex-col items-center">
      <div className="relative flex min-h-[180px] w-full max-w-[320px] flex-col items-center justify-center rounded-lg border-[3px] border-white px-4 pt-6 text-center">
        <span className="absolute -top-12 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white bg-[#FF5700] text-4xl font-black">
          1
        </span>

        <h3 className="text-3xl font-black uppercase">
          Compre
        </h3>

        <p className="text-lg font-bold uppercase leading-tight font-sans">
          Produtos Cats
        </p>

        {/* Imagem dos produtos entraremos aqui depois */}
      </div>

      <a
        href="#produtos"
        className="mt-4 text-sm font-bold uppercase underline underline-offset-4 font-sans"
      >
        Compre agora
      </a>
    </div>

    {/* PASSO 2 */}
    <div className="relative flex flex-col items-center">
      <div className="relative flex min-h-[180px] w-full max-w-[320px] flex-col items-center justify-center rounded-lg border-[3px] border-white px-4 pt-6 text-center">
        <span className="absolute -top-12 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white bg-[#FF5700] text-4xl font-black">
          2
        </span>

        <h3 className="text-3xl font-black uppercase font-sans">
          Cadastre
        </h3>

        <p className="text-base font-bold uppercase leading-tight font-sans">
          Seu cupom no site
          <br />
          ou pelo WhatsApp
        </p>

        {/* Ilustração do navegador entraremos aqui depois */}
      </div>
    </div>

    {/* PASSO 3 */}
    <div className="relative flex flex-col items-center">
      <div className="relative flex min-h-[180px] w-full max-w-[320px] flex-col items-center justify-center rounded-lg border-[3px] border-white px-4 text-center">
        <span className="absolute -top-12 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-white bg-[#FF5700] text-4xl font-black">
          3
        </span>

        <h3 className="text-2xl font-black uppercase font-sans">
          E concorra!
        </h3>

        <p className="mt-3 text-lg font-black uppercase leading-tight font-sans">
          A prêmios e milhares
          <br />
          de chances de ganhar
        </p>
      </div>
    </div>

  </div>
</section>

    </main>
  );
}
