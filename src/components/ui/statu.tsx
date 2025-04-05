import { CheckCircle, Clock, Globe } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "../../../lib";

const statusVariants = cva(
  "px-3 py-1 inline-flex gap-2 text-xs leading-5 items-center font-semibold rounded-full",
  {
    variants: {
      status: {
        published: "bg-success-light text-success-dark",
        pending: "bg-warning-light text-warning-dark",
        indexed: "bg-info text-white",
      },
    },
    defaultVariants: {
      status: "indexed",
    },
  }
);

const statusIcons = {
  published: <CheckCircle className="w-3.5 h-3.5" />,
  pending: <Clock className="w-3.5 h-3.5" />,
  indexed: <Globe className="w-3.5 h-3.5" />,
};

const statusLabels = {
  published: "Publicada",
  pending: "Pendiente",
  indexed: "Indexada",
};

type Props = {
  value: "published" | "pending" | "indexed";
};

export function Statu({ value }: Props) {
  return (
    <span className={cn(statusVariants({ status: value }))}>
      {statusIcons[value]}
      {statusLabels[value]}
    </span>
  );
}
