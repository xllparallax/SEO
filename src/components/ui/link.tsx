import { cva, type VariantProps } from "class-variance-authority";
import { ComponentProps, PropsWithChildren } from "react";
import { LinkProps, Link as LinkTanstack } from "@tanstack/react-router";
import { cn } from "../../../lib";

const linkButtonVariants = cva(
  "inline-flex items-center px-4 py-2 font-semibold rounded-lg transition-all duration-300 text-xs group relative cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-main text-white hover:bg-main-hover",
        outline: "border-2 border-main text-main hover:bg-main-light",
        disabled:
          "opacity-50 pointer-events-none text-gray-300 border-gray-300",
      },
      size: {
        sm: "px-3 py-1 text-xs",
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

type Props = PropsWithChildren<
  ComponentProps<typeof LinkTanstack & LinkProps>
> &
  VariantProps<typeof linkButtonVariants>;

export function Link({
  to,
  className,
  size,
  variant,
  children,
  ...props
}: Props) {
  return (
    <LinkTanstack
      to={to}
      className={cn(
        linkButtonVariants({
          size,
          variant,
          className,
        })
      )}
      {...props}
    >
      {children}
    </LinkTanstack>
  );
}
