import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FloatingLabelInputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  error?: string;
}

export function FloatingLabelInput({
  label,
  type = "text",
  placeholder = "",
  value: controlledValue,
  onChange,
  className = "",
  error = "",
}: FloatingLabelInputProps) {
  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState("");

  const value = controlledValue !== undefined ? controlledValue : internalValue;

  // Determine if field should be required
  const isRequired = type === "email" || type === "password";

  // Determine actual input type (for password visibility toggle)
  const inputType = type === "password" && showPassword ? "text" : type;

  const validateField = (fieldValue: string) => {
    if (isRequired && !fieldValue.trim()) {
      return `${label} es requerido`;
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

    // Clear validation error when user starts typing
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

    // Validate on blur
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
          className={`w-full px-4 py-3 ${type === "password" ? "pr-12" : ""} border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 peer text-neutral-600 text-sm ${
            hasError
              ? "border-red-400 focus:ring-red-500 focus:border-transparent"
              : "border-gray-400 focus:ring-blue-500 focus:border-transparent"
          }`}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-gray-700 focus:outline-none"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      <label
        className={`absolute left-3 pointer-events-none transition-all duration-200 ease-in-out bg-white rounded px-1 ${
          isFloating
            ? `-top-2 text-xs ${hasError ? "text-red-500" : "text-blue-500"}`
            : `top-4 text-xs ${hasError ? "text-red-500" : "text-gray-500"}`
        }`}
      >
        {label}
        {isRequired && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Error message */}
      {hasError && (
        <p className="mt-1 text-xs text-red-500 animate-in slide-in-from-top-1 duration-200">
          {validationError || error}
        </p>
      )}
    </div>
  );
}
