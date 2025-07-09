import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useTranslation } from "react-i18next";

interface FloatingLabelInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  error?: string;
  disableAutocomplete?: boolean; // Nueva propiedad
}

export function FloatingLabelInput({
  label,
  type = "text",
  placeholder = "",
  value: controlledValue,
  onChange,
  className = "",
  error = "",
  disableAutocomplete = false, // Por defecto false (autocompletado activado)
}: FloatingLabelInputProps) {
  const { t } = useTranslation();

  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState("");

  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const isRequired = type === "email" || type === "password";

  const inputType = type === "password" && showPassword ? "text" : type;

  const getAutocompleteProps = () => {
    if (!disableAutocomplete) {
      return {};
    }

    return {
      autoComplete: type === "password" ? "new-password" : "off",
      autoCorrect: "off",
      autoCapitalize: "off",
      spellCheck: false,
      "data-form-type": "other",
      "data-lpignore": "true",
      name: `secure-field-${Math.random().toString(36).substr(2, 9)}`,
    };
  };

  const validateField = (fieldValue: string) => {
    if (isRequired && !fieldValue.trim()) {
      return t("common:error.required", { label: label });
    }

    if (type === "email" && fieldValue.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(fieldValue)) {
        return "Por favor ingresa un email válido";
      }
    }

    if (type === "password" && fieldValue.trim()) {
      if (fieldValue.length < 6) {
        return "La contraseña debe tener al menos 6 caracteres";
      }
    }

    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    if (validationError || error) {
      setValidationError("");
    }

    if (onChange) {
      onChange(newValue);
    } else {
      setInternalValue(newValue);
    }
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);

    const errorMsg = validateField(value);
    setValidationError(errorMsg);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const isFloating = isFocused || value.length > 0;
  const hasError = validationError || error;

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <input
          type={inputType}
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isFloating ? placeholder : ""}
          required={isRequired}
          {...getAutocompleteProps()} // Aplica las propiedades de autocompletado
          className={`w-full px-4 py-3 ${type === "password" ? "pr-12" : ""} border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 peer text-neutral-600 dark:text-gray-300 text-sm ${
            hasError
              ? "border-red-400 focus:ring-red-500 focus:border-transparent"
              : "border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-transparent"
          }`}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-700 focus:outline-none"
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff
                size={18}
                className="text-gray-600 dark:text-gray-300 cursor-pointer"
              />
            ) : (
              <Eye
                size={18}
                className="text-gray-600 dark:text-gray-300 cursor-pointer"
              />
            )}
          </button>
        )}
      </div>

      <label
        className={`absolute left-3 pointer-events-none transition-all dark:text-white duration-200 ease-in-out bg-white dark:bg-gray-800 rounded px-1 ${
          isFloating
            ? `-top-2 text-xs ${hasError ? "text-red-500" : "text-blue-500"}`
            : `top-4 text-xs ${hasError ? "text-red-500" : "text-gray-500"}`
        }`}
      >
        {label}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>

      {hasError && (
        <p className="mt-1 text-xs text-red-500 animate-in slide-in-from-top-1 duration-200">
          {validationError || error}
        </p>
      )}
    </div>
  );
}
