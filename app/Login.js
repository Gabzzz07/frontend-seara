"use client";

import { useRef, useState } from "react";
import Cookies from "js-cookie";
import Drawer from "./Drawer";
import Field from "./Field";
import { maskCpf } from "./masks";

export default function Login({ open, onClose, onSuccess, onRegister }) {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const cpfRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    // Simulando o delay do servidor
    setTimeout(() => {
      // Cria um cookie falso para o Header achar que estamos logados
      Cookies.set("seu_token_de_acesso", "token_falso_para_teste_hardcoded", { expires: 7 });

      // Fecha o drawer e recarrega a página para atualizar os botões do cabeçalho
      onSuccess?.();
      window.location.reload();
    }, 500);
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Faça seu login"
      subtitle="Cadastre e acompanhe"
      titleId="login-title"
      initialFocusRef={cpfRef}
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-1 flex-col px-6 py-8 sm:px-8"
      >
        <p className="mb-8 text-sm font-black uppercase leading-snug tracking-[0.5px]">
          Acompanhe seus números da sorte e cupons fiscais cadastrados
        </p>

        <Field
          ref={cpfRef}
          label="CPF"
          className="mb-6"
          type="text"
          inputMode="numeric"
          autoComplete="username"
          placeholder="Digite"
          required
          minLength={14}
          value={cpf}
          onChange={(e) => setCpf(maskCpf(e.target.value))}
        />

        <Field
          label="Senha"
          className="mb-3"
          type="password"
          autoComplete="current-password"
          placeholder="Digite"
          required
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <div className="text-right">
          <a href="#esqueci-senha" className="inline-block text-[11px] underline">
            Esqueci minha senha
          </a>
        </div>

        {erro && (
          <p className="mt-4 text-center text-xs font-bold text-red-600">
            {erro}
          </p>
        )}

        <button
          type="submit"
          className="mx-auto mt-8 block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white hover:bg-[#e63c32] transition-colors"
        >
          Entrar
        </button>

        <p className="mt-auto pt-8 text-center text-xs">
          Ainda não tem cadastro?{" "}
          <button
            type="button"
            onClick={onRegister}
            className="font-bold underline"
          >
            Cadastre-se
          </button>
        </p>
      </form>
    </Drawer>
  );
}