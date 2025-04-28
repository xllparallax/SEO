import React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../../lib";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const textareaVariants = cva(
  "w-full px-3 py-2 border border-gray-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none",
  {
    variants: {
      state: {
        default: "border-outline bg-white text-text focus:ring-main-light",
        error: "border-error focus:ring-error-light",
        disabled: "bg-disabled text-gray-500 cursor-not-allowed",
      },
    },
    defaultVariants: {
      state: "default",
    },
  }
);

export function Textarea({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: TextareaProps) {
  const hasError = Boolean(error);
  const describedById = hasError
    ? `${id}-error`
    : helperText
      ? `${id}-helper`
      : undefined;

  return (
    <>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-dark mb-1"
        >
          {label}
        </label>
      )}
      <textarea
        id={id}
        aria-invalid={hasError}
        aria-describedby={describedById}
        className={cn(
          textareaVariants({
            state: hasError ? "error" : props.disabled ? "disabled" : "default",
          }),
          className
        )}
        {...props}
      />
      {hasError && (
        <p
          id={`${id}-error`}
          className="mt-1 text-sm text-[var(--color-error)]"
        >
          {error}
        </p>
      )}
      {!hasError && helperText && (
        <p
          id={`${id}-helper`}
          className="mt-1 text-sm text-[var(--color-text-light)]"
        >
          {helperText}
        </p>
      )}
    </>
  );
}
