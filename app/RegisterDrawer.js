"use client";

import { useRef, useState } from "react";
import Drawer from "./Drawer";
import Field from "./Field";
import { maskCpf, maskPhone, maskCep } from "./masks";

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
  const [city, setCity] = useState("");
  const [stateId, setStateId] = useState("");

  const [erro, setErro] = useState("");
  const firstInputRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    try {
      localStorage.setItem(
        "user_profile",
        JSON.stringify({
          name,
          email,
          cpf,
          birthDate,
          phone,
          zipCode,
          city,
          stateId,
        })
      );
    } catch {}

    setTimeout(() => {
      onSuccess?.();
      onLogin?.();
    }, 500);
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
          {/* Nome completo */}
          <Field
            ref={firstInputRef}
            label="Nome Completo*"
            className="register-field register-full"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {/* E-mail */}
          <Field
            label="E-mail*"
            className="register-field register-full"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* CPF */}
          <Field
            label="CPF*"
            className="register-field register-full"
            type="text"
            required
            value={cpf}
            onChange={(e) => setCpf(maskCpf(e.target.value))}
          />

          {/* Data de nascimento e celular */}
          <div className="register-row">
            <Field
              label="Data de nascimento*"
              className="register-field"
              type="text"
              required
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
            />

            <Field
              label="Celular*"
              className="register-field"
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(maskPhone(e.target.value))}
            />
          </div>

          {/* CEP e cidade */}
          <div className="register-row">
            <Field
              label="CEP*"
              className="register-field"
              type="text"
              required
              value={zipCode}
              onChange={(e) => setZipCode(maskCep(e.target.value))}
            />

            <Field
              label="Cidade*"
              className="register-field"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          {/* Estado */}
          <Field
            label="Estado*"
            className="register-field register-full"
            type="text"
            required
            value={stateId}
            onChange={(e) => setStateId(e.target.value)}
          />
        </div>

        {erro && (
          <p className="mb-4 text-center text-xs font-bold text-red-600">
            {erro}
          </p>
        )}

        <button
          type="submit"
          className="register-submit mx-auto block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white transition-colors hover:bg-[#e63c32]"
        >
          Cadastrar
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