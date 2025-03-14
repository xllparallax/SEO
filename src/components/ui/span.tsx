import { cva } from "class-variance-authority";
import { cn } from "../../lib";

const spanVariants = cva("font-primary font-span text-span text-span", {
  variants: {
    variant: {
      primary: "text-[var(--color-span)]",
      secondary: "text-gray-700",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

type SpanProps = {
  variant?: "primary" | "secondary" | "bold";
  children: React.ReactNode;
};

export function Span({ variant = "primary", children }: SpanProps) {
  return <span className={cn(spanVariants({ variant }))}>{children}</span>;
}
