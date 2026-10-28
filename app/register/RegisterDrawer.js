
"use client";

import { useEffect, useRef, useState } from "react";

import Drawer from "../Drawer";
import Field from "../Field";
import SearchableSelect from "./Search";
import { maskCpf, maskPhone, maskCep } from "../masks";

export default function RegisterDrawer({
  open,
  onClose,
  onSuccess,
  onLogin,
}) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [address, setAddress] = useState("");

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [stateId, setStateId] = useState("");
  const [cityId, setCityId] = useState("");

  const [password, setPassword] = useState("");
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [acceptNotifications, setAcceptNotifications] = useState(false);

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const firstInputRef = useRef(null);

  // Carrega os estados quando o formulário é aberto.
  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function loadStates() {
      setLoadingStates(true);
      setErro("");

      try {
        const response = await fetch("/api/addresses/states/");

        if (!response.ok) {
          throw new Error("Não foi possível carregar os estados.");
        }

        const data = await response.json();

        if (!cancelled) {
          setStates(Array.isArray(data) ? data : data.results ?? []);
        }
      } catch {
        if (!cancelled) {
          setErro(
            "Não foi possível carregar os estados. Verifique a conexão com o servidor."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingStates(false);
        }
      }
    }

    loadStates();

    return () => {
      cancelled = true;
    };
  }, [open]);

  // Carrega somente as cidades do estado selecionado.
  useEffect(() => {
    if (!stateId) {
      setCities([]);
      setCityId("");
      return;
    }

    let cancelled = false;

    async function loadCities() {
      setLoadingCities(true);
      setCities([]);
      setCityId("");
      setErro("");

      try {
        const response = await fetch(
          `/api/addresses/cities/?state=${encodeURIComponent(stateId)}`
        );

        if (!response.ok) {
          throw new Error("Não foi possível carregar as cidades.");
        }

        const data = await response.json();

        if (!cancelled) {
          setCities(Array.isArray(data) ? data : data.results ?? []);
        }
      } catch {
        if (!cancelled) {
          setErro("Não foi possível carregar as cidades desse estado.");
        }
      } finally {
        if (!cancelled) {
          setLoadingCities(false);
        }
      }
    }

    loadCities();

    return () => {
      cancelled = true;
    };
  }, [stateId]);

  function getApiError(data) {
    if (!data) {
      return "Não foi possível concluir o cadastro.";
    }

    if (typeof data.detail === "string") {
      return data.detail;
    }

    const messages = [];

    for (const [field, value] of Object.entries(data)) {
      const text = Array.isArray(value)
        ? value.join(" ")
        : typeof value === "string"
          ? value
          : "";

      if (text) {
        const labels = {
          username: "Nome de usuário",
          cpf: "CPF",
          email: "E-mail",
          password: "Senha",
          birth_date: "Data de nascimento",
          phone: "Celular",
          zip_code: "CEP",
          address: "Endereço",
          city: "Cidade",
          state: "Estado",
        };

        messages.push(`${labels[field] ?? field}: ${text}`);
      }
    }

    return messages.length
      ? messages.join(" ")
      : "Não foi possível concluir o cadastro. Confira os dados informados.";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setErro("");
    setMensagem("");

    const usernameValue = username.trim();

    if (!usernameValue) {
      setErro("Informe um nome de usuário.");
      return;
    }

    if (!acceptPrivacy || !acceptNotifications) {
      setErro(
        "Você precisa aceitar a Política de Privacidade e as notificações para se cadastrar."
      );
      return;
    }

    if (!stateId || !cityId) {
      setErro("Selecione o estado e a cidade.");
      return;
    }

    const cpfDigits = cpf.replace(/\D/g, "");
    const phoneDigits = phone.replace(/\D/g, "");
    const cepDigits = zipCode.replace(/\D/g, "");

    if (cpfDigits.length !== 11) {
      setErro("Informe um CPF válido com 11 dígitos.");
      return;
    }

    if (cepDigits.length !== 8) {
      setErro("Informe um CEP válido com 8 dígitos.");
      return;
    }

    if (password.length < 8) {
      setErro("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/users/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: usernameValue,
          email: email.trim(),
          cpf: cpfDigits,
          password,
          birth_date: birthDate,
          phone: phoneDigits,
          zip_code: cepDigits,
          address: address.trim(),
          city: Number(cityId),
          state: Number(stateId),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(getApiError(data));
      }

      setMensagem("Cadastro realizado com sucesso!");

      onSuccess?.();
      onLogin?.();
    } catch (error) {
      setErro(
        error.message ||
          "Não foi possível concluir o cadastro. Tente novamente."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Crie sua conta"
      subtitle="Participe e concorra"
      titleId="register-title"
      initialFocusRef={firstInputRef}
    >
      <form
        onSubmit={handleSubmit}
        className="register-form flex flex-1 flex-col"
      >
        <div className="register-fields">
          {/* Nome de usuário */}
          <Field
            ref={firstInputRef}
            label="Nome de usuário*"
            className="register-field register-full"
            type="text"
            required
            autoComplete="username"
            minLength={1}
            maxLength={150}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* E-mail */}
          <Field
            label="E-mail*"
            className="register-field register-full"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* CPF */}
          <Field
            label="CPF*"
            className="register-field register-full"
            type="text"
            required
            autoComplete="off"
            value={cpf}
            onChange={(e) => setCpf(maskCpf(e.target.value))}
          />

          {/* Senha */}
          <Field
            label="Senha* (mínimo de 8 caracteres)"
            className="register-field register-full"
            type="password"
            required
            autoComplete="new-password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Data de nascimento e celular */}
          <div className="register-row">
            <Field
              label="Data de nascimento*"
              className="register-field"
              type="date"
              required
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />

            <Field
              label="Celular*"
              className="register-field"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(maskPhone(e.target.value))}
            />
          </div>

          {/* CEP e endereço */}
          <div className="register-row">
            <Field
              label="CEP*"
              className="register-field"
              type="text"
              required
              autoComplete="postal-code"
              value={zipCode}
              onChange={(e) => setZipCode(maskCep(e.target.value))}
            />

            <Field
              label="Endereço*"
              className="register-field"
              type="text"
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Pesquisa de estado */}
          <div className="register-field register-full">
            <SearchableSelect
              label="Estado*"
              placeholder={
                loadingStates
                  ? "Carregando estados..."
                  : "Pesquise seu estado..."
              }
              options={states}
              value={stateId}
              disabled={loadingStates}
              getOptionLabel={(state) =>
                `${state.name} (${state.uf})`.toUpperCase()
              }
              getOptionValue={(state) => state.id}
              onChange={(id) => {
                setStateId(id === "" ? "" : String(id));
                setCityId("");
                setErro("");
              }}
            />
          </div>

          {/* Pesquisa de cidade */}
          <div className="register-field register-full">
            <SearchableSelect
              label="Cidade*"
              placeholder={
                !stateId
                  ? "Selecione primeiro o estado"
                  : loadingCities
                    ? "Carregando cidades..."
                    : "Pesquise sua cidade..."
              }
              options={cities}
              value={cityId}
              disabled={!stateId || loadingCities}
              getOptionLabel={(city) => city.name.toUpperCase()}
              getOptionValue={(city) => city.id}
              onChange={(id) => {
                setCityId(id === "" ? "" : String(id));
                setErro("");
              }}
            />
          </div>
        </div>

        {/* Consentimentos */}
        <div className="mx-6 mb-5 mt-8 space-y-5 text-sm text-[#251F21] sm:mx-8">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={acceptPrivacy}
              onChange={(e) => {
                setAcceptPrivacy(e.target.checked);
                setErro("");
              }}
              required
              className="mt-1 h-4 w-4 shrink-0 accent-[#FC473D]"
            />

            <span className="leading-relaxed">
              Li e estou ciente da{" "}
              <a
                href="/politica-de-privacidade"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#FC473D] underline underline-offset-2"
              >
                Política de Privacidade
              </a>
              .
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={acceptNotifications}
              onChange={(e) => {
                setAcceptNotifications(e.target.checked);
                setErro("");
              }}
              required
              className="mt-1 h-4 w-4 shrink-0 accent-[#FC473D]"
            />

            <span className="leading-relaxed">
              Aceito receber notificações e comunicações sobre a promoção.
            </span>
          </label>
        </div>

        {/* Mensagens */}
        {erro && (
          <p
            role="alert"
            className="mx-6 mb-4 text-center text-xs font-bold text-red-600 sm:mx-8"
          >
            {erro}
          </p>
        )}

        {mensagem && (
          <p
            role="status"
            className="mx-6 mb-4 text-center text-xs font-bold text-green-700 sm:mx-8"
          >
            {mensagem}
          </p>
        )}

        {/* Botão de cadastro */}
        <button
          type="submit"
          disabled={submitting || loadingStates || loadingCities}
          className="register-submit mx-auto block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white transition-colors hover:bg-[#e63c32] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Cadastrando..." : "Cadastrar"}
        </button>

        <p className="mt-6 pb-6 text-center text-xs">
          Já tem cadastro?{" "}
          <button
            type="button"
            onClick={onLogin}
            className="font-bold underline"
          >
            Faça login
          </button>
        </p>
      </form>
    </Drawer>
  );
}
