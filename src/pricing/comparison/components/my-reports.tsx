import { Button } from "../../../components/ui/button";
import { FileClock } from "lucide-react";

interface Props {
  onClick: () => void;
}

export function MyReportsPricing({ onClick }: Props) {
  return (
    <Button
      icon={<FileClock size={14} />}
      onClick={onClick}
      className="text-xs px-3 py-2"
    >
      Mis informes
    </Button>
  );
}
