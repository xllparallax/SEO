import { Loader } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { ComponentProps, PropsWithChildren } from "react";
import { cn } from "../lib";

const variants = cva(
  "px-4 py-2 font-semibold rounded-full transition-colors duration-300 text-white text-xs group relative",
  {
    variants: {
      variant: {
        default: "bg-accentPrimary dark:bg-accentPrimaryDark",
        outline: " text-[#3e235e] border-2 border-[#3e235e]",
        loading: "bg-accentPrimaryHover dark:bg-accentPrimaryHoverDark",
      },
      size: {
        default: "w-auto h-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

type Props = PropsWithChildren<ComponentProps<"button">> &
  VariantProps<typeof variants> & { isLoading?: boolean };

export function Button({
  className,
  size,
  variant,
  isLoading,
  children,
  ...props
}: Props) {
  const isDisabled = isLoading || props.disabled;

  return (
    <button
      className={cn(
        variants({
          size,
          variant: isLoading ? "loading" : variant,
          className,
        }),
        isDisabled && "opacity-50"
      )}
      disabled={isDisabled}
      {...props}
    >
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Loader className="animate-spin w-4 h-4" />
        </span>
      )}
      <span className={`${isLoading ? "invisible" : ""}`}>{children}</span>
    </button>
  );
}
