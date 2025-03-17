import { Save } from "lucide-react";
import { Button } from "./button";
import { ComponentProps } from "react";

type Props = ComponentProps<"button">;

export function SaveButton({ ...props }: Props) {
  return (
    <Button {...props} icon={<Save size={16} />}>
      Guardar
    </Button>
  );
}
