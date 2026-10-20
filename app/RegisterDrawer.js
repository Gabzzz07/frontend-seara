"use client";

import { useState } from "react";
import Drawer from "./Drawer";
import Field from "./Field";
import { maskCpf, maskDate, maskPhone, maskCep } from "./masks";

const emptyForm = {
  nome: "",
  email: "",
  cpf: "",
  nascimento: "",
  celular: "",
  cep: "",
  cidade: "",
  estado: "",
};

export default function RegisterDrawer({ open, onClose, onSuccess, onLogin }) {
  const [form, setForm] = useState(emptyForm);

  // Devolve o onChange de um campo, aplicando a máscara quando houver
  function update(name, mask = (value) => value) {
    return (e) => {
      const value = mask(e.target.value);
      setForm((prev) => ({ ...prev, [name]: value }));
    };
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: chamar a API de cadastro aqui (dados em "form")
    onSuccess?.();
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Faça seu cadastro"
      subtitle="Preencha seus dados para participar"
      titleId="register-title"
    >
      <form
        onSubmit={handleSubmit}
        className="flex flex-1 flex-col px-6 py-8 sm:px-8"
      >
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
          <Field
            label="Nome completo*"
            className="sm:col-span-2"
            type="text"
            autoComplete="name"
            placeholder="Digite"
            required
            value={form.nome}
            onChange={update("nome")}
          />

          <Field
            label="E-mail*"
            className="sm:col-span-2"
            type="email"
            autoComplete="email"
            placeholder="Digite"
            required
            value={form.email}
            onChange={update("email")}
          />

          <Field
            label="CPF*"
            className="sm:col-span-2"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="000.000.000-00"
            required
            minLength={14}
            value={form.cpf}
            onChange={update("cpf", maskCpf)}
          />

          <Field
            label="Data de nascimento*"
            type="text"
            inputMode="numeric"
            autoComplete="bday"
            placeholder="DD/MM/AAAA"
            required
            minLength={10}
            value={form.nascimento}
            onChange={update("nascimento", maskDate)}
          />

          <Field
            label="Celular*"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(00) 00000-0000"
            required
            minLength={14}
            value={form.celular}
            onChange={update("celular", maskPhone)}
          />

          <Field
            label="CEP*"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="00000-000"
            required
            minLength={9}
            value={form.cep}
            onChange={update("cep", maskCep)}
          />

          <Field
            label="Cidade*"
            type="text"
            autoComplete="address-level2"
            placeholder="Digite"
            required
            value={form.cidade}
            onChange={update("cidade")}
          />

          <Field
            label="Estado*"
            className="sm:col-span-2"
            type="text"
            autoComplete="address-level1"
            placeholder="Digite"
            required
            value={form.estado}
            onChange={update("estado")}
          />
        </div>

        <button
          type="submit"
          className="mx-auto mt-10 block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white"
        >
          Cadastrar
        </button>

        <p className="mt-auto pt-8 text-center text-xs">
          Já tem cadastro?{" "}
          <button type="button" onClick={onLogin} className="font-bold underline">
            Entrar
          </button>
        </p>
      </form>
    </Drawer>
  );
}