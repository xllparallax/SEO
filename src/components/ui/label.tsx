import { ComponentProps, PropsWithChildren } from "react";

type LabelProps = PropsWithChildren<ComponentProps<"label">>;

export function Label({ children, ...props }: LabelProps) {
  return (
    <label {...props} className="block text-sm md:text-xs text-gray-800 mb-1">
      {children}
    </label>
  );
}
