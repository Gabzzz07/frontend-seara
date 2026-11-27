"use client";

import { useCallback, useState, useEffect, useRef } from "react";
import Image from "next/image";

import { useAuth } from "../context/AuthContext";

import {
  FaBars,
  FaXmark,
  FaChevronDown,
  FaTicket,
  FaUser,
  FaRightFromBracket,
} from "react-icons/fa6";

import Login from "../Login";
import RegisterDrawer from "../register/RegisterDrawer";
import CupomDrawer from "../DrawerComponents/CupomDrawer";
import ProfileDrawer from "../ProfileDrawer";
import DadosDrawer from "../DadosDrawer";

const links = [
  { label: "Início", href: "/" },
  { label: "Como participar", href: "/#como-participar" },
  { label: "Produtos participantes", href: "/#produtos" },
  { label: "Regulamento", href: "/regulamento" },
];

export default function Header() {
  // Autenticação compartilhada pelo Context API.
  const {
    userName,
    isAuthenticated,
    logout,
    authReady,
  } = useAuth();

  // Estados locais dos menus e drawers.
  const [open, setOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [cupomOpen, setCupomOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [dadosOpen, setDadosOpen] = useState(false);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  // Fecha o dropdown ao clicar fora.
  useEffect(() => {
    if (!dropdownOpen) return;

    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, [dropdownOpen]);

  // Bloqueia a rolagem enquanto o menu mobile estiver aberto.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Logout utilizando o AuthContext.
  function handleLogout() {
    logout();

    setDropdownOpen(false);
    setOpen(false);
    setProfileOpen(false);
    setDadosOpen(false);
    setCupomOpen(false);
  }

  const closeLogin = useCallback(
    () => setLoginOpen(false),
    []
  );

  const closeRegister = useCallback(
    () => setRegisterOpen(false),
    []
  );

  const closeCupom = useCallback(
    () => setCupomOpen(false),
    []
  );

  const closeProfile = useCallback(
    () => setProfileOpen(false),
    []
  );

  const closeDados = useCallback(
    () => setDadosOpen(false),
    []
  );

  function openLogin() {
    setRegisterOpen(false);
    setLoginOpen(true);
  }

  function openRegister() {
    setLoginOpen(false);
    setRegisterOpen(true);
  }

  // Evita mostrar o estado de visitante antes de recuperar a sessão.
  if (!authReady) {
    return null;
  }

  return (
    <>
      {/* Cabeçalho */}
      <header className="fixed left-0 top-0 z-50 flex h-[80px] w-full items-center bg-[#251F21] px-4 text-sm font-bold sm:px-6 xl:px-6 2xl:px-[84px]">
        <a href="/" className="shrink-0 cursor-pointer">
          <Image
            src="/logo-catskillet.png"
            alt="Catskillet"
            width={65}
            height={47}
            priority
            className="h-[47px] w-[65px] object-contain"
          />
        </a>

        {/* Navegação desktop */}
        <nav className="ml-6 hidden items-center gap-3 whitespace-nowrap uppercase tracking-[0.5px] xl:flex 2xl:ml-[55px] 2xl:gap-6 2xl:tracking-[1px]">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="cursor-pointer transition-colors hover:text-[#FC473D]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ações do cabeçalho */}
        <div className="ml-auto flex shrink-0 items-center gap-4 uppercase tracking-[1px] xl:gap-6">
          {isAuthenticated ? (
            <>
              <button
                type="button"
                onClick={() => setCupomOpen(true)}
                className="hidden cursor-pointer rounded-full bg-[#FC473D] px-5 py-2 text-sm uppercase tracking-[1px] text-white transition-transform hover:scale-105 active:scale-95 xl:block xl:px-6 xl:text-base"
              >
                Cadastrar Cupom Fiscal
              </button>

              {/* Menu da conta desktop */}
              <div
                ref={dropdownRef}
                className="relative hidden xl:block"
              >
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  onClick={() =>
                    setDropdownOpen((prev) => !prev)
                  }
                  className="flex cursor-pointer items-center gap-2 uppercase tracking-[1px] text-gray-300 transition-colors hover:text-white"
                >
                  Olá, {userName || "Participante"}!

                  <FaChevronDown
                    size={12}
                    className={`transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-6 w-52 overflow-hidden rounded-lg bg-[#332e2f] shadow-xl ring-1 ring-black ring-opacity-5">
                    <button
                      type="button"
                      className="flex w-full cursor-pointer items-center gap-3 px-5 py-3 text-left text-xs font-black uppercase text-white transition-colors hover:bg-[#FC473D]"
                      onClick={() => {
                        setDropdownOpen(false);
                        setProfileOpen(true);
                      }}
                    >
                      <FaTicket size={14} className="shrink-0" />
                      MEUS CUPONS
                    </button>

                    <button
                      type="button"
                      className="flex w-full cursor-pointer items-center gap-3 px-5 py-3 text-left text-xs font-black uppercase text-white transition-colors hover:bg-[#FC473D]"
                      onClick={() => {
                        setDropdownOpen(false);
                        setDadosOpen(true);
                      }}
                    >
                      <FaUser size={14} className="shrink-0" />
                      MEUS DADOS
                    </button>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-3 px-5 py-3 text-left text-xs font-black uppercase text-white transition-colors hover:bg-[#FC473D]"
                    >
                      <FaRightFromBracket
                        size={14}
                        className="shrink-0"
                      />
                      SAIR
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={openRegister}
                className="cursor-pointer rounded-full bg-[#FC473D] px-5 py-2 text-sm uppercase tracking-[1px] text-white transition-transform hover:scale-105 active:scale-95 xl:px-6 xl:text-base"
              >
                Participar
              </button>

              <button
                type="button"
                onClick={openLogin}
                className="hidden cursor-pointer uppercase tracking-[1px] transition-colors hover:text-[#FC473D] xl:block"
              >
                Entrar
              </button>
            </>
          )}

          {/* Botão do menu mobile */}
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="cursor-pointer xl:hidden"
          >
            {open ? <FaXmark size={28} /> : <FaBars size={28} />}
          </button>
        </div>
      </header>

      {/* Menu mobile */}
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-black/60"
          />

          <nav
            aria-label="Menu mobile"
            className="absolute bottom-0 right-0 top-0 flex w-[85%] max-w-[360px] flex-col gap-5 overflow-y-auto border-l border-white/10 bg-[#251F21] px-6 pb-8 pt-6 shadow-2xl"
          >
            <div className="mb-1 flex min-h-[58px] items-center justify-between border-b border-white/10 pb-5">
              <a
                href="/"
                onClick={() => setOpen(false)}
                className="cursor-pointer"
              >
                <Image
                  src="/logo-catskillet.png"
                  alt="Catskillet"
                  width={65}
                  height={47}
                  className="h-[47px] w-[65px] object-contain"
                />
              </a>

              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded border border-white text-white transition-colors hover:bg-white/10"
              >
                <FaXmark size={25} />
              </button>
            </div>

            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="cursor-pointer transition-colors hover:text-[#FC473D]"
              >
                {link.label}
              </a>
            ))}

            {isAuthenticated ? (
              <>
                <div className="my-2 h-px w-full bg-white/10" />

                <p className="text-sm font-bold text-gray-300">
                  Olá, {userName || "Participante"}!
                </p>

                <button
                  type="button"
                  className="cursor-pointer text-left transition-colors hover:text-[#FC473D]"
                  onClick={() => {
                    setOpen(false);
                    setCupomOpen(true);
                  }}
                >
                  Cadastrar Cupom
                </button>

                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-3 text-left transition-colors hover:text-[#FC473D]"
                  onClick={() => {
                    setOpen(false);
                    setProfileOpen(true);
                  }}
                >
                  <FaTicket size={14} />
                  MEUS CUPONS
                </button>

                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-3 text-left transition-colors hover:text-[#FC473D]"
                  onClick={() => {
                    setOpen(false);
                    setDadosOpen(true);
                  }}
                >
                  <FaUser size={14} />
                  MEUS DADOS
                </button>

                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-3 text-left text-gray-400 transition-colors hover:text-[#FC473D]"
                  onClick={handleLogout}
                >
                  <FaRightFromBracket size={14} />
                  SAIR
                </button>
              </>
            ) : (
              <>
                <div className="my-2 h-px w-full bg-white/10" />

                <button
                  type="button"
                  className="cursor-pointer text-left transition-colors hover:text-[#FC473D]"
                  onClick={() => {
                    setOpen(false);
                    openLogin();
                  }}
                >
                  Entrar
                </button>

                <button
                  type="button"
                  className="cursor-pointer text-left transition-colors hover:text-[#FC473D]"
                  onClick={() => {
                    setOpen(false);
                    openRegister();
                  }}
                >
                  Participar
                </button>
              </>
            )}
          </nav>
        </div>
      )}

      {/* Drawers */}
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

      <CupomDrawer
        open={cupomOpen}
        onClose={closeCupom}
      />

      <ProfileDrawer
        open={profileOpen}
        onClose={closeProfile}
        onOpenCupom={() => setCupomOpen(true)}
      />

      <DadosDrawer
        open={dadosOpen}
        onClose={closeDados}
      />
    </>
  );
}