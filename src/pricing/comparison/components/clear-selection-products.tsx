import { Button } from "../../../components/ui/button";

interface Props {
  onClick: () => void;
}

export function ClearSelectionProductsPricing({ onClick }: Props) {
  return <Button onClick={onClick}>Limpiar selección</Button>;
}
