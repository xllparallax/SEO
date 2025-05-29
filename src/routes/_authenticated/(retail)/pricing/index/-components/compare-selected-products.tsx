import { Copy } from "lucide-react";
import { Button } from "../../../../../../components/ui/button";

interface Props {
  selectedProductIds: number[];
  handleStartComparison: () => void;
}

export function CompareSelectedProductsPricing({
  selectedProductIds,
  handleStartComparison,
}: Props) {
  return (
    <Button
      variant="outline"
      icon={<Copy size={14} />}
      onClick={handleStartComparison}
      className="text-xs px-3 py-2"
    >
      Comparar seleccionados ({selectedProductIds.length})
    </Button>
  );
}
