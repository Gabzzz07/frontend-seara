
"use client";

import { useEffect, useState } from "react";
import Drawer from "./Drawer";
import Field from "./Field";
import { apiFetch } from "./lib/apiFetch.js";

const emptyData = {
  name: "",
  email: "",
  cpf: "",
  birthDate: "",
  phone: "",
  zipCode: "",
  address: "",
  city: "",
  state: "",
};

function formatCpf(value) {
  const digits = String(value || "").replace(/\D/g, "");

  if (digits.length !== 11) return value || "";

  return digits.replace(
    /^(\d{3})(\d{3})(\d{3})(\d{2})$/,
    "$1.$2.$3-$4"
  );
}

function formatPhone(value) {
  const digits = String(value || "").replace(/\D/g, "");

  if (digits.length === 11) {
    return digits.replace(
      /^(\d{2})(\d{5})(\d{4})$/,
      "($1) $2-$3"
    );
  }

  if (digits.length === 10) {
    return digits.replace(
      /^(\d{2})(\d{4})(\d{4})$/,
      "($1) $2-$3"
    );
  }

  return value || "";
}

function formatCep(value) {
  const digits = String(value || "").replace(/\D/g, "");

  if (digits.length !== 8) return value || "";

  return digits.replace(/^(\d{5})(\d{3})$/, "$1-$2");
}

function formatBirthDate(value) {
  if (!value) return "";

  const parts = String(value).split("-");

  if (parts.length !== 3) return value;

  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export default function DadosDrawer({ open, onClose }) {
  const [data, setData] = useState(emptyData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function loadUserData() {
      setLoading(true);
      setError("");

      try {
        const response = await apiFetch("/api/users/me/");

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? "Sua sessão expirou. Faça login novamente."
              : "Não foi possível carregar seus dados."
          );
        }

        const user = await response.json();

        if (cancelled) return;

        setData({
          name: user.name || "",
          email: user.email || "",
          cpf: formatCpf(user.cpf),
          birthDate: formatBirthDate(user.birth_date),
          phone: formatPhone(user.phone),
          zipCode: formatCep(user.zip_code),
          address: user.address || "",
          city: user.city || "",
          state: user.state || "",
        });
      } catch (err) {
        if (cancelled) return;

        console.error("Erro ao carregar dados do usuário:", err);

        setData(emptyData);
        setError(
          err.message || "Não foi possível carregar seus dados."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadUserData();

    return () => {
      cancelled = true;
    };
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
        {loading && (
          <p className="mb-6 text-center text-xs font-bold text-gray-500">
            Carregando seus dados...
          </p>
        )}

        {error && (
          <p className="mb-6 text-center text-xs font-bold text-red-500">
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
            <Field
              label="Nome completo"
              className="mb-4"
              type="text"
              readOnly
              value={data.name}
            />

            <Field
              label="E-mail"
              className="mb-4"
              type="email"
              readOnly
              value={data.email}
            />

            <Field
              label="CPF"
              className="mb-4"
              type="text"
              readOnly
              value={data.cpf}
            />

            <Field
              label="Data de nascimento"
              className="mb-4"
              type="text"
              readOnly
              value={data.birthDate}
            />

            <div className="mb-4 grid grid-cols-2 gap-4">
              <Field
                label="Celular"
                type="text"
                readOnly
                value={data.phone}
              />

              <Field
                label="CEP"
                type="text"
                readOnly
                value={data.zipCode}
              />
            </div>

            <Field
              label="Endereço"
              className="mb-4"
              type="text"
              readOnly
              value={data.address}
            />

            <div className="mb-6 grid grid-cols-2 gap-4">
              <Field
                label="Cidade"
                type="text"
                readOnly
                value={data.city}
              />

              <Field
                label="Estado"
                type="text"
                readOnly
                value={data.state}
              />
            </div>
          </>
        )}

      </div>
    </Drawer>
  );
}
