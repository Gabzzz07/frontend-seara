"use client";

import { useRef, useState } from "react";
import Cookies from "js-cookie";
import Drawer from "./Drawer";
import Field from "./Field";
import { maskCpf } from "./masks";

function decodeJwtPayload(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decoded = atob(base64);
    const bytes = Uint8Array.from(
      decoded,
      (char) => char.charCodeAt(0)
    );

    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

export default function Login({
  open,
  onClose,
  onSuccess,
  onRegister,
}) {
  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  const cpfRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    const cpfDigits = cpf.replace(/\D/g, "");

    if (cpfDigits.length !== 11) {
      setErro("Informe um CPF válido com 11 dígitos.");
      return;
    }

    if (!senha) {
      setErro("Informe sua senha.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cpf: cpfDigits,
          password: senha,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.detail ||
            data?.non_field_errors?.[0] ||
            data?.error ||
            "CPF ou senha incorretos."
        );
      }

      const accessToken =
        data?.access ||
        data?.access_token ||
        data?.token ||
        data?.tokens?.access;

      const refreshToken =
        data?.refresh ||
        data?.refresh_token ||
        data?.tokens?.refresh;

      if (!accessToken) {
        throw new Error(
          "O servidor não retornou o access token."
        );
      }

      if (!refreshToken) {
        throw new Error(
          "O servidor não retornou o refresh token."
        );
      }

      const cookieOptions = {
        expires: 7,
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
      };

      Cookies.set(
        "seu_token_de_acesso",
        accessToken,
        cookieOptions
      );

      Cookies.set(
        "seu_token_refresh",
        refreshToken,
        cookieOptions
      );

      // Os detalhes podem vir na resposta ou no payload do refresh.
      const refreshPayload = decodeJwtPayload(refreshToken);

      const userDetails =
        data?.details ||
        data?.user ||
        data?.tokens?.details ||
        refreshPayload?.details ||
        {};

      const fullName =
        userDetails?.full_name ||
        userDetails?.fullName ||
        userDetails?.name ||
        userDetails?.first_name ||
        userDetails?.username ||
        data?.full_name ||
        data?.name ||
        "";

      if (typeof fullName === "string" && fullName.trim()) {
        const firstName = fullName.trim().split(/\s+/)[0];

        Cookies.set("user_name", firstName, cookieOptions);
      } else {
        Cookies.remove("user_name");
        console.warn(
          "O login não retornou um nome. Verifique os campos da resposta da API."
        );
      }

      onSuccess?.();
      window.location.reload();
    } catch (error) {
      setErro(
        error.message ||
          "Não foi possível entrar. Tente novamente."
      );
    } finally {
      setLoading(false);
    }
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
          <a
            href="#esqueci-senha"
            className="inline-block text-[11px] underline"
          >
            Esqueci minha senha
          </a>
        </div>

        {erro && (
          <p
            role="alert"
            className="mt-4 text-center text-xs font-bold text-red-600"
          >
            {erro}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mx-auto mt-8 block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white transition-colors hover:bg-[#e63c32] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Entrando..." : "Entrar"}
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
