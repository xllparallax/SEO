import { ArrowLeft } from "lucide-react";
import { Button } from "../../../components/ui/button";

interface Props {
  onClick: () => void;
}

export function BackToListPricing({ onClick }: Props) {
  return (
    <Button
      variant="outline"
      icon={<ArrowLeft size={14} />}
      onClick={onClick}
      className="text-xs px-3 py-2"
    >
      Volver a la lista
    </Button>
  );
}
