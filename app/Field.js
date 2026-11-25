
"use client";

import { forwardRef, useId, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const Field = forwardRef(function Field(
  {
    label,
    type = "text",
    className = "",
    error = "",
    onChange,
    onBlur,
    id,
    ...inputProps
  },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const generatedId = useId();

  const inputId = id || generatedId;
  const isPassword = type === "password";

  const currentType = isPassword
    ? showPassword
      ? "text"
      : "password"
    : type;

  return (
    <>
      <style jsx global>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 1000px #f2f2f2 inset !important;
          box-shadow: 0 0 0 1000px #f2f2f2 inset !important;
          -webkit-text-fill-color: #251f21 !important;
          caret-color: #251f21 !important;
          background-color: #f2f2f2 !important;
          background-image: none !important;
          transition: background-color 999999s ease-in-out 0s !important;
        }
      `}</style>

      <div className={`relative block w-full ${className}`}>
        <label htmlFor={inputId} className="relative block w-full">
          {label && (
            <span className="absolute -top-[9px] left-7 z-10 bg-[#F2F2F2] px-2 text-xs text-[#251F21]/80">
              {label}
            </span>
          )}

          <input
            {...inputProps}
            ref={ref}
            id={inputId}
            type={currentType}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${inputId}-error` : undefined}
            className={`h-[56px] w-full rounded-md border ${
              error
                ? "border-red-600 focus:border-red-600 focus:ring-red-600"
                : "border-[#251F21]/70 focus:border-[#FC473D] focus:ring-[#FC473D]"
            } bg-transparent px-5 text-base text-[#251F21] outline-none transition-colors placeholder:text-[#251F21]/60 focus:ring-1 ${
              isPassword ? "pr-12" : ""
            }`}
          />

          {isPassword && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#251F21]/60 transition-colors hover:text-[#251F21]"
              tabIndex={-1}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? (
                <FaEyeSlash size={20} />
              ) : (
                <FaEye size={20} />
              )}
            </button>
          )}
        </label>

        {error && (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-1 px-1 text-xs font-medium text-red-600"
          >
            {error}
          </p>
        )}
      </div>
    </>
  );
});

export default Field;
