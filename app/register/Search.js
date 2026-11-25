
"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaChevronDown,
  FaMagnifyingGlass,
  FaXmark,
} from "react-icons/fa6";

export default function SearchableSelect({
  label,
  placeholder = "Digite para pesquisar...",
  options = [],
  value = "",
  onChange,
  disabled = false,
  error = "",
  getOptionLabel = (option) =>
    typeof option === "string" ? option : option.name,
  getOptionValue = (option) =>
    typeof option === "string" ? option : option.id,
}) {
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef(null);
  const inputRef = useRef(null);

  const normalizeText = (text) =>
    String(text ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const selectedOption = options.find(
    (option) =>
      String(getOptionValue(option)) === String(value)
  );

  const selectedLabel = selectedOption
    ? getOptionLabel(selectedOption)
    : "";

  const normalizedSearch = normalizeText(search);

  const filteredOptions = options.filter((option) => {
    const labelText = normalizeText(getOptionLabel(option));
    const ufText = normalizeText(option?.uf);

    if (!normalizedSearch) return true;

    return (
      labelText.startsWith(normalizedSearch) ||
      ufText.startsWith(normalizedSearch)
    );
  });

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        setSearch("");
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleSelect(option) {
    onChange?.(getOptionValue(option), option);
    setSearch("");
    setIsOpen(false);
  }

  function handleOpen() {
    if (disabled) return;

    setIsOpen(true);
    setSearch("");

    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div
        className={`
          relative flex h-[56px] w-full items-center
          rounded-md border bg-transparent px-5
          transition-colors duration-200
          ${
            error
              ? "border-red-500"
              : isOpen
                ? "border-[#FC473D]"
                : "border-[#6B6264] hover:border-[#251F21]"
          }
          ${disabled ? "cursor-not-allowed opacity-60" : ""}
        `}
        onClick={handleOpen}
      >
        <label
          className="
            absolute -top-[9px] left-[27px] z-10
            bg-[#F1F1F1] px-2
            text-xs font-normal text-[#82797B]
            pointer-events-none
          "
        >
          {label}
        </label>

        <FaMagnifyingGlass className="mr-3 shrink-0 text-sm text-[#82797B]" />

        <input
          ref={inputRef}
          type="text"
          value={isOpen ? search : selectedLabel}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          onFocus={() => {
            if (!disabled) setIsOpen(true);
          }}
          onChange={(event) => {
            setSearch(event.target.value);
            setIsOpen(true);
          }}
          className="
            h-full min-w-0 flex-1 border-0 bg-transparent
            text-sm text-[#251F21] outline-none
            placeholder:text-[#82797B]
            focus:outline-none focus:ring-0
            disabled:cursor-not-allowed
          "
        />

        {selectedLabel && !disabled && (
          <button
            type="button"
            aria-label={`Limpar ${label}`}
            onClick={(event) => {
              event.stopPropagation();
              onChange?.("", null);
              setSearch("");
              setIsOpen(true);
              inputRef.current?.focus();
            }}
            className="mr-3 shrink-0 cursor-pointer text-[#82797B] transition hover:text-[#FC473D]"
          >
            <FaXmark />
          </button>
        )}

        <FaChevronDown
          className={`
            shrink-0 text-xs text-[#82797B]
            transition-transform duration-200
            ${isOpen ? "rotate-180" : ""}
          `}
        />
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}

      {isOpen && !disabled && (
        <ul
          className="
            absolute left-0 top-full z-[100] mt-2
            max-h-56 w-full overflow-y-auto
            rounded-md border border-[#E5DEDF]
            bg-white p-2 shadow-xl
          "
        >
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => {
              const optionValue = getOptionValue(option);
              const optionLabel = getOptionLabel(option);

              const isSelected =
                String(optionValue) === String(value);

              return (
                <li key={optionValue}>
                  <button
                    type="button"
                    onClick={() => handleSelect(option)}
                    className={`
                      w-full cursor-pointer rounded-md px-3 py-3
                      text-left text-sm transition-colors
                      ${
                        isSelected
                          ? "bg-[#FC473D]/10 font-semibold text-[#FC473D]"
                          : "text-[#251F21] hover:bg-[#F7F3F3]"
                      }
                    `}
                  >
                    {optionLabel}
                  </button>
                </li>
              );
            })
          ) : (
            <li className="px-3 py-4 text-center text-sm text-[#82797B]">
              Nenhum resultado encontrado.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
