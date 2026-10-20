"use client";

import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

export default function Field({
  label,
  type = "text",
  className = "",
  ...inputProps
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";

  // Alterna o tipo do input entre "text" e "password"
  const currentType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <label className={`relative block ${className}`}>
      {label && (
        <span className="absolute -top-2 left-3 bg-[#F2F2F2] px-1 text-[10px] text-[#231f20]/70 z-10">
          {label}
        </span>
      )}

      <input
        {...inputProps}
        type={currentType}
        className={`h-12 w-full rounded-md border border-[#231f20]/50 bg-transparent px-4 text-sm text-[#231f20] outline-none focus:border-[#FC473D] focus:ring-1 focus:ring-[#FC473D] ${
          isPassword ? "pr-10" : ""
        }`}
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#231f20]/60 hover:text-[#231f20] transition-colors"
          tabIndex={-1}
          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
        >
          {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
        </button>
      )}
    </label>
  );
}