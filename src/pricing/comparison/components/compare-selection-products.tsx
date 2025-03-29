import { Copy } from "lucide-react";
import { Button } from "../../../components/ui/button";

interface Props {
  onClick: () => void;
}

export function CompareSelectionProductsPricing({ onClick }: Props) {
  return (
    <Button icon={<Copy size={14} />} onClick={onClick}>
      Comparar
    </Button>
  );
}
