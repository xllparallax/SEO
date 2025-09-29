import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { TemplatesService } from "../services/template";
import { ComponentsService } from "../services/components";
import type {
  TemplateStructureForEditor,
  TemplateSectionForEditor,
} from "../types";

export const useTemplateEditor = (templateId: string) => {
  const queryClient = useQueryClient();
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  // Cargar template desde la API
  const {
    data: template,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["template", templateId],
    queryFn: () => TemplatesService.getTemplate(templateId),
    enabled: !!templateId,
  });

  // Cargar componentes disponibles
  const { data: availableComponents } = useQuery({
    queryKey: ["availableComponents"],
    queryFn: () => ComponentsService.getComponents(),
  });

  // Mutación para guardar template
  const { mutate: saveTemplate, isPending: isSaving } = useMutation({
    mutationFn: (templateData: TemplateStructureForEditor) =>
      TemplatesService.saveTemplate(templateData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["template", templateId] });
    },
  });

  // Función para agregar componente
  const addComponent = (sectionId: string, componentType: string) => {
    if (!template || !availableComponents) return;

    const componentConfig = availableComponents.find(
      (c) => c.type === componentType
    );
    if (!componentConfig) return;

    const newComponent = {
      id: uuidv4(),
      type: componentType,
      description: componentConfig.description,
      name: componentConfig.name,
      props: { ...componentConfig.props },
    };

    const updatedTemplate = {
      ...template,
      template: template.template.map((section) => {
        if (section.id === sectionId) {
          const updatedComponents = [...section.components, newComponent];
          return {
            ...section,
            components: updatedComponents,
          };
        }
        return section;
      }),
    };

    // Actualizar el cache de React Query
    queryClient.setQueryData(["template", templateId], updatedTemplate);
  };

  // Función para eliminar componente
  const removeComponent = (componentId: string) => {
    if (!template) return;

    const updatedTemplate = {
      ...template,
      template: template.template.map((section) => ({
        ...section,
        components: section.components.filter(
          (comp) => comp.id !== componentId
        ),
      })),
    };

    queryClient.setQueryData(["template", templateId], updatedTemplate);
  };

  // Función para actualizar componente
  const updateComponent = (componentId: string, updates: any) => {
    if (!template) return;

    const updatedTemplate = {
      ...template,
      template: template.template.map((section) => ({
        ...section,
        components: section.components.map((comp) =>
          comp.id === componentId ? { ...comp, ...updates } : comp
        ),
      })),
    };

    queryClient.setQueryData(["template", templateId], updatedTemplate);
  };

  // Función para agregar sección
  const addSection = (sectionName: string, sectionType: string) => {
    if (!template) return;

    const newSection: TemplateSectionForEditor = {
      id: uuidv4(),
      name: sectionName,
      type: sectionType,
      description: `Nueva sección ${sectionName}`,
      components: [],
      order: template.template.length + 1,
    };

    const updatedTemplate = {
      ...template,
      template: [...template.template, newSection],
    };

    queryClient.setQueryData(["template", templateId], updatedTemplate);
  };

  // Función para reordenar componentes
  const reorderComponents = (sectionId: string, componentIds: string[]) => {
    if (!template) return;

    const updatedTemplate = {
      ...template,
      template: template.template.map((section) => {
        if (section.id === sectionId) {
          const reorderedComponents = componentIds
            .map((id, index) => {
              const component = section.components.find(
                (comp) => comp.id === id
              );
              if (component) {
                return { ...component, order: index + 1 };
              }
              return null;
            })
            .filter((component): component is any => component !== null);

          return {
            ...section,
            components: reorderedComponents,
          };
        }
        return section;
      }),
    };

    queryClient.setQueryData(["template", templateId], updatedTemplate);
  };

  // Función para mover componente entre secciones
  const moveComponentBetweenSections = (
    componentId: string,
    fromSectionId: string,
    toSectionId: string,
    newIndex: number
  ) => {
    if (!template) return;

    const componentToMove = template.template
      .find((section) => section.id === fromSectionId)
      ?.components.find((comp) => comp.id === componentId);

    if (!componentToMove) return;

    const updatedTemplate = {
      ...template,
      template: template.template.map((section) => {
        if (section.id === fromSectionId) {
          return {
            ...section,
            components: section.components.filter(
              (comp) => comp.id !== componentId
            ),
          };
        } else if (section.id === toSectionId) {
          const updatedComponent = {
            ...componentToMove,
            sectionId: toSectionId,
            order: newIndex + 1,
          };

          const newComponents = [...section.components, updatedComponent]
            .sort((a, b) => a.order - b.order)
            .map((comp, index) => ({ ...comp, order: index + 1 }));

          return {
            ...section,
            components: newComponents,
          };
        }
        return section;
      }),
    };

    queryClient.setQueryData(["template", templateId], updatedTemplate);
  };

  return {
    template,
    isLoading,
    error,
    availableComponents,
    selectedSection,
    setSelectedSection,
    addComponent,
    removeComponent,
    updateComponent,
    addSection,
    saveTemplate,
    reorderComponents,
    moveComponentBetweenSections,
    isSaving,
  };
};
