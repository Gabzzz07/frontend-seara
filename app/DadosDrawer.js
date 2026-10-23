"use client";

import { useEffect, useState } from "react";
import Drawer from "./Drawer";
import Field from "./Field";

// Mesma chave usada no RegisterDrawer ao concluir o cadastro.
const STORAGE_KEY = "user_profile";

const emptyData = {
  email: "",
  cpf: "",
  phone: "",
  zipCode: "",
  address: "",
  city: "",
  stateId: "",
};

export default function DadosDrawer({ open, onClose }) {
  const [data, setData] = useState(emptyData);
  const [found, setFound] = useState(true);

  // Lê os dados salvos toda vez que o painel abre
  useEffect(() => {
    if (!open) return;

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        setData({ ...emptyData, ...saved });
        setFound(true);
      } else {
        setData(emptyData);
        setFound(false);
      }
    } catch {
      setData(emptyData);
      setFound(false);
    }
  }, [open]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Meus dados"
      subtitle="Confira as informações do seu cadastro"
      titleId="dados-title"
    >
      <div className="flex flex-1 flex-col px-6 py-8 sm:px-8">
        {!found && (
          <p className="mb-6 text-center text-xs font-bold text-gray-500">
            Não encontramos os dados do seu cadastro neste navegador.
          </p>
        )}

        <Field
          label="E-mail*"
          className="mb-4"
          type="email"
          readOnly
          value={data.email}
        />

        <Field
          label="CPF*"
          className="mb-4"
          type="text"
          readOnly
          value={data.cpf}
        />

        <div className="mb-4 grid grid-cols-2 gap-4">
          <Field label="Celular*" type="text" readOnly value={data.phone} />
          <Field label="CEP*" type="text" readOnly value={data.zipCode} />
        </div>

        <Field
          label="Endereço*"
          className="mb-4"
          type="text"
          readOnly
          value={data.address}
        />

        <div className="mb-6 grid grid-cols-2 gap-4">
          <Field label="ID da Cidade*" type="text" readOnly value={data.city} />
          <Field
            label="ID do Estado*"
            type="text"
            readOnly
            value={data.stateId}
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mx-auto mt-4 block w-full max-w-[270px] rounded-full bg-[#FC473D] py-3 text-sm font-black uppercase tracking-[1px] text-white transition-colors hover:bg-[#e63c32]"
        >
          Fechar
        </button>
      </div>
    </Drawer>
  );
}