import { cva } from "class-variance-authority";
import { cn } from "../../../lib";

const textVariants = cva("font-primary text-gray-500", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
    },
    weight: {
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    size: "base",
    weight: "normal",
  },
});

type TextProps = {
  size?: "xs" | "sm" | "base" | "lg" | "xl";
  weight?: "light" | "normal" | "medium" | "bold";
  children: React.ReactNode;
};

export function Text({
  size = "base",
  weight = "normal",
  children,
}: TextProps) {
  return <p className={cn(textVariants({ size, weight }))}>{children}</p>;
}
