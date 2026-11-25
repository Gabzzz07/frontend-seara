
"use client";

import { useRef, useState } from "react";
import Cookies from "js-cookie";
import Drawer from "./Drawer";
import Field from "./Field";
import { maskCpf } from "./masks";

const ACCESS_COOKIE = "access";
const REFRESH_COOKIE = "refresh";

function notifyToast(type, message) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("app:toast", {
      detail: { type, message },
    })
  );
}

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

function getApiError(data) {
  if (!data) {
    return "Não foi possível interpretar a resposta do servidor.";
  }

  if (typeof data === "string") {
    return data;
  }

  if (data.detail) return data.detail;
  if (data.error) return data.error;

  if (Array.isArray(data.non_field_errors)) {
    return data.non_field_errors[0];
  }

  const firstFieldError = Object.values(data).flat()[0];

  if (typeof firstFieldError === "string") {
    return firstFieldError;
  }

  return "CPF ou senha incorretos.";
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

  const cpfDigits = cpf.replace(/\D/g, "");

  const formIncompleto =
    cpfDigits.length !== 11 ||
    !senha.trim() ||
    loading;

  async function handleSubmit(e) {
    e.preventDefault();

    console.log("LOGIN: handleSubmit foi executado");
    console.log(
      "LOGIN: quantidade de dígitos do CPF:",
      cpfDigits.length
    );
    console.log("LOGIN: senha preenchida:", Boolean(senha));

    setErro("");

    if (cpfDigits.length !== 11) {
      const message = "Informe um CPF válido com 11 dígitos.";
      setErro(message);
      notifyToast("error", message);
      return;
    }

    if (!senha.trim()) {
      const message = "Informe sua senha.";
      setErro(message);
      notifyToast("error", message);
      return;
    }

    setLoading(true);

    try {
      console.log(
        "LOGIN: enviando requisição para /api/login/"
      );

      const response = await fetch("/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          cpf: cpfDigits,
          password: senha,
        }),
        cache: "no-store",
      });

      console.log("LOGIN: resposta recebida");
      console.log("LOGIN: status HTTP:", response.status);
      console.log("LOGIN: requisição OK:", response.ok);

      const responseText = await response.text();

      let data = null;

      try {
        data = responseText
          ? JSON.parse(responseText)
          : null;
      } catch {
        console.error(
          "LOGIN: resposta não é um JSON válido:",
          responseText
        );

        throw new Error(
          "O servidor retornou uma resposta inválida."
        );
      }

      if (!response.ok) {
        console.error(
          "LOGIN: erro retornado pela API:",
          data
        );

        throw new Error(getApiError(data));
      }

      console.log(
        "LOGIN: autenticação aceita pelo servidor"
      );

      const accessToken =
        data?.access ||
        data?.access_token ||
        data?.token ||
        data?.tokens?.access;

      const refreshToken =
        data?.refresh ||
        data?.refresh_token ||
        data?.tokens?.refresh;

      if (!accessToken || !refreshToken) {
        console.error(
          "LOGIN: tokens não encontrados na resposta:",
          data
        );

        throw new Error(
          "O servidor não retornou os tokens de autenticação corretamente."
        );
      }

      const cookieOptions = {
        sameSite: "Lax",
        secure: window.location.protocol === "https:",
      };

      // Access token: 5 minutos.
      Cookies.set(ACCESS_COOKIE, accessToken, {
        ...cookieOptions,
        expires: 5 / 1440,
      });

      // Refresh token: 7 dias.
      Cookies.set(REFRESH_COOKIE, refreshToken, {
        ...cookieOptions,
        expires: 7,
      });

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

        Cookies.set("user_name", firstName, {
          ...cookieOptions,
          expires: 7,
        });
      } else {
        Cookies.remove("user_name");

        console.warn(
          "LOGIN: o servidor não retornou o nome do usuário."
        );
      }

      // Remove cookies antigos.
      Cookies.remove("seu_token_de_acesso");
      Cookies.remove("seu_token_refresh");

      console.log(
        "LOGIN: tokens armazenados com sucesso"
      );

      notifyToast(
        "success",
        "Login realizado com sucesso!"
      );

      onSuccess?.();

      window.location.reload();
    } catch (error) {
      console.error(
        "LOGIN: falha na autenticação:",
        error
      );

      const message =
        error.message ||
        "Não foi possível entrar. Tente novamente.";

      setErro(message);
      notifyToast("error", message);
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
            className="inline-block cursor-pointer text-[11px] underline"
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
          onClick={() => {
            console.log("LOGIN: botão Entrar clicado");
            console.log(
              "LOGIN: botão desabilitado:",
              formIncompleto
            );
          }}
          disabled={formIncompleto}
          className={`mx-auto mt-8 block w-full max-w-[270px] rounded-full py-3 text-sm font-black uppercase tracking-[1px] text-white transition-all ${
            formIncompleto
              ? "cursor-not-allowed bg-gray-400 opacity-60"
              : "cursor-pointer bg-[#FC473D] hover:bg-[#FC473D]"
          }`}
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <p className="mt-auto pt-8 text-center text-xs">
          Ainda não tem cadastro?{" "}
          <button
            type="button"
            onClick={onRegister}
            className="cursor-pointer font-bold underline"
          >
            Cadastre-se
          </button>
        </p>
      </form>
    </Drawer>
  );
}
