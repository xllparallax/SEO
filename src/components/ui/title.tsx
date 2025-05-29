import { cva } from "class-variance-authority";
import { cn } from "../../../lib";

const headingVariants = cva("font-primary font-bold text-gray-500", {
  variants: {
    level: {
      h1: "text-h1 leading-h1",
      h2: "text-lg leading-h2",
      h3: "text-h3 leading-h3",
      h4: "text-h4 leading-h4",
      h5: "text-h5 leading-h5",
      h6: "text-h6 leading-h6",
    },
  },
  defaultVariants: {
    level: "h2",
  },
});

type Props = {
  level?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  children: React.ReactNode;
};

export function Title({ level = "h2", children }: Props) {
  const Tag = level as keyof JSX.IntrinsicElements;
  return <Tag className={cn(headingVariants({ level }))}>{children}</Tag>;
}
