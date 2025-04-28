/* eslint-disable @typescript-eslint/no-explicit-any */
import { cn } from "../../../lib";
import { Loader } from "lucide-react";
import { Link, LinkProps } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import {
  ReactNode,
  ElementType,
  ComponentProps,
  PropsWithChildren,
} from "react";

const buttonVariants = cva(
  "inline-flex items-center px-4 py-2 rounded-lg transition-all duration-300 text-xs group relative cursor-pointer",
  {
    variants: {
      variant: {
        default: "text-white font-bold border border-main",
        secondary: "bg-secondary text-white hover:bg-secondary-hover",
        outline:
          "border-2 border-main text-main hover:bg-main-light hover:text-white",
        disabled:
          "text-indigo-500 font-semibold cursor-not-allowed opacity-50 border",
        loading: "font-bold border border-main",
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
      loadingText?: string;
      shiny?: boolean;
      shineSpeed?: number;
    }
>;

export function GenerateIaButton<T extends ElementType = "button">({
  as,
  className,
  size,
  variant,
  isLoading,
  icon,
  loadingText,
  shiny,
  shineSpeed = 5,
  children,
  ...props
}: ButtonProps<T>) {
  const Component = as === "link" ? Link : "button";
  const isDisabled = isLoading || props.disabled;

  const shouldApplyShiny = shiny && (isLoading || !props.disabled);

  const shinyProps = shouldApplyShiny
    ? {
        className:
          "flex justify-center items-center text-indigo-500 bg-clip-text inline-block animate-shine",
        style: {
          backgroundImage:
            "linear-gradient(120deg, rgba(99,102,241,0) 40%, rgb(99, 71, 240) 50%, rgba(99,102,241,0) 60%)",
          backgroundSize: "200% 100%",
          WebkitBackgroundClip: "text",
          animationDuration: `${shineSpeed}s`,
        },
      }
    : null;

  return (
    <Component
      className={cn(
        buttonVariants({
          size,
          variant: isLoading ? "loading" : isDisabled ? "disabled" : variant,
          className,
        }),
        isDisabled && "opacity-80"
      )}
      disabled={isDisabled && Component === "button"}
      {...(props as any)}
    >
      {isLoading ? (
        <>
          <Loader size={17} className="text-indigo-500 animate-spin mr-2" />
          {shouldApplyShiny ? (
            <span className={shinyProps!.className} style={shinyProps!.style}>
              {loadingText || children}
            </span>
          ) : (
            <span>{loadingText || children}</span>
          )}
        </>
      ) : (
        <>
          {icon && <span className="mr-2 flex items-center">{icon}</span>}
          {shouldApplyShiny ? (
            <span className={shinyProps!.className} style={shinyProps!.style}>
              {children}
            </span>
          ) : (
            <span>{children}</span>
          )}
        </>
      )}
    </Component>
  );
}
