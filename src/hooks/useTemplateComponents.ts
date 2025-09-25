import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export interface TemplateComponent {
  id: string;
  type: string;
  name: string;
  props: Record<string, any>;
  order: number;
  sectionId: string;
}

export interface TemplateSection {
  id: string;
  name: string;
  type: string;
  description: string;
  components: TemplateComponent[];
  order: number;
}

export interface TemplateStructure {
  id: string;
  name: string;
  description: string;
  sections: TemplateSection[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Componentes disponibles basados en components.json
export const availableComponents = [
  {
    type: "hero",
    name: "Hero",
    description: "Sección principal de la página",
    icon: "🎯",
    defaultProps: {
      type: "section",
      description: "",
    },
  },
  {
    type: "content",
    name: "Contenido",
    description: "Sección de contenido principal",
    icon: "📄",
    defaultProps: {
      type: "section",
      description: "",
    },
  },
  {
    type: "text",
    name: "Texto",
    description: "Componente de texto (H1, H2, H3, H4, H5, H6, P)",
    icon: "📝",
    defaultProps: {
      type: "h1",
      content: "",
    },
  },
  {
    type: "image",
    name: "Imagen",
    description: "Componente de imagen con enlace opcional",
    icon: "🖼️",
    defaultProps: {
      type: "img",
      src: "",
      link: "",
      alt: "",
      dimensions: {
        width: 0,
        height: 0,
      },
    },
  },
  {
    type: "cta",
    name: "Call to Action",
    description: "Botón de llamada a la acción",
    icon: "🔗",
    defaultProps: {
      content: "",
      link: "",
    },
  },
  {
    type: "product",
    name: "Producto",
    description: "Componente para mostrar productos con filtros",
    icon: "🛍️",
    defaultProps: {
      filter: {
        category_id: "",
        product_id: "",
        best_sellers: false,
        price_range: {
          min: 0,
          max: 0,
        },
        brand: "",
        seller: "",
      },
    },
  },
  {
    type: "image_slider",
    name: "Slider de Imágenes",
    description: "Carrusel de imágenes",
    icon: "🎠",
    defaultProps: {
      max_items: 0,
      dimensions: {
        width: 0,
        height: 0,
      },
      content: [
        {
          image: "",
          link: "",
          alt: "",
        },
      ],
    },
  },
  {
    type: "list_articles",
    name: "Lista de Artículos",
    description: "Lista de artículos con filtros",
    icon: "📰",
    defaultProps: {
      max_items: 0,
      items: [
        {
          positions: [1],
          filter_by: "manual",
          article_ids: ["a987-xyz"],
        },
      ],
    },
  },
  {
    type: "categories",
    name: "Categorías",
    description: "Lista de categorías",
    icon: "📂",
    defaultProps: {},
  },
  {
    type: "list_products",
    name: "Lista de Productos",
    description: "Lista de productos con filtros",
    icon: "🛒",
    defaultProps: {
      max_items: 3, // Cambiado de 0 a 3
      items: [
        {
          positions: [1],
          filter_by: "manual",
          product_ids: ["a987-xyz"],
        },
      ],
    },
  },
  {
    type: "smart_recommender_products",
    name: "Recomendador Inteligente",
    description: "Sistema de recomendaciones de productos",
    icon: "🤖",
    defaultProps: {
      title: "You might also like...",
      modes: [
        {
          type: "most_popular_alternatives",
          label: "Most popular alternatives",
        },
        {
          type: "frequently_bought_together",
          label: "Frequently bought together",
        },
        {
          type: "personalized_recommendations",
          label: "Personalized recommendations",
        },
      ],
    },
  },
  {
    type: "category_smart_display",
    name: "Display Inteligente de Categorías",
    description: "Visualización inteligente de categorías",
    icon: "🧠",
    defaultProps: {
      modes: [
        {
          type: "best_sellers",
          label: "Best sellers",
        },
        {
          type: "new_arrivals",
          label: "New arrivals",
        },
        {
          type: "top_performing_subcategories",
          label: "Top performing subcategories",
        },
        {
          type: "personalized_sort",
          label: "Personalized sort",
        },
      ],
    },
  },
  {
    type: "banner",
    name: "Banner",
    description: "Banner promocional",
    icon: "🎯",
    defaultProps: {
      max_items: 0,
      dimensions: {
        width: 0,
        height: 0,
      },
      items: [
        {
          position: 1,
          src: "",
          link: "",
          alt: "",
        },
      ],
    },
  },
  {
    type: "posts_social_media",
    name: "Posts de Redes Sociales",
    description: "Integración con redes sociales",
    icon: "📱",
    defaultProps: {
      max_items: 0,
      source: "instagram",
    },
  },
];

export const useTemplateComponents = (templateId?: string) => {
  const [template, setTemplate] = useState<TemplateStructure | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadTemplate = async () => {
      try {
        setLoading(true);
        // Simular carga de datos
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const mockTemplate: TemplateStructure = {
          id: templateId || "mock-template-id",
          name: "Plantilla E-commerce",
          description: "Plantilla optimizada para conversión",
          sections: [
            {
              id: "hero-section",
              name: "Sección Hero",
              type: "hero",
              description: "Sección principal de la página",
              order: 1,
              components: [
                {
                  id: "text-1",
                  type: "text",
                  name: "Título Principal",
                  props: {
                    type: "h1",
                    content: "Bienvenido a nuestra tienda",
                  },
                  order: 1,
                  sectionId: "hero-section",
                },
                {
                  id: "image-1",
                  type: "image",
                  name: "Imagen Hero",
                  props: {
                    type: "img",
                    src: "",
                    alt: "Imagen principal",
                    link: "",
                    dimensions: { width: 800, height: 400 },
                  },
                  order: 2,
                  sectionId: "hero-section",
                },
              ],
            },
            {
              id: "content-section",
              name: "Sección Contenido",
              type: "content",
              description: "Contenido principal de la página",
              order: 2,
              components: [
                {
                  id: "list-products-1",
                  type: "list_products",
                  name: "Lista de Productos",
                  props: {
                    max_items: 6, // Mostrar 6 productos en el ejemplo
                    items: [
                      {
                        positions: [1],
                        filter_by: "most_recent",
                        product_ids: [],
                      },
                    ],
                  },
                  order: 1,
                  sectionId: "content-section",
                },
              ],
            },
          ],
          isActive: true,
          createdAt: "2024-01-15",
          updatedAt: "2024-01-20",
        };

        setTemplate(mockTemplate);
      } catch (err) {
        setError("Error al cargar la plantilla");
      } finally {
        setLoading(false);
      }
    };

    loadTemplate();
  }, [templateId]);

  const addComponent = (sectionId: string, componentType: string) => {
    if (!template) return;

    const componentConfig = availableComponents.find(
      (c) => c.type === componentType
    );
    if (!componentConfig) return;

    const newComponent: TemplateComponent = {
      id: uuidv4(),
      type: componentType,
      name: componentConfig.name,
      props: { ...componentConfig.defaultProps },
      order: 0,
      sectionId,
    };

    setTemplate((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        sections: prev.sections.map((section) => {
          if (section.id === sectionId) {
            const updatedComponents = [...section.components, newComponent];
            // Reordenar componentes
            updatedComponents.forEach((comp, index) => {
              comp.order = index + 1;
            });
            return {
              ...section,
              components: updatedComponents,
            };
          }
          return section;
        }),
      };
    });
  };

  const removeComponent = (componentId: string) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        sections: prev.sections.map((section) => ({
          ...section,
          components: section.components
            .filter((comp) => comp.id !== componentId)
            .map((comp, index) => ({ ...comp, order: index + 1 })),
        })),
      };
    });
  };

  const updateComponent = (
    componentId: string,
    updates: Partial<TemplateComponent>
  ) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        sections: prev.sections.map((section) => ({
          ...section,
          components: section.components.map((comp) =>
            comp.id === componentId ? { ...comp, ...updates } : comp
          ),
        })),
      };
    });
  };

  const addSection = (sectionName: string, sectionType: string) => {
    if (!template) return;

    const newSection: TemplateSection = {
      id: uuidv4(),
      name: sectionName,
      type: sectionType,
      description: `Nueva sección ${sectionName}`,
      components: [],
      order: template.sections.length + 1,
    };

    setTemplate((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sections: [...prev.sections, newSection],
      };
    });
  };

  const removeSection = (sectionId: string) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        sections: prev.sections.filter((section) => section.id !== sectionId),
      };
    });
  };

  const saveTemplate = async () => {
    if (!template) return;

    try {
      // Aquí se haría la llamada a la API para guardar
      console.log("Guardando plantilla:", template);
      // Simular guardado
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (err) {
      setError("Error al guardar la plantilla");
    }
  };

  const reorderComponents = (sectionId: string, componentIds: string[]) => {
    if (!template) return;

    setTemplate((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        sections: prev.sections.map((section) => {
          if (section.id === sectionId) {
            // Reordenar los componentes según el nuevo orden
            const reorderedComponents = componentIds
              .map((id, index) => {
                const component = section.components.find(
                  (comp) => comp.id === id
                );
                if (component) {
                  return { ...component, order: index + 1 };
                }
                return component;
              })
              .filter(Boolean);

            return {
              ...section,
              components: reorderedComponents,
            };
          }
          return section;
        }),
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

      // Encontrar el componente a mover
      const componentToMove = prev.sections
        .find((section) => section.id === fromSectionId)
        ?.components.find((comp) => comp.id === componentId);

      if (!componentToMove) return prev;

      return {
        ...prev,
        sections: prev.sections.map((section) => {
          if (section.id === fromSectionId) {
            // Remover el componente de la sección origen
            return {
              ...section,
              components: section.components
                .filter((comp) => comp.id !== componentId)
                .map((comp, index) => ({ ...comp, order: index + 1 })),
            };
          } else if (section.id === toSectionId) {
            // Agregar el componente a la sección destino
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
    });
  };

  // Nueva función para obtener componentes de una plantilla específica
  const getTemplateComponents = (templateId: string) => {
    // Aquí deberías cargar los componentes de la plantilla desde la base de datos
    // Por ahora, vamos a simular con datos mock
    const mockComponents = [
      {
        id: "comp-1",
        type: "text",
        name: "Título Principal",
        props: {
          content: "Bienvenido a nuestra tienda",
          type: "h1",
          alignment: "center",
        },
        order: 1,
        sectionId: "section-1",
      },
      {
        id: "comp-2",
        type: "image",
        name: "Imagen Hero",
        props: {
          src: "https://via.placeholder.com/800x400",
          alt: "Imagen principal",
          link: "",
          dimensions: { width: 800, height: 400 },
        },
        order: 2,
        sectionId: "section-1",
      },
      {
        id: "comp-3",
        type: "list_products",
        name: "Lista de Productos",
        props: {
          max_items: 6,
          items: [
            { position: 1, filter_by: "best_sellers", product_id: "" },
            { position: 2, filter_by: "new_arrivals", product_id: "" },
            { position: 3, filter_by: "manual", product_id: "prod-1" },
            { position: 4, filter_by: "manual", product_id: "prod-2" },
            { position: 5, filter_by: "manual", product_id: "prod-3" },
            { position: 6, filter_by: "manual", product_id: "prod-4" },
          ],
        },
        order: 3,
        sectionId: "section-1",
      },
    ];

    return mockComponents;
  };

  return {
    template,
    loading,
    error,
    availableComponents,
    addComponent,
    removeComponent,
    updateComponent,
    addSection,
    removeSection,
    saveTemplate,
    reorderComponents,
    moveComponentBetweenSections,
    getTemplateComponents, // Agregar esta función
  };
};
