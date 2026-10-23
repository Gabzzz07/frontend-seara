"use client";

import { useRef, useState } from "react";
import Drawer from "./Drawer";
import Field from "./Field";
import { maskCpf, maskPhone, maskCep } from "./masks";

export default function RegisterDrawer({ open, onClose, onSuccess, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cpf, setCpf] = useState("");
  const [phone, setPhone] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [address, setAddress] = useState("");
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
    JSON.stringify({ email, cpf, phone, zipCode, address, city, stateId })
  );
} catch {}

    // Simulando um delay de rede de meio segundo
    setTimeout(() => {
      // Finge que o cadastro deu certo: fecha o painel de registo e abre o login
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
      <form onSubmit={handleSubmit} className="flex flex-1 flex-col px-6 py-8 sm:px-8">
        
        <Field
          ref={firstInputRef}
          label="E-mail*"
          className="mb-4"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Field
          label="Senha*"
          className="mb-4"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Field
          label="CPF*"
          className="mb-4"
          type="text"
          required
          value={cpf}
          onChange={(e) => setCpf(maskCpf(e.target.value))}
        />

        <div className="grid grid-cols-2 gap-4 mb-4">
          <Field
            label="Celular*"
            type="text"
            required
            value={phone}
            onChange={(e) => setPhone(maskPhone(e.target.value))}
          />
          <Field
            label="CEP*"
            type="text"
            required
            value={zipCode}
            onChange={(e) => setZipCode(maskCep(e.target.value))}
          />
        </div>

        <Field
          label="Endereço*"
          className="mb-4"
          type="text"
          required
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Field
            label="ID da Cidade*"
            type="number"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Field
            label="ID do Estado*"
            type="number"
            required
            value={stateId}
            onChange={(e) => setStateId(e.target.value)}
          />
        </div>

        {erro && <p className="mb-4 text-center text-xs font-bold text-red-600">{erro}</p>}

        <button
          type="submit"
          className="mx-auto mt-4 block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white hover:bg-[#e63c32] transition-colors"
        >
          Cadastrar
        </button>

        <p className="mt-auto pt-8 text-center text-xs">
          Já tem cadastro?{" "}
          <button type="button" onClick={onLogin} className="font-bold underline">
            Faça login
          </button>
        </p>
      </form>

      
    </Drawer>
  );
}