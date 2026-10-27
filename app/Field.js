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

  const currentType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <label className={`relative block w-full ${className}`}>
      {label && (
        <span className="absolute -top-[9px] left-7 z-10 bg-[#F2F2F2] px-2 text-xs text-[#251F21]/80">
          {label}
        </span>
      )}

      <input
        {...inputProps}
        type={currentType}
        className={`h-[56px] w-full rounded-md border border-[#251F21]/70 bg-transparent px-5 text-base text-[#251F21] outline-none transition-colors placeholder:text-[#251F21]/60 focus:border-[#FC473D] focus:ring-1 focus:ring-[#FC473D] ${
          isPassword ? "pr-12" : ""
        }`}
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#251F21]/60 transition-colors hover:text-[#251F21]"
          tabIndex={-1}
          aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
        >
          {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
        </button>
      )}
    </label>
  );
}