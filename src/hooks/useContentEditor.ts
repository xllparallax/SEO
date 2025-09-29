import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ContentService } from "../services/content";
import type { ResolvedContent } from "../types/content";

export const useContentEditor = (
  pageId: string,
  pageType: string,
  templateId: string
) => {
  const [content, setContent] = useState<ResolvedContent | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  // Query para cargar contenido
  const {
    data: loadedContent,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["page-content", pageId, pageType],
    queryFn: async () => {
      const content = await ContentService.getPageContent(pageId, pageType);

      console.log(content);

      return content;
    },
    // enabled: !!pageId && !!pageType,
  });

  // Mutation para guardar contenido
  const { mutate: saveContent, isPending: isSaving } = useMutation({
    mutationFn: (content: ResolvedContent) =>
      ContentService.savePageContent(content),
    onSuccess: () => {
      setIsDirty(false);
      console.log("Contenido guardado exitosamente");
    },
    onError: (error) => {
      console.error("Error guardando contenido:", error);
    },
  });

  // Mutation para resolver variables
  const { mutate: resolveVariables } = useMutation({
    mutationFn: () =>
      ContentService.resolveVariables(templateId, pageId, pageType),
    onSuccess: (resolvedData) => {
      if (content) {
        setContent({
          ...content,
          resolvedData: { ...content.resolvedData, ...resolvedData },
        });
        setIsDirty(true);
      }
    },
  });

  // Mutation para crear contenido desde plantilla
  const { mutate: createFromTemplate } = useMutation({
    mutationFn: () =>
      ContentService.createContentFromTemplate(pageId, pageType, templateId),
    onSuccess: (newContent) => {
      setContent(newContent);
      setIsDirty(false);
    },
  });

  const updateContent = (updates: Partial<ResolvedContent>) => {
    if (content) {
      setContent({ ...content, ...updates });
      setIsDirty(true);
    }
  };

  const updateResolvedData = (variable: string, value: any) => {
    if (content) {
      setContent({
        ...content,
        resolvedData: {
          ...content.resolvedData,
          [variable]: value,
        },
      });
      setIsDirty(true);
    }
  };

  const updateMetadata = (field: string, value: string) => {
    if (content) {
      setContent({
        ...content,
        metadata: {
          ...content.metadata,
          [field]: value,
        },
      });
      setIsDirty(true);
    }
  };

  const handleSave = () => {
    if (content) {
      saveContent(content);
    }
  };

  const handleResolveVariables = () => {
    resolveVariables();
  };

  const handleCreateFromTemplate = () => {
    createFromTemplate();
  };

  return {
    content: loadedContent,
    isLoading,
    error,
    isSaving,
    isDirty,
    updateContent,
    updateResolvedData,
    updateMetadata,
    handleSave,
    handleResolveVariables,
    handleCreateFromTemplate,
    refetch,
  };
};

// {
//   pageId,
//   pageType: pageType as
//     | "product"
//     | "category"
//     | "post"
//     | "business_category",
//   templateId: "template-123",
//   resolvedData: {
//     // Componente Hero Section - Principal
//     hero_section_main: {
//       id: "hero-main",
//       type: "hero_section",
//       sectionId: "hero-section",
//       order: 0,
//       props: {
//         title: "iPhone 15 Pro Max",
//         subtitle: "El smartphone más avanzado de Apple",
//         description:
//           "Descubre la nueva generación de iPhone con chip A17 Pro, cámara de 48MP y pantalla Super Retina XDR de 6.7 pulgadas.",
//         backgroundImage:
//           "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1200&h=600&fit=crop",
//         ctaText: "Comprar Ahora",
//         ctaLink: "/productos/iphone-15-pro-max",
//         ctaStyle: "primary",
//       },
//     },

//     // Componente Product Grid - Productos Relacionados
//     product_grid_related: {
//       id: "products-related",
//       type: "product_grid",
//       sectionId: "products-section",
//       order: 1,
//       props: {
//         title: "Productos Relacionados",
//         selectedProducts: ["prod-1", "prod-2", "prod-3", "prod-4"],
//         layout: "2x2",
//         showPrices: true,
//         showRatings: true,
//         maxProducts: 4,
//       },
//     },

//     // Componente Banner - Oferta Especial
//     banner_offer: {
//       id: "banner-offer",
//       type: "banner",
//       sectionId: "banner-section",
//       order: 0,
//       props: {
//         title: "¡Oferta Especial!",
//         description: "Hasta 30% de descuento en accesorios para iPhone",
//         image:
//           "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=800&h=400&fit=crop",
//         ctaText: "Ver Ofertas",
//         ctaLink: "/ofertas/accesorios-iphone",
//         position: "middle",
//         style: "full-width",
//       },
//     },

//     // Componente Text Content - Características
//     text_content_features: {
//       id: "text-features",
//       type: "text_content",
//       sectionId: "content-section",
//       order: 0,
//       props: {
//         title: "Características Principales",
//         content: `
//           <h3>Rendimiento Excepcional</h3>
//           <p>El chip A17 Pro de 3nm ofrece un rendimiento hasta 10% más rápido que la generación anterior.</p>

//           <h3>Cámara Profesional</h3>
//           <p>Sistema de cámara triple con sensor principal de 48MP, ultra gran angular y teleobjetivo.</p>

//           <h3>Durabilidad Premium</h3>
//           <p>Diseño en titanio grado 5, resistente al agua IP68 y pantalla Ceramic Shield.</p>
//         `,
//         format: "html",
//         alignment: "left",
//       },
//     },

//     // Componente Image Gallery - Galería de Fotos
//     image_gallery_photos: {
//       id: "gallery-photos",
//       type: "image_gallery",
//       sectionId: "gallery-section",
//       order: 0,
//       props: {
//         title: "Galería de Imágenes",
//         images: [
//           {
//             id: "img-1",
//             url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=400&fit=crop",
//             alt: "iPhone 15 Pro Max - Vista frontal",
//             order: 1,
//           },
//           {
//             id: "img-2",
//             url: "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=600&h=400&fit=crop",
//             alt: "iPhone 15 Pro Max - Vista trasera",
//             order: 2,
//           },
//           {
//             id: "img-3",
//             url: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&h=400&fit=crop",
//             alt: "iPhone 15 Pro Max - Detalle de cámara",
//             order: 3,
//           },
//         ],
//         layout: "grid",
//         columns: 3,
//       },
//     },

//     // Componente Category Grid - Categorías Relacionadas
//     category_grid_related: {
//       id: "categories-related",
//       type: "category_grid",
//       sectionId: "categories-section",
//       order: 0,
//       props: {
//         title: "Categorías Relacionadas",
//         selectedCategories: [
//           "cat-smartphones",
//           "cat-accesorios",
//           "cat-audio",
//         ],
//         layout: "3x3",
//         showDescription: true,
//         showProductCount: true,
//         maxCategories: 6,
//       },
//     },

//     // Variables tradicionales (fallback para compatibilidad)
//     hero_title: "iPhone 15 Pro Max",
//     hero_subtitle: "El smartphone más avanzado de Apple",
//     hero_description:
//       "Descubre la nueva generación de iPhone con chip A17 Pro",
//     hero_cta_text: "Comprar Ahora",
//     product_name: "iPhone 15 Pro Max",
//     product_price: "1199.00",
//     content_title: "Características Principales",
//     content_description:
//       "Descubre todas las características del iPhone 15 Pro Max",
//     content_body:
//       "El iPhone 15 Pro Max representa la cúspide de la innovación en smartphones...",
//     banner_title: "¡Oferta Especial!",
//     banner_description: "Hasta 30% de descuento en accesorios",
//     banner_image:
//       "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=800&h=400&fit=crop",
//     banner_cta_text: "Ver Ofertas",
//     banner_cta_link: "/ofertas",
//   },
//   metadata: {
//     title: "iPhone 15 Pro Max - El smartphone más avanzado",
//     slug: "iphone-15-pro-max",
//     description:
//       "Descubre el iPhone 15 Pro Max con chip A17 Pro, cámara de 48MP y diseño en titanio. La experiencia iPhone más avanzada.",
//   },
// }
