import { cva } from "class-variance-authority";
import { cn } from "../../../lib";
import { PropsWithChildren, ComponentProps } from "react";

const spanVariants = cva("font-primary font-span text-span text-span", {
  variants: {
    variant: {
      primary: "text-span",
      secondary: "text-gray-700",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

type SpanProps = PropsWithChildren<ComponentProps<"span">> & {
  variant?: "primary" | "secondary" | "bold";
  children: React.ReactNode;
};

export function Span({
  variant = "primary",
  className,
  children,
  ...props
}: SpanProps) {
  return (
    <span {...props} className={cn(spanVariants({ className, variant }))}>
      {children}
    </span>
  );
}
