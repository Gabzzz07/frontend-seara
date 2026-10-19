"use client";

import { useState } from "react";
import Image from "next/image";
import { FaBars, FaXmark } from "react-icons/fa6";

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Como participar", href: "#como-participar" },
  { label: "Prêmios", href: "#premios" },
  { label: "Produtos participantes", href: "#produtos" },
  { label: "Regulamento", href: "#regulamento" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50 flex h-[80px] w-full items-center px-4 text-base font-bold sm:px-8 xl:px-[84px]">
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

      {/* Menu desktop */}
      <nav className="ml-[55px] hidden items-center gap-4 whitespace-nowrap uppercase tracking-[1px] xl:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      {/* Botões no canto direito */}
      <div className="ml-auto flex shrink-0 items-center gap-4 uppercase tracking-[1px] xl:gap-6">
        <a
          href="#participar"
          className="rounded-full bg-[#ff453f] px-5 py-2 text-sm xl:px-6 xl:text-base"
        >
          Participar
        </a>

        <a href="#login" className="hidden xl:block">
          Entrar
        </a>

        {/* Botão do menu mobile */}
        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="xl:hidden"
        >
          {open ? <FaXmark size={28} /> : <FaBars size={28} />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <nav className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-white/10 bg-[#231f20] px-6 pb-6 pt-5 uppercase tracking-[1px] xl:hidden">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#login" onClick={() => setOpen(false)}>
            Entrar
          </a>
        </nav>
      )}
    </header>
  );
}