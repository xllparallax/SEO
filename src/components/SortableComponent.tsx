import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Edit3, Trash2 } from "lucide-react";
import ComponentPreview from "./ComponentPreview";
import type { TemplateComponent } from "../hooks/useTemplateComponents";

interface SortableComponentProps {
  component: TemplateComponent;
  isSelected?: boolean;
  onEdit: (component: TemplateComponent) => void;
  onRemove: (componentId: string) => void;
  onClick: (componentId: string) => void;
}

export default function SortableComponent({
  component,
  isSelected = false,
  onEdit,
  onRemove,
  onClick,
}: SortableComponentProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group ${isDragging ? "opacity-50" : ""}`}
    >
      <ComponentPreview
        component={component}
        isSelected={isSelected}
        onClick={() => onClick(component.id)}
      />

      {/* Controles del componente */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 bg-white rounded shadow-lg p-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(component);
          }}
          className="p-1 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded"
          title="Editar componente"
        >
          <Edit3 className="h-3 w-3" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove(component.id);
          }}
          className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded"
          title="Eliminar componente"
        >
          <Trash2 className="h-3 w-3" />
        </button>
        <div className="w-px h-4 bg-gray-300"></div>
        <div
          className="p-1 text-gray-400 cursor-move hover:bg-gray-100 rounded"
          title="Arrastrar para reordenar"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-3 w-3" />
        </div>
      </div>

      {/* Información del componente seleccionado */}
      {isSelected && (
        <div className="mt-2 p-3 bg-blue-50 rounded border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <h5 className="font-medium text-blue-900">{component.name}</h5>
            <span className="text-xs text-blue-700 bg-blue-100 px-2 py-1 rounded">
              {component.type}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-blue-800">
            {Object.entries(component.props)
              .slice(0, 4)
              .map(([key, value]) => (
                <div key={key}>
                  <span className="font-medium">{key}:</span>{" "}
                  <span className="text-blue-600">{String(value)}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
