import { DragOverlay } from "@dnd-kit/core";
import { availableComponents } from "../hooks/useTemplateComponents";
import ComponentPreview from "./ComponentPreview";
import type { TemplateComponent } from "../hooks/useTemplateComponents";

interface CustomDragOverlayProps {
  activeId: string | null;
  activeComponent?: TemplateComponent;
}

export default function CustomDragOverlay({
  activeId,
  activeComponent,
}: CustomDragOverlayProps) {
  if (!activeId) return null;

  // Si es un componente desde la barra lateral
  if (activeId.startsWith("draggable-")) {
    const componentType = activeId.replace("draggable-", "");
    const componentConfig = availableComponents.find(
      (c) => c.type === componentType
    );

    if (!componentConfig) return null;

    const mockComponent: TemplateComponent = {
      id: "drag-preview",
      type: componentType,
      name: componentConfig.name,
      props: componentConfig.defaultProps,
      order: 0,
      sectionId: "",
    };

    return (
      <DragOverlay>
        <div className="opacity-90 shadow-lg border border-gray-300 rounded-lg">
          <ComponentPreview
            component={mockComponent}
            isSelected={false}
            onClick={() => {}}
          />
        </div>
      </DragOverlay>
    );
  }

  // Si es un componente existente
  if (activeComponent) {
    return (
      <DragOverlay>
        <div className="opacity-90 shadow-lg border border-gray-300 rounded-lg">
          <ComponentPreview
            component={activeComponent}
            isSelected={false}
            onClick={() => {}}
          />
        </div>
      </DragOverlay>
    );
  }

  return null;
}
