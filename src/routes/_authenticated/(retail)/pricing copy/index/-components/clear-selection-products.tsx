import { Eraser } from "lucide-react";
import { Button } from "../../../../../../components/ui/button";

interface Props {
  onClick: () => void;
}

export function ClearSelectionProductsPricing({ onClick }: Props) {
  return (
    <Button
      icon={<Eraser size={14} />}
      onClick={onClick}
      className="text-xs py-2 px-3"
    >
      Limpiar selección
    </Button>
  );
}
