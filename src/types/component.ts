import { z } from "zod";

export const ComponentSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  type: z.string(),
  icon: z.string(),
  category: z.string(),
  componentType: z.enum(["section", "component"]),
  props: z.record(z.any(), z.any()),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const TemplateComponentSchema = ComponentSchema.extend({
  order: z.number().int().positive(),
  sectionId: z.string(),
});

export const SectionComponentSchema = TemplateComponentSchema.omit({
  icon: true,
});

export type ComponentPreviewProps = {
  component: TemplateComponent;
  isSelected?: boolean;
  onClick?: () => void;
};

export type ComponentEditorProps = {
  component: TemplateComponent;
  onUpdate: (props: Record<string, any>) => void;
};

export type DraggableComponentProps = {
  componentType: string;
  children: React.ReactNode;
};

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  price: z.number().positive(),
  image: z.string().optional(),
  category: z.string().optional(),
});

export type ProductSelectionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (products: Product[]) => void;
  selectedProducts: Product[] | undefined;
};

// Nuevos tipos para la estructura de secciones
export interface TemplateSection {
  id: string;
  name: string;
  type: string;
  components: TemplateComponent[];
}

export interface TemplateStructure {
  sections: TemplateSection[];
}

export type Component = z.infer<typeof ComponentSchema>;
export type TemplateComponent = z.infer<typeof TemplateComponentSchema>;
export type SectionComponent = z.infer<typeof SectionComponentSchema>;
export type Product = z.infer<typeof ProductSchema>;
