"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { FaBars, FaXmark } from "react-icons/fa6";
import Login from "./Login";
import RegisterDrawer from "./RegisterDrawer";
import CupomDrawer from "./CupomDrawer"; // <-- 1. Importe o CupomDrawer

const links = [
  { label: "Início", href: "#inicio" },
  { label: "Como participar", href: "#como-participar" },
  { label: "Produtos participantes", href: "#produtos" },
  { label: "Regulamento", href: "#regulamento" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [cupomOpen, setCupomOpen] = useState(false); // <-- 2. Estado para o CupomDrawer

  const closeLogin = useCallback(() => setLoginOpen(false), []);
  const closeRegister = useCallback(() => setRegisterOpen(false), []);
  const closeCupom = useCallback(() => setCupomOpen(false), []); // <-- 3. Função para fechar

  function openLogin() {
    setRegisterOpen(false);
    setLoginOpen(true);
  }

  function openRegister() {
    setLoginOpen(false);
    setRegisterOpen(true);
  }

  return (
    <header className="fixed top-0 left-0 z-50 flex h-[80px] w-full items-center bg-[#231f20] px-4 text-base font-bold sm:px-8 xl:px-[84px]">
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
      <nav className="ml-[55px] hidden items-center gap-6 whitespace-nowrap uppercase tracking-[1px] xl:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      {/* Botões no canto direito */}
      <div className="ml-auto flex shrink-0 items-center gap-4 uppercase tracking-[1px] xl:gap-6">
        
        {/* <-- 4. Botão novo para Cadastrar Cupom --> */}
        <button
          type="button"
          onClick={() => setCupomOpen(true)}
          className="hidden rounded-full bg-[#ff453f] px-5 py-2 text-sm uppercase tracking-[1px] text-white transition-transform hover:scale-105 active:scale-95 xl:block xl:px-6 xl:text-base"
        >
          Cadastrar Cupom
        </button>

        <button
          type="button"
          onClick={openRegister}
          className="uppercase tracking-[1px] transition-colors hover:text-[#ff453f]"
        >
          Participar
        </button>

        <button
          type="button"
          onClick={openLogin}
          className="hidden uppercase tracking-[1px] transition-colors hover:text-[#ff453f] xl:block"
        >
          Entrar
        </button>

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
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="text-left uppercase tracking-[1px]"
            onClick={() => {
              setOpen(false);
              setCupomOpen(true);
            }}
          >
            Cadastrar Cupom
          </button>
          <button
            type="button"
            className="text-left uppercase tracking-[1px]"
            onClick={() => {
              setOpen(false);
              openLogin();
            }}
          >
            Entrar
          </button>
        </nav>
      )}

      {/* Painéis laterais */}
      <Login
        open={loginOpen}
        onClose={closeLogin}
        onSuccess={closeLogin}
        onRegister={openRegister}
      />
      <RegisterDrawer
        open={registerOpen}
        onClose={closeRegister}
        onSuccess={closeRegister}
        onLogin={openLogin}
      />
      {/* <-- 5. Instanciar o painel do Cupom aqui em baixo --> */}
      <CupomDrawer 
        open={cupomOpen} 
        onClose={closeCupom} 
      />
    </header>
  );
}