import { DragOverlay } from "@dnd-kit/core";
import ComponentPreview from "./ComponentPreview";
import type { TemplateComponent } from "../types";
import { v4 as uuidv4 } from "uuid";

interface CustomDragOverlayProps {
  activeId: string | null;
  activeComponent?: TemplateComponent;
  availableComponents: TemplateComponent[];
}

export default function CustomDragOverlay({
  activeId,
  activeComponent,
  availableComponents,
}: CustomDragOverlayProps) {
  if (!activeId) return null;

  if (activeId.startsWith("draggable-")) {
    const componentType = activeId.replace("draggable-", "");
    const componentConfig = availableComponents?.find(
      (c) => c.type === componentType
    );

    if (!componentConfig) return null;

    const mockComponent: Omit<TemplateComponent, "icon"> = {
      id: "drag-preview",
      type: componentType,
      description: componentConfig.description,
      name: componentConfig.name,
      props: componentConfig.props,
      order: 0,
      sectionId: uuidv4(),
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
