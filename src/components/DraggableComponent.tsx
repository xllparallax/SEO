import React from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

interface DraggableComponentProps {
  componentType: string;
  children: React.ReactNode;
}

export default function DraggableComponent({
  componentType,
  children,
}: DraggableComponentProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `draggable-${componentType}`,
      data: {
        type: "component",
        componentType,
      },
    });

  const style = {
    transform: CSS.Transform.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`cursor-grab active:cursor-grabbing transition-all ${
        isDragging ? "opacity-50 scale-95" : "hover:scale-105"
      }`}
      {...listeners}
      {...attributes}
    >
      {children}
    </div>
  );
}
