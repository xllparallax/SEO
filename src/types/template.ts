import { z } from "zod";
import { TemplateComponentSchema, type TemplateComponent } from "./component";

export const TemplateSectionSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.string(),
  description: z.string(),
  order: z.number().int().positive(),
  components: z.array(TemplateComponentSchema),
});

export const TemplateStructureSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  template: z.array(TemplateSectionSchema),
});

export const TemplateMetadataSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  version: z.string().optional(),
});

export const SectionTypeSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  allowedComponents: z.array(z.string()),
});

export const TemplateSectionDTOSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  type: z.string(),
  description: z.string(),
  components: z.array(
    z.object({
      id: z.string(),
      name: z.string().min(1),
      type: z.string(),
      description: z.string(),
      props: z.record(z.any(), z.any()),
    })
  ),
});

export const SaveTemplateDTOSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  template: z.array(TemplateSectionDTOSchema),
});

export interface TemplateStructureForEditor {
  id: string;
  name: string;
  description: string;
  template: TemplateSectionForEditor[];
}

export interface TemplateSectionForEditor {
  id: string;
  name: string;
  type: string;
  description: string;
  order: number;
  components: Omit<TemplateComponent, "icon">[];
}

export const TemplateListItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export const GetTemplatesResponseSchema = z.array(TemplateListItemSchema);

export type TemplateListItem = z.infer<typeof TemplateListItemSchema>;
export type GetTemplatesResponse = z.infer<typeof GetTemplatesResponseSchema>;

export type TemplateSection = z.infer<typeof TemplateSectionSchema>;
export type TemplateStructure = z.infer<typeof TemplateStructureSchema>;
export type TemplateMetadata = z.infer<typeof TemplateMetadataSchema>;
export type SectionType = z.infer<typeof SectionTypeSchema>;
export type TemplateSectionDTO = z.infer<typeof TemplateSectionDTOSchema>;
export type SaveTemplateDTO = z.infer<typeof SaveTemplateDTOSchema>;
