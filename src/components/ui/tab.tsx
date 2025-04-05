import { Link, LinkProps } from "@tanstack/react-router";
import { cn } from "../../../lib";
import { cva } from "class-variance-authority";
import { ComponentProps, ElementType, PropsWithChildren } from "react";

const tabVariants = cva(
  "font-medium text-xs flex items-center transition-all duration-300 cursor-pointer",
  {
    variants: {
      active: {
        true: "font-bold",
        false: "",
      },
      variant: {
        bordered: "py-4 px-6 border-b-2",
        filled: "px-3 py-2 rounded-md",
      },
    },
    compoundVariants: [
      {
        active: true,
        variant: "bordered",
        className: "border-indigo-500 text-indigo-600",
      },
      {
        active: false,
        variant: "bordered",
        className:
          "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
      },
      {
        active: true,
        variant: "filled",
        className: "bg-indigo-50 text-indigo-700",
      },
      {
        active: false,
        variant: "filled",
        className: "text-gray-600 hover:bg-gray-50",
      },
    ],
    defaultVariants: {
      variant: "bordered",
    },
  }
);

type TabProps<T extends ElementType> = PropsWithChildren<
  (T extends "button" ? ComponentProps<"button"> : LinkProps) & {
    as?: T;
    className?: string;
    active?: boolean;
    variant?: "bordered" | "filled";
  }
>;

export function Tab<T extends ElementType = "button">({
  as,
  className,
  active,
  variant,
  children,
  ...props
}: TabProps<T>) {
  const Component = as === "link" ? Link : "button";

  return (
    <Component
      className={cn(tabVariants({ active: !!active, variant }), className)}
      {...(props as any)}
    >
      {children}
    </Component>
  );
}
