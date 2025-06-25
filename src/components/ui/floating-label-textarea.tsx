import { useState } from "react";
import { useTranslation } from "react-i18next";

interface FloatingLabelTextareaProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  error?: string;
  disableAutocomplete?: boolean;
  rows?: number;
  maxLength?: number;
  resize?: "none" | "vertical" | "horizontal" | "both";
  height?: string;
  minHeight?: string;
  maxHeight?: string;
}

export function FloatingLabelTextarea({
  label,
  placeholder = "",
  value: controlledValue,
  onChange,
  className = "",
  error = "",
  disableAutocomplete = false,
  rows = 4,
  maxLength,
  resize = "vertical",
  height,
  minHeight,
  maxHeight,
}: FloatingLabelTextareaProps) {
  const { t } = useTranslation();

  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [validationError, setValidationError] = useState("");

  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const getAutocompleteProps = () => {
    if (!disableAutocomplete) {
      return {};
    }

    return {
      autoComplete: "off",
      autoCorrect: "off",
      autoCapitalize: "off",
      spellCheck: false,
      "data-form-type": "other",
      "data-lpignore": "true",
      name: `secure-field-${Math.random().toString(36).substr(2, 9)}`,
    };
  };

  const validateField = (fieldValue: string) => {
    if (!fieldValue.trim()) {
      return t("common:error.required", { label: label });
    }

    if (maxLength && fieldValue.length > maxLength) {
      return `El texto no puede exceder ${maxLength} caracteres`;
    }

    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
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

  const isFloating = isFocused || value.length > 0;
  const hasError = validationError || error;

  const resizeClass = {
    none: "resize-none",
    vertical: "resize-y",
    horizontal: "resize-x",
    both: "resize",
  }[resize];

  const getHeightStyles = () => {
    const styles: React.CSSProperties = {};

    if (height) {
      styles.height = height;
    }
    if (minHeight) {
      styles.minHeight = minHeight;
    }
    if (maxHeight) {
      styles.maxHeight = maxHeight;
    }

    return styles;
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <textarea
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={isFloating ? placeholder : ""}
          rows={rows}
          maxLength={maxLength}
          style={getHeightStyles()}
          {...getAutocompleteProps()}
          className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 peer text-neutral-600 dark:text-gray-300 text-sm ${resizeClass} ${
            hasError
              ? "border-red-400 focus:ring-red-500 focus:border-transparent"
              : "border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-transparent"
          }`}
        />
      </div>

      <label
        className={`absolute left-3 pointer-events-none transition-all dark:text-white duration-200 ease-in-out bg-white dark:bg-gray-800 rounded px-1 ${
          isFloating
            ? `-top-2 text-xs ${hasError ? "text-red-500" : "text-blue-500"}`
            : `top-4 text-xs ${hasError ? "text-red-500" : "text-gray-500"}`
        }`}
      >
        {label}
        <span className="text-red-500 ml-1">*</span>
      </label>

      {maxLength && (
        <div className="flex justify-end mt-1">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {value.length}/{maxLength}
          </span>
        </div>
      )}

      {hasError && (
        <p className="mt-1 text-xs text-red-500 animate-in slide-in-from-top-1 duration-200">
          {validationError || error}
        </p>
      )}
    </div>
  );
}
