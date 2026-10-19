"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  function goTo(i) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  function handleScroll(e) {
    const el = e.currentTarget;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <section id="inicio" className="mx-auto w-full max-w-[1684px]">
      {/* Celular: carrossel horizontal | Tablet e desktop: lado a lado */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex snap-x snap-mandatory items-center overflow-x-auto [scrollbar-width:none] md:grid md:grid-cols-[1021fr_663fr] md:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        <div className="w-full shrink-0 snap-center md:w-auto md:shrink">
          <Image
            src="/hero-vip.png"
            alt="Promoção Catskillet: Te leva pro VIP do Big Brother Brasil, mais de 1 milhão em prêmios e milhares de chances de ganhar"
            width={1021}
            height={985}
            priority
            className="h-auto w-full"
          />
        </div>

        <div className="w-full shrink-0 snap-center md:w-auto md:shrink">
          <Image
            src="/hero-premios.png"
            alt="Prêmios diários, prêmios semanais e 5 big prêmios, incluindo o último almoço na casa do BBB e R$ 100 mil"
            width={663}
            height={990}
            priority
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* Controles (só no celular) */}
      <div className="flex flex-col items-center gap-3 pb-6 pt-2 md:hidden">
        <button
          type="button"
          onClick={() => goTo(index === 0 ? 1 : 0)}
          className="rounded-full bg-[#ff453f] px-8 py-2 text-sm font-bold uppercase tracking-[1px]"
        >
          {index === 0 ? "Ver mais →" : "← Voltar"}
        </button>

        <div className="flex items-center gap-2">
          {[0, 1].map((i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ver parte ${i + 1} do banner`}
              onClick={() => goTo(i)}
              className={`h-2 w-2 rounded-full ${
                index === i ? "bg-white" : "bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}