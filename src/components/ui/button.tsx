import { Link, LinkProps } from "@tanstack/react-router";
import { cn } from "../../../lib";
import { cva, type VariantProps } from "class-variance-authority";
import {
  ComponentProps,
  ElementType,
  PropsWithChildren,
  ReactNode,
} from "react";
import { Loader } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center px-4 py-3 font-semibold rounded-lg transition-all duration-300 text-xs group relative cursor-pointer gap-2",
  {
    variants: {
      variant: {
        default: "bg-main text-white hover:bg-main-hover",
        secondary: "bg-secondary text-white hover:bg-secondary-hover",
        outline:
          "border-2 border-main text-main hover:bg-main-light hover:text-white",
        ghost: "bg-transparent text-main hover:bg-main-light hover:text-white",
        disabled: "bg-disabled text-gray-200 cursor-not-allowed opacity-50",
        loading: "bg-main opacity-70",
      },
      size: {
        sm: "px-3 py-2 text-xs",
        md: "px-4 py-2 text-sm",
        lg: "px-6 py-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

type ButtonProps<T extends ElementType> = PropsWithChildren<
  (T extends "button" ? ComponentProps<"button"> : LinkProps) &
    VariantProps<typeof buttonVariants> & {
      className?: string;
      as?: T;
      isLoading?: boolean;
      icon?: ReactNode;
    }
>;

export function Button<T extends ElementType = "button">({
  as,
  className,
  size,
  variant,
  isLoading,
  icon,
  children,
  ...props
}: ButtonProps<T>) {
  const Component = as === "link" ? Link : "button";
  const isDisabled = isLoading || props.disabled;

  return (
    <Component
      className={cn(
        buttonVariants({
          className,
          size,
          variant: isLoading ? "loading" : isDisabled ? "disabled" : variant,
        }),
        isDisabled && "opacity-50"
      )}
      disabled={isDisabled && Component === "button"}
      {...(props as any)}
    >
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Loader className="animate-spin w-4 h-4" />
        </span>
      )}
      {!isLoading && icon && <span className="flex items-center">{icon}</span>}
      {children && (
        <span className={isLoading ? "invisible" : ""}>{children}</span>
      )}
    </Component>
  );
}
