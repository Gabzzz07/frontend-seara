"use client";

import { useEffect, useRef, useState } from "react";

import Drawer from "../Drawer";
import Field from "../Field";
import SearchableSelect from "./Search";

import { maskCpf, maskPhone, maskCep } from "../components/masks";

function notifyToast(type, message) {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent("app:toast", {
      detail: { type, message },
    })
  );
}

// Valida os dígitos verificadores do CPF
function isValidCpf(value) {
  const cpf = value.replace(/\D/g, "");

  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let sum = 0;

  for (let i = 0; i < 9; i++) {
    sum += Number(cpf[i]) * (10 - i);
  }

  let digit1 = (sum * 10) % 11;

  if (digit1 === 10) digit1 = 0;

  if (digit1 !== Number(cpf[9])) {
    return false;
  }

  sum = 0;

  for (let i = 0; i < 10; i++) {
    sum += Number(cpf[i]) * (11 - i);
  }

  let digit2 = (sum * 10) % 11;

  if (digit2 === 10) digit2 = 0;

  return digit2 === Number(cpf[10]);
}

// Normaliza nomes para comparar cidade com e sem acentos
function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export default function RegisterDrawer({
  open,
  onClose,
  onSuccess,
  onLogin,
}) {
  const [name, setName] = useState("");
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
  const [confirmPassword, setConfirmPassword] = useState("");

  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [acceptNotifications, setAcceptNotifications] = useState(false);

  const [loadingStates, setLoadingStates] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Estados da validação do CEP
  const [cepValido, setCepValido] = useState(false);
  const [validandoCep, setValidandoCep] = useState(false);
  const [cepVerificado, setCepVerificado] = useState(false);

  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const firstInputRef = useRef(null);
  const cepRequestRef = useRef(0);
  const cityRequestRef = useRef(0);

  // Validações da senha
  const senhaMinima = password.length >= 8;
  const senhaMaiuscula = /[A-Z]/.test(password);
  const senhaMinuscula = /[a-z]/.test(password);
  const senhaEspecial = /[^A-Za-z0-9]/.test(password);

  const senhaValida =
    senhaMinima &&
    senhaMaiuscula &&
    senhaMinuscula &&
    senhaEspecial;

  const senhasCoincidem =
    confirmPassword.length > 0 && password === confirmPassword;

  // Validação do e-mail
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  );

  // Validação do CPF
  const cpfDigits = cpf.replace(/\D/g, "");
  const cpfCompleto = cpfDigits.length === 11;
  const cpfValido = cpfCompleto && isValidCpf(cpf);

  // Validação do celular
  const phoneDigits = phone.replace(/\D/g, "");
  const telefoneCompleto = [10, 11].includes(phoneDigits.length);

  // Validação do CEP
  const cepDigits = zipCode.replace(/\D/g, "");
  const cepCompleto = cepDigits.length === 8;

  // Erros exibidos somente quando existe um valor inválido
  const validationErrors = {
    email:
      email.trim() && !emailValido
        ? "Informe um e-mail válido."
        : "",

    cpf:
      cpfCompleto && !cpfValido
        ? "CPF inválido. Confira os números digitados."
        : "",

    phone:
      phoneDigits.length > 0 && phoneDigits.length > 11
        ? "Informe um celular válido."
        : "",

    zipCode:
      cepCompleto && cepVerificado && !cepValido
        ? "CEP inválido ou não encontrado."
        : "",

    password:
      password.length > 0 && !senhaValida
        ? "A senha ainda não atende a todos os requisitos."
        : "",

    confirmPassword:
      confirmPassword.length > 0 && !senhasCoincidem
        ? "As senhas não coincidem."
        : "",
  };

  const hasInvalidValues = Object.values(validationErrors).some(Boolean);

  // Verifica se o formulário está completo
  const formIncompleto =
    !name.trim() ||
    !emailValido ||
    !cpfValido ||
    !birthDate ||
    !telefoneCompleto ||
    !cepCompleto ||
    !cepValido ||
    !cepVerificado ||
    validandoCep ||
    !address.trim() ||
    !stateId ||
    !cityId ||
    !senhaValida ||
    !senhasCoincidem ||
    !acceptPrivacy ||
    !acceptNotifications ||
    loadingStates ||
    loadingCities ||
    submitting;

  // Carrega os estados quando o formulário é aberto
  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function loadStates() {
      setLoadingStates(true);
      setErro("");

      try {
        const response = await fetch("/api/addresses/states/", {
          cache: "no-store",
        });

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

  // Busca as cidades de um estado
  async function carregarCidades(idEstado) {
    const requestId = ++cityRequestRef.current;

    if (!idEstado) {
      setCities([]);
      setCityId("");
      return [];
    }

    setLoadingCities(true);

    try {
      const response = await fetch(
        `/api/addresses/cities/?state=${encodeURIComponent(idEstado)}`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Não foi possível carregar as cidades.");
      }

      const data = await response.json();
      const lista = Array.isArray(data) ? data : data.results ?? [];

      if (requestId !== cityRequestRef.current) {
        return [];
      }

      setCities(lista);

      return lista;
    } catch {
      if (requestId === cityRequestRef.current) {
        setCities([]);
        setErro("Não foi possível carregar as cidades desse estado.");
      }

      return [];
    } finally {
      if (requestId === cityRequestRef.current) {
        setLoadingCities(false);
      }
    }
  }

  // Busca CEP no ViaCEP e preenche endereço, estado e cidade
  useEffect(() => {
    const requestId = ++cepRequestRef.current;
    let cancelled = false;

    if (cepDigits.length !== 8) {
      setCepValido(false);
      setCepVerificado(false);
      setValidandoCep(false);
      return;
    }

    // Aguarda os estados serem carregados antes de procurar o estado
    if (!states.length) {
      return;
    }

    setCepValido(false);
    setCepVerificado(false);
    setValidandoCep(true);

    const timeout = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://viacep.com.br/ws/${cepDigits}/json/`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Não foi possível consultar o CEP.");
        }

        const data = await response.json();

        if (cancelled || requestId !== cepRequestRef.current) {
          return;
        }

        if (data.erro) {
          throw new Error("CEP não encontrado.");
        }

        // Localiza o estado pelo UF retornado pelo ViaCEP
        const estadoEncontrado = states.find(
          (state) =>
            String(state.uf).toUpperCase() ===
            String(data.uf).toUpperCase()
        );

        if (!estadoEncontrado) {
          throw new Error(
            "Estado não encontrado na base de dados."
          );
        }

        // Busca as cidades cadastradas no Django para esse estado
        const responseCities = await fetch(
          `/api/addresses/cities/?state=${encodeURIComponent(
            estadoEncontrado.id
          )}`,
          { cache: "no-store" }
        );

        if (!responseCities.ok) {
          throw new Error("Não foi possível localizar a cidade.");
        }

        const citiesData = await responseCities.json();
        const listaCidades = Array.isArray(citiesData)
          ? citiesData
          : citiesData.results ?? [];

        if (cancelled || requestId !== cepRequestRef.current) {
          return;
        }

        // Compara a cidade retornada pelo ViaCEP com a base do Django
        const cidadeEncontrada = listaCidades.find(
          (city) =>
            normalizeText(city.name) ===
            normalizeText(data.localidade)
        );

        if (!cidadeEncontrada) {
          throw new Error(
            "A cidade deste CEP não foi encontrada na base de dados."
          );
        }

        // Preenche automaticamente os campos
        setAddress(data.logradouro || "");
        setStateId(String(estadoEncontrado.id));
        setCities(listaCidades);
        setCityId(String(cidadeEncontrada.id));

        setCepValido(true);
        setCepVerificado(true);
        setErro("");
      } catch (error) {
        if (!cancelled && requestId === cepRequestRef.current) {
          setAddress("");
          setStateId("");
          setCityId("");
          setCities([]);

          setCepValido(false);
          setCepVerificado(true);

          setErro(error.message || "Não foi possível validar o CEP.");
        }
      } finally {
        if (!cancelled && requestId === cepRequestRef.current) {
          setValidandoCep(false);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [cepDigits, states]);

  // Limpa todos os campos após o cadastro
  function limparFormulario() {
    cepRequestRef.current++;
    cityRequestRef.current++;

    setName("");
    setEmail("");
    setCpf("");
    setBirthDate("");
    setPhone("");
    setZipCode("");
    setAddress("");

    setStateId("");
    setCityId("");
    setCities([]);

    setPassword("");
    setConfirmPassword("");

    setAcceptPrivacy(false);
    setAcceptNotifications(false);

    setCepValido(false);
    setCepVerificado(false);
    setValidandoCep(false);

    setErro("");
    setMensagem("");
  }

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
          name: "Nome completo",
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

    if (formIncompleto || hasInvalidValues) {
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
          name: name.trim(),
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

      limparFormulario();

      setMensagem("Cadastro realizado com sucesso!");

      notifyToast("success", "Conta cadastrada com sucesso!");

      onSuccess?.();
      onLogin?.();
    } catch (error) {
      const message =
        error.message ||
        "Não foi possível concluir o cadastro. Tente novamente.";

      setErro(message);

      notifyToast("error", message);
    } finally {
      setSubmitting(false);
    }
  }

  // Estilo dos requisitos da senha
  const requisitoClass = (atendido) =>
    `text-xs ${
      atendido ? "text-green-600" : "text-gray-500"
    }`;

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
        noValidate
      >
        <div className="register-fields">
          {/* Nome completo */}
          <Field
            ref={firstInputRef}
            label="Nome completo*"
            className="register-field register-full"
            type="text"
            required
            autoComplete="name"
            minLength={1}
            maxLength={255}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErro("");
            }}
          />

          {/* E-mail */}
          <Field
            label="E-mail*"
            className="register-field register-full"
            type="email"
            required
            autoComplete="email"
            value={email}
            error={validationErrors.email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErro("");
            }}
          />

          {/* CPF */}
          <Field
            label="CPF*"
            className="register-field register-full"
            type="text"
            required
            autoComplete="off"
            value={cpf}
            error={validationErrors.cpf}
            onChange={(e) => {
              setCpf(maskCpf(e.target.value));
              setErro("");
            }}
          />

          {/* Data de nascimento e celular */}
          <div className="register-row register-date-row">
            <Field
              label="Data de nascimento*"
              className="register-field register-date-field"
              type="date"
              required
              value={birthDate}
              onChange={(e) => {
                setBirthDate(e.target.value);
                setErro("");
              }}
            />

            <Field
              label="Celular*"
              className="register-field"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              error={validationErrors.phone}
              onChange={(e) => {
                setPhone(maskPhone(e.target.value));
                setErro("");
              }}
            />
          </div>

          {/* CEP e endereço */}
          <div className="register-row">
            <div className="register-field">
              <Field
                label="CEP*"
                className="w-full"
                type="text"
                required
                autoComplete="postal-code"
                value={zipCode}
                error={validationErrors.zipCode}
                onChange={(e) => {
                  const novoCep = maskCep(e.target.value);

                  setZipCode(novoCep);

                  setAddress("");
                  setStateId("");
                  setCityId("");
                  setCities([]);

                  setCepValido(false);
                  setCepVerificado(false);
                  setValidandoCep(false);

                  setErro("");
                }}
              />

              {cepCompleto && validandoCep && (
                <p className="mt-1 px-1 text-xs text-gray-500">
                  Consultando CEP...
                </p>
              )}

              {cepCompleto && cepVerificado && cepValido && (
                <p className="mt-1 px-1 text-xs font-medium text-green-600">
                  CEP válido. Endereço preenchido automaticamente.
                </p>
              )}
            </div>

            <Field
              label="Endereço*"
              className="register-field"
              type="text"
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                setErro("");
              }}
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
              onChange={async (id) => {
                const novoStateId = id === "" ? "" : String(id);

                setStateId(novoStateId);
                setCityId("");
                setCities([]);
                setErro("");

                if (novoStateId) {
                  await carregarCidades(novoStateId);
                }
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

          {/* Senha */}
          <Field
            label="Senha*"
            className="register-field register-full"
            type="password"
            required
            autoComplete="new-password"
            minLength={8}
            value={password}
            error={validationErrors.password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErro("");
            }}
          />

          {/* Requisitos da senha */}
          <div className="register-field register-full -mt-2 mb-4">
            <p className="mb-2 text-xs font-semibold text-[#251F21]">
              Sua senha deve conter:
            </p>

            <ul className="list-disc space-y-1 pl-5">
              <li className={requisitoClass(senhaMinima)}>
                Mínimo de 8 caracteres
              </li>

              <li className={requisitoClass(senhaMaiuscula)}>
                Mínimo de 1 maiúscula
              </li>

              <li className={requisitoClass(senhaMinuscula)}>
                Mínimo de 1 minúscula
              </li>

              <li className={requisitoClass(senhaEspecial)}>
                Mínimo de 1 especial
              </li>
            </ul>
          </div>

          {/* Confirmação de senha */}
          <Field
            label="Confirmar senha*"
            className="register-field register-full"
            type="password"
            required
            autoComplete="new-password"
            value={confirmPassword}
            error={validationErrors.confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setErro("");
            }}
          />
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

        {/* Erro retornado pela API */}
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
          disabled={formIncompleto}
          className={`register-submit mx-auto block w-full max-w-[270px] rounded-full py-3 text-sm font-black uppercase tracking-[1px] text-white transition-all ${
            formIncompleto
              ? "cursor-not-allowed bg-gray-400 opacity-60"
              : "cursor-pointer bg-[#FC473D] hover:bg-[#FC473D]"
          }`}
        >
          {submitting ? "Cadastrando..." : "Cadastrar"}
        </button>

        <p className="mt-6 pb-6 text-center text-xs">
          Já tem cadastro?{" "}
          <button
            type="button"
            onClick={onLogin}
            className="cursor-pointer font-bold underline"
          >
            Faça login
          </button>
        </p>
      </form>
    </Drawer>
  );
}