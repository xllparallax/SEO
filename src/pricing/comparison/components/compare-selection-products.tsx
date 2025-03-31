import { Copy } from "lucide-react";
import { Button } from "../../../components/ui/button";

interface Props {
  onClick: () => void;
}

export function CompareSelectionProductsPricing({ onClick }: Props) {
  return (
    <Button
      icon={<Copy size={14} />}
      onClick={onClick}
      className="text-xs py-2 px-3"
    >
      Comparar
    </Button>
  );
}
