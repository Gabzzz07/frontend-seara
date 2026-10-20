import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="mx-auto grid w-full max-w-[1684px] grid-cols-1 items-center md:grid-cols-[1021fr_663fr]"
    >
      <Image
        src="/hero-vip.png"
        alt="Promoção Catskillet: Te leva pro VIP do Big Brother Brasil, mais de 1 milhão em prêmios e milhares de chances de ganhar"
        width={1021}
        height={985}
        priority
        className="h-auto w-full"
      />

      <Image
        src="/hero-premios.png"
        alt="Prêmios diários, prêmios semanais e 5 big prêmios, incluindo o último almoço na casa do BBB e R$ 100 mil"
        width={663}
        height={990}
        priority
        className="h-auto w-full"
      />
    </section>
  );
}