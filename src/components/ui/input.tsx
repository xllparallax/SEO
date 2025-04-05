import React, { ComponentProps, PropsWithChildren } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../../lib";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const inputVariants = cva(
  "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500",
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

type LabelProps = PropsWithChildren<ComponentProps<"label">>;

export function Label({ children, ...props }: LabelProps) {
  return (
    <label
      {...props}
      className="block text-sm md:text-xs font-semibold text-gray-900 mb-3"
    >
      {children}
    </label>
  );
}

export function InputText({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: InputProps) {
  const hasError = Boolean(error);
  const describedById = hasError
    ? `${id}-error`
    : helperText
      ? `${id}-helper`
      : undefined;

  return (
    <>
      {label && (
        <Label
          htmlFor={id}
          className="block text-sm md:text-xs font-medium text-dark mb-1"
        >
          {label}
        </Label>
      )}
      <input
        type="text"
        id={id}
        aria-invalid={hasError}
        aria-describedby={describedById}
        className={cn(
          inputVariants({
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
