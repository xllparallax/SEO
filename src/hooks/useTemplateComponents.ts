import { useState } from "react";
import {
  type TemplateComponent,
  type TemplateSection,
  type TemplateStructure,
} from "../types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";
import { TemplatesService } from "../services/template";
import { ComponentsService } from "../services/components";

export interface TemplateStructureForEditor {
  id: string;
  name: string;
  description: string;
  template: TemplateStructure;
}

export const useTemplateComponents = () => {
  const [template, setTemplate] = useState<TemplateStructureForEditor | null>({
    id: uuidv4(),
    name: "Nueva Plantilla",
    description: "Plantilla optimizada para conversión",
    template: {
      sections: [],
    },
  });

  const {
    data: availableComponents,
    isLoading: isLoadingAvailableComponents,
    error,
  } = useQuery({
    queryKey: ["availableComponents"],
    queryFn: () => ComponentsService.getComponents(),
  });

  const { mutate: saveTemplate, isPending: isLoadingSaveTemplate } =
    useMutation({
      mutationFn: (template: TemplateStructureForEditor) =>
        TemplatesService.saveTemplate(template),
      onSuccess: (data) => {
        console.log("Plantilla guardada:", data.message);
      },
      onError: (error) => {
        console.error("Error guardando plantilla:", error);
      },
    });

  const { mutate: updateTemplateNameMutation } = useMutation({
    mutationFn: ({ templateId, name }: { templateId: string; name: string }) =>
      TemplatesService.updateTemplateName(templateId, name),
    onSuccess: () => {
      console.log("Nombre actualizado correctamente");
    },
    onError: (error) => {
      console.error("Error actualizando nombre:", error);
    },
  });

  const addComponent = (sectionId: string, componentType: string) => {
    if (!template) return;

    const componentConfig = availableComponents?.find(
      (c) => c.type === componentType
    );
    if (!componentConfig) return;

    const newComponent: TemplateComponent = {
      id: uuidv4(),
      name: componentConfig.name,
      description: componentConfig.description,
      type: componentConfig.type,
      icon: componentConfig.icon,
      category: componentConfig.category,
      component_type: componentConfig.component_type,
      props: { ...componentConfig.props },
      order: 0,
      sectionId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTemplate((prev) => {
      if (!prev) return prev;

      const updatedSections = prev.template.sections.map((section) => {
        if (section.id === sectionId) {
          const newOrder = section.components.length;
          return {
            ...section,
            components: [
              ...section.components,
              { ...newComponent, order: newOrder },
            ],
          };
        }
        return section;
      });

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: updatedSections,
        },
      };
    });
  };

  const removeComponent = (componentId: string) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      const updatedSections = prev.template.sections.map((section) => ({
        ...section,
        components: section.components.filter((c) => c.id !== componentId),
      }));

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: updatedSections,
        },
      };
    });
  };

  const updateComponent = (
    componentId: string,
    newProps: Record<string, any>
  ) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      const updatedSections = prev.template.sections.map((section) => ({
        ...section,
        components: section.components.map((c) =>
          c.id === componentId
            ? { ...c, props: { ...c.props, ...newProps } }
            : c
        ),
      }));

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: updatedSections,
        },
      };
    });
  };

  const addSection = (name: string, type: string) => {
    if (!template) return;

    const newSection: TemplateSection = {
      id: uuidv4(),
      name,
      type,
      components: [],
    };

    setTemplate((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: [...prev.template.sections, newSection],
        },
      };
    });
  };

  const removeSection = (sectionId: string) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: prev.template.sections.filter((s) => s.id !== sectionId),
        },
      };
    });
  };

  const reorderComponents = (sectionId: string, componentIds: string[]) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      const updatedSections = prev.template.sections.map((section) => {
        if (section.id === sectionId) {
          const reorderedComponents = componentIds
            .map((id, index) => {
              const component = section.components.find((c) => c.id === id);
              return component ? { ...component, order: index } : null;
            })
            .filter(Boolean) as TemplateComponent[];

          return {
            ...section,
            components: reorderedComponents,
          };
        }
        return section;
      });

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: updatedSections,
        },
      };
    });
  };

  const moveComponentBetweenSections = (
    componentId: string,
    fromSectionId: string,
    toSectionId: string,
    newIndex: number
  ) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      let componentToMove: TemplateComponent | null = null;

      // Encontrar el componente a mover
      const fromSection = prev.template.sections.find(
        (s) => s.id === fromSectionId
      );
      if (fromSection) {
        componentToMove =
          fromSection.components.find((c) => c.id === componentId) || null;
      }

      if (!componentToMove) return prev;

      const updatedSections = prev.template.sections.map((section) => {
        if (section.id === fromSectionId) {
          // Remover componente de la sección origen
          return {
            ...section,
            components: section.components.filter((c) => c.id !== componentId),
          };
        } else if (section.id === toSectionId) {
          // Agregar componente a la sección destino
          const newComponent = {
            ...componentToMove,
            sectionId: toSectionId,
            order: newIndex,
          };
          const updatedComponents = [...section.components];
          updatedComponents.splice(newIndex, 0, newComponent);

          return {
            ...section,
            components: updatedComponents,
          };
        }
        return section;
      });

      return {
        ...prev,
        template: {
          ...prev.template,
          sections: updatedSections,
        },
      };
    });
  };

  const updateTemplateName = (name: string) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        name,
      };
    });

    // También actualizar en el servidor si el template tiene ID
    if (template.id && template.id !== "new") {
      updateTemplateNameMutation({ templateId: template.id, name });
    }
  };

  return {
    template,
    isLoading: isLoadingAvailableComponents,
    error,
    addComponent,
    removeComponent,
    updateComponent,
    addSection,
    removeSection,
    saveTemplate,
    reorderComponents,
    moveComponentBetweenSections,
    availableComponents,
    isLoadingSaveTemplate,
    updateTemplateName,
  };
};
