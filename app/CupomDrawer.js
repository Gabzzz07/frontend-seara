"use client";

import { useState, useRef } from "react";
import { 
  FaXmark, 
  FaTrash, 
  FaArrowUpFromBracket, 
  FaMinus, 
  FaPlus, 
  FaCircleInfo, 
  FaCircleCheck 
} from "react-icons/fa6";

const mockProducts = [
  { id: 1, name: "Lasanha Bolonhesa Seara 350g", price: 5.22, isAccelerator: false },
  { id: 2, name: "Lasanha Bolonhesa Seara 600g", price: 8.50, isAccelerator: false },
  { id: 3, name: "Lasanha Parisiense Seara 600g", price: 5.22, isAccelerator: false },
  { id: 4, name: "Lasanha 4 Queijos Seara 600g", price: 9.00, isAccelerator: false },
  { id: 5, name: "Salsicha Frankfurt Seara Gourmet 240g", price: 12.00, isAccelerator: true },
];

const mockLuckyNumbers = Array(8).fill("0000 00000");

export default function CupomDrawer({ open, onClose }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [productToSelect, setProductToSelect] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addedProducts, setAddedProducts] = useState([]);
  
  const [cnpj, setCnpj] = useState("");
  const [dataCompra, setDataCompra] = useState("");
  const [numeroCupom, setNumeroCupom] = useState("");
  const [cupomFile, setCupomFile] = useState(null);
  const fileInputRef = useRef(null);
  
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showLuckyNumbers, setShowLuckyNumbers] = useState(false);

  const filteredProducts = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectProduct = (product) => {
    setProductToSelect(product);
    setQuantity(1);
    setShowDropdown(false);
    setSearchQuery("");
  };

  const confirmAddProduct = () => {
    if (productToSelect) {
      setAddedProducts([...addedProducts, { ...productToSelect, qty: quantity }]);
      setProductToSelect(null);
    }
  };

  const removeProduct = (indexToRemove) => {
    setAddedProducts(addedProducts.filter((_, idx) => idx !== indexToRemove));
  };

  const handleFinalizeClick = () => {
    setShowConfirmation(true);
  };

  const submitCoupon = () => {
    setShowConfirmation(false);
    setIsSuccess(true);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setShowLuckyNumbers(false);
    setAddedProducts([]);
    setSearchQuery("");
    setCnpj("");
    setDataCompra("");
    setNumeroCupom("");
    setCupomFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileChange = (e) => {
    setCupomFile(e.target.files?.[0] ?? null);
  };

  const removeFile = () => {
    setCupomFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  if (!open) return null;

  return (
    <>
      {/* Overlay escuro */}
      <div className="fixed inset-0 z-[60] bg-black/60 transition-opacity" onClick={onClose} />

      {/* DRAWER PRINCIPAL */}
      <div className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-[500px] flex-col bg-[#F2F2F2] shadow-2xl overflow-y-auto">
        
        {!isSuccess && (
          <div className="relative bg-[#FC473D] px-8 py-6 text-white shrink-0">
            <button type="button" onClick={onClose} className="absolute right-6 top-6 text-white hover:opacity-80">
              <FaXmark size={24} />
            </button>
            <h2 className="text-xl font-black uppercase tracking-wider">Cadastrar Cupom</h2>
            <p className="mt-1 text-sm font-medium">Aumente as suas chances!</p>
          </div>
        )}

        {isSuccess ? (
          <div className="relative flex h-full flex-col items-center justify-center bg-[#F2F2F2] p-8 text-center">
            <button type="button" onClick={onClose} className="absolute right-6 top-6 text-gray-500 hover:text-black">
              <FaXmark size={24} />
            </button>

            <FaCircleCheck className="mb-6 text-[80px] text-[#FC473D]" />
            
            <h2 className="mb-12 text-xl font-black uppercase tracking-wider text-[#231f20]">
              Cupom Fiscal<br />Cadastrado com sucesso
            </h2>

            <button 
              type="button"
              onClick={resetForm} 
              className="mb-6 w-full max-w-[340px] rounded-full bg-[#FC473D] py-4 text-xs font-black uppercase tracking-widest text-white shadow-md hover:scale-105 hover:bg-[#e63c32] transition-all"
            >
              Cadastrar novo cupom fiscal
            </button>

            <button 
              type="button"
              onClick={() => setShowLuckyNumbers(true)} 
              className="text-xs font-black uppercase tracking-wider text-[#231f20] underline underline-offset-4 hover:text-[#FC473D]"
            >
              Meus números da sorte
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col p-8">
            <div className="mb-10 rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-6 text-sm font-black uppercase tracking-wide text-[#231f20]">
                Encontre o produto Seara que está no seu cupom
              </h3>
              <div className="relative mb-6">
                <label className="absolute -top-2 left-3 bg-white px-1 text-[10px] font-bold text-gray-500">Produto Seara</label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowDropdown(true); }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Digite aqui o nome do produto"
                  className="h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm font-bold outline-none focus:border-[#FC473D]"
                  style={{ color: "black", WebkitTextFillColor: "black" }}
                />
                {showDropdown && searchQuery && (
                  <div className="absolute left-0 top-full z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg">
                    {filteredProducts.map((p) => (
                      <button 
                        type="button" 
                        key={p.id} 
                        onClick={() => handleSelectProduct(p)} 
                        className="w-full border-b border-gray-100 px-4 py-3 text-left text-xs font-bold text-gray-700 hover:bg-[#FFD400] hover:text-black"
                      >
                        {p.name}
                        {p.isAccelerator && <span className="ml-1 text-[#FC473D]">| PRODUTO ACELERADOR • VALE 2X</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <h4 className="mb-3 text-[11px] font-black uppercase tracking-wide text-[#231f20]">Produtos Adicionados</h4>
              {addedProducts.length > 0 ? (
                <div className="space-y-3">
                  {addedProducts.map((p, idx) => (
                    <div key={idx} className="relative flex items-center justify-between rounded-md bg-[#FC473D] p-3 text-white">
                      <div>
                        <p className="text-xs font-bold">{p.name}</p>
                        <p className="mt-1 text-[10px] text-gray-200">Quantidade: {p.qty} | Preço unitário: R$ {p.price.toFixed(2).replace('.', ',')}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {p.isAccelerator && (
                          <span className="rounded bg-[#FFD400] px-2 py-1 text-center text-[7px] font-black leading-tight text-[#FC473D]">
                            PRODUTO<br />ACELERADOR<br /><span className="text-xs">2X</span>
                          </span>
                        )}
                        <button type="button" onClick={() => removeProduct(idx)} className="text-white hover:text-gray-300"><FaTrash size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-sm font-medium text-gray-500">Nenhum produto adicionado</p>
              )}
              <div className="mt-24 border-t border-[#FC473D]/40" />
            </div>

            <div>
              <h3 className="mb-6 text-sm font-black uppercase tracking-wide text-[#231f20]">Informe os dados do cupom fiscal</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <label className="relative block">
                  <span className="absolute -top-2 left-3 bg-[#F2F2F2] px-1 text-[10px] font-bold text-gray-500">CNPJ*</span>
                  <input 
                    type="text" 
                    value={cnpj}
                    onChange={(e) => setCnpj(e.target.value)}
                    placeholder="Digite" 
                    className="h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm font-bold outline-none focus:border-[#FC473D]"
                    style={{ color: "black", WebkitTextFillColor: "black" }}
                  />
                </label>
                <label className="relative block">
                  <span className="absolute -top-2 left-3 bg-[#F2F2F2] px-1 text-[10px] font-bold text-gray-500">Data da compra*</span>
                  <input 
                    type="text" 
                    value={dataCompra}
                    onChange={(e) => setDataCompra(e.target.value)}
                    placeholder="Digite" 
                    className="h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm font-bold outline-none focus:border-[#FC473D]"
                    style={{ color: "black", WebkitTextFillColor: "black" }}
                  />
                </label>
              </div>
              <label className="relative block mb-6">
                <span className="absolute -top-2 left-3 bg-[#F2F2F2] px-1 text-[10px] font-bold text-gray-500">Número de cupom fiscal*</span>
                <input 
                  type="text" 
                  value={numeroCupom}
                  onChange={(e) => setNumeroCupom(e.target.value)}
                  placeholder="Digite" 
                  className="h-12 w-full rounded-md border border-gray-300 bg-white px-4 text-sm font-bold outline-none focus:border-[#FC473D]"
                  style={{ color: "black", WebkitTextFillColor: "black" }}
                />
              </label>
              
              {/* Anexo do cupom fiscal */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
              />
              {cupomFile ? (
                <div className="flex h-12 w-full items-center gap-3 rounded-md border border-gray-300 bg-white px-4">
                  <FaArrowUpFromBracket size={14} className="shrink-0 text-gray-500" />
                  <span className="flex-1 truncate text-sm text-gray-700">{cupomFile.name}</span>
                  <button
                    type="button"
                    onClick={removeFile}
                    aria-label="Remover arquivo"
                    className="text-gray-500 hover:text-[#FC473D]"
                  >
                    <FaTrash size={13} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex h-12 w-full items-center gap-3 rounded-md border border-dashed border-gray-300 bg-white px-4 text-left text-sm text-gray-500 hover:border-[#FC473D]"
                >
                  <FaArrowUpFromBracket size={14} className="shrink-0" />
                  Anexar foto do cupom fiscal
                </button>
              )}

              <button 
                type="button"
                onClick={handleFinalizeClick}
                disabled={addedProducts.length === 0}
                className={`mt-4 h-12 w-full rounded-full text-sm font-black uppercase tracking-wider text-white transition-colors ${addedProducts.length > 0 ? "bg-[#FC473D] hover:bg-[#801e1b]" : "bg-gray-400 cursor-not-allowed"}`}
              >
                Cadastrar Cupom
              </button>
            </div>

            <div className="mt-auto flex items-start gap-3 pt-10 text-[10px] leading-relaxed text-gray-500">
              <FaCircleInfo size={16} className="mt-0.5 shrink-0 text-[#FC473D]" />
              <p>
                Para participar, o cupom fiscal precisa ser de no mínimo R$ 20,00. A promoção não é
                acumulativa. Compras com valores excedentes a R$ 18,00, que não completem seus
                múltiplos, serão desprezados.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: Quantidade */}
      {productToSelect && !isSuccess && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4">
          <div className="relative w-full max-w-[400px] rounded-2xl bg-white p-8 text-center shadow-xl">
            <button type="button" onClick={() => setProductToSelect(null)} className="absolute right-4 top-4 text-gray-400 hover:text-black"><FaXmark size={20} /></button>
            <h3 className="mb-8 mt-4 text-sm font-black uppercase text-black">{productToSelect.name}</h3>
            <p className="mb-3 text-xs font-bold text-gray-600">Quantidade</p>
            <div className="mx-auto flex w-32 items-center justify-between rounded-full border border-gray-200 p-1 mb-8">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white"><FaMinus size={12} /></button>
              <span className="text-base font-bold text-black">{String(quantity).padStart(2, '0')}</span>
              <button type="button" onClick={() => setQuantity(quantity + 1)} className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white"><FaPlus size={12} /></button>
            </div>
            <button type="button" onClick={confirmAddProduct} className="h-12 w-full rounded-full bg-[#FC473D] text-sm font-black uppercase text-white hover:bg-[#e63c32]">Adicionar Produto</button>
          </div>
        </div>
      )}

      {/* MODAL: Confirmação */}
      {showConfirmation && !isSuccess && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/60 p-4">
          <div className="relative w-full max-w-[360px] rounded-2xl bg-white px-8 py-10 text-center shadow-xl">
            <button type="button" onClick={() => setShowConfirmation(false)} className="absolute right-4 top-4 text-gray-400 hover:text-black"><FaXmark size={20} /></button>
            <h3 className="mb-4 text-base font-black uppercase text-[#231f20]">Deseja finalizar o cadastro de cupom?</h3>
            <p className="mb-8 text-xs leading-relaxed text-gray-600">Caso esteja faltando algo, volte e repita a seleção.<br />Lembre-se! após finalizar o cadastro do cupom você não poderá alterá-lo.</p>
            <div className="flex flex-col gap-3">
              <button type="button" onClick={() => setShowConfirmation(false)} className="w-full rounded-full bg-[#FC473D] py-3 text-[11px] font-black uppercase tracking-wider text-white hover:bg-[#e63c32]">Voltar e refazer seleção</button>
              <button type="button" onClick={submitCoupon} className="w-full rounded-full bg-[#FC473D] py-3 text-[11px] font-black uppercase tracking-wider text-white hover:bg-[#e63c32]">Finalizar cadastro</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Números da Sorte */}
      {showLuckyNumbers && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 sm:p-6">
          <div className="relative flex max-h-[85vh] w-full max-w-[380px] flex-col rounded-lg bg-[#F2F2F2] px-8 py-10 shadow-2xl">
            <button type="button" onClick={() => setShowLuckyNumbers(false)} className="absolute right-5 top-5 text-gray-500 hover:text-black">
              <FaXmark size={20} />
            </button>

            <h2 className="text-lg font-black uppercase tracking-wide text-[#231f20]">
              Números da Sorte
            </h2>
            <p className="mt-2 text-[13px] text-gray-700">
              Esses são os números da sorte deste cupom.
            </p>

            <hr className="my-5 border-gray-300" />

            <div className="flex-1 overflow-y-auto pr-2">
              <ul className="flex flex-col gap-3 text-[13px] text-gray-600">
                {mockLuckyNumbers.map((numero, idx) => (
                  <li key={idx} className="tracking-widest">{numero}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 text-center">
              <button 
                type="button"
                onClick={() => setShowLuckyNumbers(false)} 
                className="text-[10px] font-bold uppercase tracking-wider text-gray-500 underline underline-offset-4 hover:text-[#FC473D] transition-colors"
              >
                Voltar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}