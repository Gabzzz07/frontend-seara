
"use client";

import { useState, useRef, useEffect } from "react";
import { maskCnpj, maskDate, maskNumber } from "../components/masks.js";
import { apiFetch } from "../lib/apiFetch.js";

export const MAX_FILE_MB = 8;

function notifyToast(type, message) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("app:toast", { detail: { type, message } })
    );
  }
}

function isValidPurchaseDate(value) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) return false;

  const [day, month, year] = value.split("/").map(Number);
  const date = new Date(year, month - 1, day);

  if (
    date.getDate() !== day ||
    date.getMonth() !== month - 1 ||
    date.getFullYear() !== year
  ) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  return date <= today;
}

export function useCupomDrawer({ open, onClose }) {
  const drawerRef = useRef(null);
  const fileInputRef = useRef(null);

  // Estado dos produtos disponíveis
  const [productState, setProductState] = useState({
    products: [],
    loadingProducts: false,
    productError: "",
  });

  // Estado da seleção e dos produtos adicionados
  const [selection, setSelection] = useState({
    searchQuery: "",
    showDropdown: false,
    productToSelect: null,
    quantity: 1,
    addedProducts: [],
  });

  // Estado dos dados do cupom
  const [form, setForm] = useState({
    cnpj: "",
    dataCompra: "",
    numeroCupom: "",
    cupomFile: null,
    fileError: "",
  });

  // Estado das telas e mensagens
  const [ui, setUi] = useState({
    showConfirmation: false,
    isSuccess: false,
    showLuckyNumbers: false,
    submitError: "",
  });

  const [submitting, setSubmitting] = useState(false);

  // Atualiza um campo sem perder os demais
  const updateSelection = (field, value) => {
    setSelection((previous) => ({
      ...previous,
      [field]:
        typeof value === "function" ? value(previous[field]) : value,
    }));
  };

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: typeof value === "function" ? value(previous[field]) : value,
    }));
  };

  const updateUI = (field, value) => {
    setUi((previous) => ({
      ...previous,
      [field]: typeof value === "function" ? value(previous[field]) : value,
    }));
  };

  const updateProducts = (changes) => {
    setProductState((previous) => ({
      ...previous,
      ...changes,
    }));
  };

  // Compatibilidade com os setters utilizados pelo ComponentsD
  const setProductToSelect = (value) =>
    updateSelection("productToSelect", value);

  const setQuantity = (value) =>
    updateSelection("quantity", value);

  const setShowConfirmation = (value) =>
    updateUI("showConfirmation", value);

  const setSubmitError = (value) =>
    updateUI("submitError", value);

  const setShowLuckyNumbers = (value) =>
    updateUI("showLuckyNumbers", value);

  const {
    products,
    loadingProducts,
    productError,
  } = productState;

  const {
    searchQuery,
    showDropdown,
    productToSelect,
    quantity,
    addedProducts,
  } = selection;

  const {
    cnpj,
    dataCompra,
    numeroCupom,
    cupomFile,
    fileError,
  } = form;

  const {
    showConfirmation,
    isSuccess,
    showLuckyNumbers,
    submitError,
  } = ui;

  // Validações
  const isPurchaseDateInvalid =
    dataCompra.length === 10 && !isValidPurchaseDate(dataCompra);

  const isFormValid =
    cnpj.trim().length > 0 &&
    isValidPurchaseDate(dataCompra) &&
    /^\d+$/.test(numeroCupom.trim()) &&
    addedProducts.length > 0 &&
    cupomFile !== null &&
    addedProducts.every(
      (product) => Number.isInteger(product.qty) && product.qty > 0
    );

  // Busca os produtos quando o drawer é aberto
  useEffect(() => {
    if (!open) return;

    const fetchProducts = async () => {
      try {
        updateProducts({
          loadingProducts: true,
          productError: "",
        });

        const response = await apiFetch("/api/promotions/products/");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(`Erro ${response.status}`);
        }

        updateProducts({
          products: data.map((product) => ({
            id: product.id,
            name: product.name,
            isAccelerator: product.is_accelerator,
            multiplier: product.multiplier,
          })),
        });
      } catch (error) {
        console.error("Erro ao buscar produtos:", error);

        updateProducts({
          productError:
            "Não foi possível carregar os produtos. Tente novamente.",
        });
      } finally {
        updateProducts({ loadingProducts: false });
      }
    };

    fetchProducts();
  }, [open]);

  // Limpa os dados do formulário
  const resetForm = () => {
    setSelection({
      searchQuery: "",
      showDropdown: false,
      productToSelect: null,
      quantity: 1,
      addedProducts: [],
    });

    setForm({
      cnpj: "",
      dataCompra: "",
      numeroCupom: "",
      cupomFile: null,
      fileError: "",
    });

    setUi({
      showConfirmation: false,
      isSuccess: false,
      showLuckyNumbers: false,
      submitError: "",
    });

    updateProducts({ productError: "" });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  // Filtra os produtos
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectProduct = (product) => {
    setSelection((previous) => ({
      ...previous,
      productToSelect: product,
      quantity: 1,
      showDropdown: false,
      searchQuery: "",
    }));
  };

  // Adiciona um produto à lista
  const confirmAddProduct = () => {
    if (!productToSelect) return;

    setSelection((previous) => ({
      ...previous,
      addedProducts: [
        ...previous.addedProducts,
        { ...productToSelect, qty: quantity },
      ],
      productToSelect: null,
    }));
  };

  const removeProduct = (index) => {
    updateSelection("addedProducts", (previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  // Valida os dados antes de abrir a confirmação
  const handleFinalizeClick = () => {
    if (!cnpj.trim()) {
      return setSubmitError("Informe o CNPJ.");
    }

    if (!isValidPurchaseDate(dataCompra)) {
      return setSubmitError(
        "Informe uma data de compra válida e não futura."
      );
    }

    if (!/^\d+$/.test(numeroCupom.trim())) {
      return setSubmitError("Informe um número de cupom válido.");
    }

    if (!addedProducts.length) {
      return setSubmitError("Adicione pelo menos um produto.");
    }

    if (!cupomFile) {
      updateForm("fileError", "A imagem do cupom fiscal é obrigatória.");

      return setSubmitError(
        "Anexe a imagem do cupom fiscal para continuar."
      );
    }

    if (
      !addedProducts.every(
        (product) => Number.isInteger(product.qty) && product.qty > 0
      )
    ) {
      return setSubmitError("Confira a quantidade dos produtos.");
    }

    setSubmitError("");
    updateForm("fileError", "");
    setShowConfirmation(true);
  };

  // Envia o cupom para a API
  const submitCoupon = async () => {
    if (submitting) return;

    if (!cupomFile) {
      updateForm("fileError", "A imagem do cupom fiscal é obrigatória.");
      setSubmitError("Anexe a imagem do cupom fiscal para continuar.");
      setShowConfirmation(false);
      return;
    }

    if (!isFormValid) {
      setSubmitError("Confira os dados e anexe a imagem do cupom.");
      return;
    }

    try {
      setSubmitting(true);
      setSubmitError("");

      const [day, month, year] = dataCompra.split("/");
      const formData = new FormData();

      formData.append("cnpj", cnpj);
      formData.append("purchase_date", `${year}-${month}-${day}`);
      formData.append("invoice_number", numeroCupom);

      formData.append(
        "items",
        JSON.stringify(
          addedProducts.map((product) => ({
            product: product.id,
            quantity: product.qty,
          }))
        )
      );

      formData.append("image", cupomFile);

      const response = await apiFetch("/api/promotions/invoices/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          data?.error ||
          data?.detail ||
          "Não foi possível cadastrar o cupom. Confira os dados e tente novamente.";

        throw new Error(
          typeof message === "string"
            ? message
            : "Verifique os dados informados e tente novamente."
        );
      }

      setShowConfirmation(false);
      updateUI("isSuccess", true);

      notifyToast("success", "Cupom cadastrado com sucesso!");
    } catch (error) {
      console.error("Erro ao cadastrar cupom:", error);

      const message = error.message || "Erro ao cadastrar o cupom.";

      setSubmitError(message);
      notifyToast("error", message);
    } finally {
      setSubmitting(false);
    }
  };

  // Valida o arquivo enviado
  const handleFileChange = (e) => {
    const file = e.target.files?.[0] ?? null;

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      updateForm("cupomFile", null);
      updateForm("fileError", "Envie uma imagem do cupom fiscal.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      updateForm("cupomFile", null);
      updateForm(
        "fileError",
        `O arquivo deve ter no máximo ${MAX_FILE_MB}MB.`
      );
      e.target.value = "";
      return;
    }

    updateForm("fileError", "");
    setSubmitError("");
    updateForm("cupomFile", file);
  };

  const removeFile = () => {
    updateForm("cupomFile", null);
    updateForm("fileError", "A imagem do cupom fiscal é obrigatória.");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Dados e funções disponibilizados para o componente visual
  return {
    drawerRef,
    fileInputRef,

    products,
    loadingProducts,
    productError,
    filteredProducts,

    searchQuery,
    setSearchQuery: (value) => updateSelection("searchQuery", value),

    showDropdown,
    setShowDropdown: (value) => updateSelection("showDropdown", value),

    productToSelect,
    setProductToSelect,

    quantity,
    setQuantity,

    addedProducts,
    confirmAddProduct,
    removeProduct,
    handleSelectProduct,

    cnpj,
    setCnpj: (value) => updateForm("cnpj", value),

    dataCompra,
    setDataCompra: (value) => updateForm("dataCompra", value),

    numeroCupom,
    setNumeroCupom: (value) => updateForm("numeroCupom", value),

    cupomFile,
    fileError,
    handleFileChange,
    removeFile,

    showConfirmation,
    setShowConfirmation,

    isSuccess,
    showLuckyNumbers,
    setShowLuckyNumbers,

    submitting,
    submitError,
    setSubmitError,

    isPurchaseDateInvalid,
    isFormValid,

    handleFinalizeClick,
    submitCoupon,
    resetForm,
    handleClose,

    MAX_FILE_MB,
  };
}
