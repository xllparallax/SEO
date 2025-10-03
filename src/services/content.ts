// import { client } from "../client";
import type { ResolvedContent, Keyword, Cluster } from "../types/content";

export class ContentService {
  // Mock data para keywords
  private static mockKeywords: Keyword[] = [
    {
      id: "keyword-recetas-001",
      keywordText: "recetas saludables",
      searchVolume: 45000,
      competition: "medium",
      difficultyScore: 65.5,
      ctr: 3.2,
      cpc: 1.45,
      searchIntent: "informational",
      seasonality: "stable",
      isTrending: true,
      trendingScore: 85,
      organizationId: "org-recetas-001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
    },
    {
      id: "keyword-recetas-002",
      keywordText: "desayunos rápidos",
      searchVolume: 32000,
      competition: "low",
      difficultyScore: 45.2,
      ctr: 4.1,
      cpc: 1.2,
      searchIntent: "informational",
      seasonality: "stable",
      isTrending: false,
      trendingScore: 60,
      organizationId: "org-recetas-001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
    },
    {
      id: "keyword-recetas-003",
      keywordText: "platos fuertes",
      searchVolume: 28000,
      competition: "medium",
      difficultyScore: 58.7,
      ctr: 2.8,
      cpc: 1.35,
      searchIntent: "informational",
      seasonality: "stable",
      isTrending: false,
      trendingScore: 45,
      organizationId: "org-recetas-001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
    },
    {
      id: "keyword-recetas-004",
      keywordText: "bebidas naturales",
      searchVolume: 15000,
      competition: "low",
      difficultyScore: 35.4,
      ctr: 5.2,
      cpc: 0.95,
      searchIntent: "informational",
      seasonality: "stable",
      isTrending: true,
      trendingScore: 75,
      organizationId: "org-recetas-001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
    },
  ];

  // Mock data para clusters
  private static mockClusters: Cluster[] = [
    {
      id: "cluster-recetas-001",
      name: "Cluster Recetas Saludables",
      description: "Contenido enfocado en recetas saludables y nutrición",
      pillarContentId: "recetas-home",
      primaryKeywordId: "keyword-recetas-001",
      organizationId: "org-recetas-001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
    },
    {
      id: "cluster-cocina-001",
      name: "Cluster Técnicas de Cocina",
      description:
        "Contenido sobre técnicas, utensilios y electrodomésticos de cocina",
      pillarContentId: "cocina-home",
      primaryKeywordId: "keyword-cocina-001",
      organizationId: "org-recetas-001",
      createdAt: "2024-01-15T10:00:00Z",
      updatedAt: "2024-01-15T10:00:00Z",
    },
  ];

  // Obtener contenido de una página específica - actualizado para usar schema de DB
  static async getPageContent(
    pageId: string,
    pageType: string
  ): Promise<ResolvedContent> {
    // TODO: Implementar cuando el backend esté listo
    // const response = await client.get(`/content/${pageType}/${pageId}`);

    // Datos mock específicos según el tipo de página basado en el schema
    let mockContent: ResolvedContent;

    // Mapear los tipos antiguos a los nuevos del schema
    if (pageType === "category" || pageId.includes("home")) {
      if (
        pageId === "recetas-home" ||
        pageId === "moda-home" ||
        pageId === "tecnologia-home"
      ) {
        mockContent = this.getHomePostContent(pageId);
      } else if (
        pageId === "recetas-saludables" ||
        pageId === "recetas-desayunos" ||
        pageId === "recetas-platos-fuertes" ||
        pageId === "recetas-bebidas"
      ) {
        mockContent = this.getPostCategoryContent(pageId);
      } else {
        mockContent = this.getHomePostContent(pageId);
      }
    } else if (pageType === "post" || pageId.startsWith("post-")) {
      mockContent = this.getPostContent(pageId);
    } else if (
      pageType === "business_category" ||
      pageId.includes("categoria-")
    ) {
      mockContent = this.getBusinessCategoryContent(pageId);
    } else {
      // Página de producto por defecto
      mockContent = this.getProductContent(pageId);
    }

    console.log({ mockContent });

    return mockContent;
  }

  // Método helper para obtener keyword por ID
  private static getKeywordById(keywordId: string): Keyword | undefined {
    return this.mockKeywords.find((k) => k.id === keywordId);
  }

  // Método helper para obtener cluster por ID
  private static getClusterById(clusterId: string): Cluster | undefined {
    return this.mockClusters.find((c) => c.id === clusterId);
  }

  // Contenido para HomePost (basado en schema)
  private static getHomePostContent(pageId: string): ResolvedContent {
    const keywordId = "keyword-recetas-001";
    const keyword = this.getKeywordById(keywordId);

    return {
      pageId,
      pageType: "home_post",
      templateId: "template-home-recetas",
      keywordId,
      organizationId: "org-recetas-001",
      metadata: {
        id: pageId,
        name:
          pageId === "recetas-home"
            ? "Mundo de Recetas"
            : pageId === "moda-home"
            ? "Mundo de Moda"
            : "Mundo de Tecnología",
        title:
          pageId === "recetas-home"
            ? "Recetas Saludables y Deliciosas"
            : pageId === "moda-home"
            ? "Moda y Estilo"
            : "Tecnología y Innovación",
        slug: pageId,
        description:
          pageId === "recetas-home"
            ? "Descubre las mejores recetas saludables"
            : pageId === "moda-home"
            ? "Las últimas tendencias en moda"
            : "Lo último en tecnología e innovación",
        metaDescription:
          pageId === "recetas-home"
            ? "Recetas saludables, nutritivas y deliciosas para toda la familia"
            : pageId === "moda-home"
            ? "Tendencias de moda, estilo y belleza"
            : "Noticias y avances en tecnología",
        pageTopology: "home_post",
        status: "generated",
        views: 1250,
        clicks: 89,
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-20T15:30:00Z",
      },
      resolvedData: this.getRecetasHomeContent().resolvedData, // Reutilizar el contenido existente
    };
  }

  // Contenido para PostCategory (basado en schema)
  private static getPostCategoryContent(pageId: string): ResolvedContent {
    const keywordMap: Record<string, string> = {
      "recetas-saludables": "keyword-recetas-001",
      "recetas-desayunos": "keyword-recetas-002",
      "recetas-platos-fuertes": "keyword-recetas-003",
      "recetas-bebidas": "keyword-recetas-004",
    };

    const categoryData: Record<
      string,
      { name: string; title: string; description: string }
    > = {
      "recetas-saludables": {
        name: "Recetas Saludables",
        title: "Recetas Nutritivas y Saludables",
        description:
          "Descubre recetas deliciosas y nutritivas para mantener un estilo de vida saludable",
      },
      "recetas-desayunos": {
        name: "Desayunos",
        title: "Desayunos Rápidos y Nutritivos",
        description:
          "Ideas de desayunos fáciles de preparar para empezar el día con energía",
      },
      "recetas-platos-fuertes": {
        name: "Platos Fuertes",
        title: "Platos Principales Deliciosos",
        description:
          "Recetas de platos principales para almuerzos y cenas especiales",
      },
      "recetas-bebidas": {
        name: "Bebidas",
        title: "Bebidas Naturales y Refrescantes",
        description:
          "Recetas de bebidas naturales, jugos y smoothies saludables",
      },
    };

    const keywordId = keywordMap[pageId] || "keyword-recetas-001";
    const data = categoryData[pageId] || categoryData["recetas-saludables"];

    return {
      pageId,
      pageType: "post_category",
      templateId: "template-category-recetas",
      keywordId,
      organizationId: "org-recetas-001",
      metadata: {
        id: pageId,
        name: data.name,
        title: data.title,
        slug: pageId,
        description: data.description,
        metaDescription: `${data.title} - ${data.description}`,
        pageTopology: "post_category",
        parentId: "recetas-home", // Todas las categorías pertenecen al home de recetas
        status: "generated",
        views: 850,
        clicks: 45,
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-20T15:30:00Z",
      },
      resolvedData: this.getCategoryPageContent(pageId).resolvedData, // Reutilizar contenido existente
    };
  }

  // Contenido para Post (basado en schema)
  private static getPostContent(pageId: string): ResolvedContent {
    const postData: Record<
      string,
      { name: string; title: string; description: string; keywordId: string }
    > = {
      "post-pasta-carbonara": {
        name: "Pasta Carbonara Clásica",
        title: "Receta de Pasta Carbonara Italiana Auténtica",
        description:
          "Aprende a hacer la pasta carbonara tradicional italiana con esta receta paso a paso",
        keywordId: "keyword-recetas-003",
      },
      "post-smoothie-verde": {
        name: "Smoothie Verde Energético",
        title: "Smoothie Verde Superalimento para el Desayuno",
        description:
          "Receta de smoothie verde lleno de vitaminas y minerales para empezar el día",
        keywordId: "keyword-recetas-001",
      },
      "post-pancakes-americanos": {
        name: "Pancakes Americanos Perfectos",
        title: "Pancakes Americanos Esponjosos y Deliciosos",
        description:
          "Cómo hacer pancakes americanos perfectos, esponjosos y dorados",
        keywordId: "keyword-recetas-002",
      },
    };

    const data = postData[pageId] || postData["post-pasta-carbonara"];

    return {
      pageId,
      pageType: "post",
      templateId: "template-post-recetas",
      keywordId: data.keywordId,
      organizationId: "org-recetas-001",
      metadata: {
        id: pageId,
        name: data.name,
        title: data.title,
        slug: pageId,
        description: data.description,
        metaDescription: `${data.title} - ${data.description}`,
        pageTopology: "post",
        categoryId: "recetas-saludables", // Asignar a una categoría
        status: "generated",
        views: 650,
        clicks: 32,
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-20T15:30:00Z",
      },
      resolvedData: this.getPostPageContent(pageId).resolvedData, // Reutilizar contenido existente
    };
  }

  // Contenido para BusinessCategory (basado en schema)
  private static getBusinessCategoryContent(pageId: string): ResolvedContent {
    const categoryData: Record<
      string,
      {
        name: string;
        title: string;
        description: string;
        level: number;
        parentId?: string;
      }
    > = {
      // Cocina
      "categoria-electrodomesticos": {
        name: "Electrodomésticos",
        title: "Electrodomésticos de Cocina",
        description: "Los mejores electrodomésticos para tu cocina",
        level: 1,
        parentId: "cocina-home",
      },
      "categoria-utensilios-cocina": {
        name: "Utensilios de Cocina",
        title: "Utensilios y Herramientas de Cocina",
        description: "Utensilios profesionales para cocinar como un chef",
        level: 1,
        parentId: "cocina-home",
      },
      "categoria-ingredientes-premium": {
        name: "Ingredientes Premium",
        title: "Ingredientes Gourmet y Premium",
        description: "Ingredientes de la más alta calidad para tus recetas",
        level: 1,
        parentId: "cocina-home",
      },
      // Deportes
      "categoria-fitness": {
        name: "Fitness",
        title: "Equipamiento de Fitness",
        description: "Todo lo necesario para tu rutina de ejercicios",
        level: 1,
        parentId: "deportes-home",
      },
      "categoria-running": {
        name: "Running",
        title: "Equipamiento para Running",
        description: "Ropa y accesorios para corredores",
        level: 1,
        parentId: "deportes-home",
      },
      // Tecnología
      "categoria-smartphones": {
        name: "Smartphones",
        title: "Teléfonos Inteligentes",
        description: "Los últimos smartphones del mercado",
        level: 1,
        parentId: "tecnologia-home",
      },
      "categoria-laptops": {
        name: "Laptops",
        title: "Computadoras Portátiles",
        description: "Laptops para trabajo y entretenimiento",
        level: 1,
        parentId: "tecnologia-home",
      },
    };

    const data =
      categoryData[pageId] || categoryData["categoria-electrodomesticos"];

    return {
      pageId,
      pageType: "business_category",
      templateId: "template-business-category",
      keywordId: "keyword-cocina-001",
      organizationId: "org-recetas-001",
      metadata: {
        id: pageId,
        name: data.name,
        title: data.title,
        slug: pageId,
        description: data.description,
        metaDescription: `${data.title} - ${data.description}`,
        pageTopology: "business_category",
        path: `/${data.parentId}/${pageId}`,
        level: data.level,
        parentId: data.parentId,
        status: "generated",
        views: 450,
        clicks: 28,
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-20T15:30:00Z",
      },
      resolvedData: this.getBusinessCategoryPageContent(pageId).resolvedData, // Reutilizar contenido existente
    };
  }

  // Contenido para Product (basado en schema)
  private static getProductContent(pageId: string): ResolvedContent {
    const productData: Record<
      string,
      {
        name: string;
        description: string;
        keywordId: string;
        categoryId: string;
      }
    > = {
      // Electrodomésticos
      "producto-licuadora-vitamix": {
        name: "Licuadora Vitamix Professional",
        description:
          "Licuadora de alta potencia para smoothies y preparaciones profesionales",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-electrodomesticos",
      },
      "producto-horno-conveccion": {
        name: "Horno de Convección Digital",
        description:
          "Horno de convección con tecnología digital para cocción uniforme",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-electrodomesticos",
      },
      "producto-batidora-kitchenaid": {
        name: "Batidora KitchenAid Artisan",
        description: "Batidora de pie profesional con múltiples accesorios",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-electrodomesticos",
      },
      // Utensilios de Cocina
      "producto-sarten-antiadherente": {
        name: "Sartén Antiadherente Premium",
        description:
          "Sartén antiadherente de alta calidad para cocinar sin aceite",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-utensilios-cocina",
      },
      "producto-cuchillo-chef": {
        name: "Set de Cuchillos Profesionales",
        description: "Set completo de cuchillos de acero inoxidable para chef",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-utensilios-cocina",
      },
      "producto-tabla-cortar": {
        name: "Tabla de Cortar de Bambú",
        description: "Tabla de cortar ecológica de bambú con diseño ergonómico",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-utensilios-cocina",
      },
      // Ingredientes Premium
      "producto-aceite-oliva": {
        name: "Aceite de Oliva Extra Virgen",
        description: "Aceite de oliva premium de primera prensada en frío",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-ingredientes-premium",
      },
      "producto-especias-gourmet": {
        name: "Set de Especias Gourmet",
        description: "Colección de especias premium para cocina gourmet",
        keywordId: "keyword-cocina-001",
        categoryId: "categoria-ingredientes-premium",
      },
      // Fitness
      "producto-mancuernas": {
        name: "Mancuernas Ajustables",
        description:
          "Mancuernas ajustables de 5-25kg con sistema de cambio rápido",
        keywordId: "keyword-deportes-001",
        categoryId: "categoria-fitness",
      },
      "producto-banco-pesas": {
        name: "Banco de Pesas Multifuncional",
        description: "Banco de pesas ajustable para ejercicios completos",
        keywordId: "keyword-deportes-001",
        categoryId: "categoria-fitness",
      },
      // Running
      "producto-tenis-running": {
        name: "Tenis Running Nike Air Max",
        description:
          "Tenis para running con tecnología Air Max y amortiguación premium",
        keywordId: "keyword-deportes-001",
        categoryId: "categoria-running",
      },
      "producto-reloj-gps": {
        name: "Reloj GPS Deportivo",
        description:
          "Reloj GPS con monitoreo cardíaco y análisis de rendimiento",
        keywordId: "keyword-deportes-001",
        categoryId: "categoria-running",
      },
      // Smartphones
      "producto-iphone-15": {
        name: "iPhone 15 Pro Max",
        description: "Smartphone Apple con chip A17 Pro y cámara profesional",
        keywordId: "keyword-tecnologia-001",
        categoryId: "categoria-smartphones",
      },
      "producto-samsung-s24": {
        name: "Samsung Galaxy S24 Ultra",
        description: "Smartphone Android premium con S Pen y cámara de 200MP",
        keywordId: "keyword-tecnologia-001",
        categoryId: "categoria-smartphones",
      },
      // Laptops
      "producto-macbook-pro": {
        name: "MacBook Pro M3",
        description:
          "Laptop Apple con chip M3 Pro y pantalla Liquid Retina XDR",
        keywordId: "keyword-tecnologia-001",
        categoryId: "categoria-laptops",
      },
      "producto-dell-xps": {
        name: "Dell XPS 15",
        description:
          "Laptop premium con pantalla 4K OLED y procesador Intel i7",
        keywordId: "keyword-tecnologia-001",
        categoryId: "categoria-laptops",
      },
    };

    const data =
      productData[pageId] || productData["producto-licuadora-vitamix"];

    return {
      pageId,
      pageType: "product",
      templateId: "template-product",
      keywordId: data.keywordId,
      organizationId: "org-recetas-001",
      metadata: {
        id: pageId,
        name: data.name,
        title: data.name,
        slug: pageId,
        description: data.description,
        metaDescription: `${data.name} - ${data.description}`,
        pageTopology: "product",
        categoryId: data.categoryId,
        status: "generated",
        views: 320,
        clicks: 15,
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-20T15:30:00Z",
      },
      resolvedData: this.getProductPageContent(pageId).resolvedData, // Reutilizar contenido existente
    };
  }

  // Contenido para página home (método legacy - mantener para compatibilidad)
  private static getHomePageContent(): ResolvedContent {
    return {
      pageId: "home",
      pageType: "category",
      templateId: "template-home-123",
      resolvedData: {
        // Text Content - Texto principal del hero
        text_content_hero: {
          id: "text-hero-main",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Hero Section",
            content: `Todo lo que necesitas saber en

MODA HOGAR

Descubre las últimas tendencias en moda y decoración para tu hogar`,
          },
        },

        // Banner - Call to action del hero
        banner_cta_hero: {
          id: "banner-cta-hero",
          type: "banner",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "¡Encuéntralo aquí!",
            description: "Descubre nuestra colección completa",
            image:
              "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=800&h=200&fit=crop",
            ctaText: "¡Encuéntralo aquí!",
            ctaLink: "/moda-hogar",
          },
        },

        // Image Gallery - Tres imágenes del hero
        image_gallery_hero: {
          id: "gallery-hero-main",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 2,
          props: {
            title: "Imágenes Destacadas",
            images: [
              {
                id: "hero-image-1",
                url: "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=400&h=300&fit=crop",
                alt: "Familia navideña con pijamas",
                order: 1,
              },
              {
                id: "hero-image-2",
                url: "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=400&h=300&fit=crop",
                alt: "Pareja con outfit navideño",
                order: 2,
              },
              {
                id: "hero-image-3",
                url: "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=400&h=300&fit=crop",
                alt: "Mujer con árbol de navidad",
                order: 3,
              },
            ],
          },
        },

        // Banner promocional navideño
        banner_christmas: {
          id: "banner-christmas",
          type: "banner",
          sectionId: "banner-section",
          order: 1,
          props: {
            title: "¡Pinta Navideña o pijamada navideña?",
            description:
              "Descubre nuestra colección navideña para toda la familia",
            image:
              "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=800&h=200&fit=crop",
            ctaText: "Ver Colección",
            ctaLink: "/navidad",
          },
        },

        // Sección de categorías principales
        category_grid_main: {
          id: "categories-main",
          type: "category_grid",
          sectionId: "categories-section",
          order: 2,
          props: {
            title: "Explora Nuestras Categorías",
            selectedCategories: ["moda", "hogar", "jugueteria", "tecnologia"],
            maxCategories: 4,
          },
        },

        // Sección de blogs/posts
        blog_posts_main: {
          id: "blog-posts-main",
          type: "blog_posts",
          sectionId: "blog-section",
          order: 3,
          props: {
            title: "BLOGS",
            selectedPosts: ["blog-1", "blog-2", "blog-3", "blog-4"],
            maxPosts: 4,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },

        // Sección "Explora Nuestra Comunidad" - Posts de Instagram
        social_media_posts_community: {
          id: "social-posts-community",
          type: "social_media_posts",
          sectionId: "social-section",
          order: 4,
          props: {
            title: "EXPLORA NUESTRA COMUNIDAD",
            platform: "instagram",
            selectedPosts: [
              "instagram-1",
              "instagram-2",
              "instagram-3",
              "instagram-4",
            ],
            maxPosts: 4,
            showCaptions: true,
            showEngagement: false,
            autoSync: true,
          },
        },

        // Sección de ofertas - Listado de productos
        product_grid_offers: {
          id: "products-offers",
          type: "product_grid",
          sectionId: "products-section",
          order: 5,
          props: {
            title: "Ofertas que no te puedes perder",
            selectedProducts: [
              "prod-oferta-1",
              "prod-oferta-2",
              "prod-oferta-3",
              "prod-oferta-4",
              "prod-oferta-5",
              "prod-oferta-6",
            ],
            maxProducts: 6,
            showPrices: true,
            showRatings: true,
          },
        },
      },
      metadata: {
        title: "Home - Tu Tienda Online",
        slug: "home",
        description:
          "Descubre las mejores ofertas y tendencias en moda, hogar, juguetes y tecnología. Tu tienda online de confianza.",
      },
    };
  }

  // Contenido para página de categoría de posts
  private static getCategoryPostsContent(): ResolvedContent {
    return {
      pageId: "categoria-posts",
      pageType: "category",
      templateId: "template-category-posts-123",
      resolvedData: {
        // Text Content - Título de la categoría
        text_content_title: {
          id: "text-title",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "BLOGS",
            content: `BLOGS

MODA

Descubre las últimas tendencias y consejos de moda`,
          },
        },

        // Image Gallery - Imágenes del hero
        image_gallery_hero: {
          id: "gallery-hero",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "Imágenes Destacadas",
            images: [
              {
                id: "hero-post-1",
                url: "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=400&h=300&fit=crop",
                alt: "Hombres con outfit casual junto al mar",
                order: 1,
              },
              {
                id: "hero-post-2",
                url: "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=400&h=300&fit=crop",
                alt: "Mujeres con outfit elegante en interior",
                order: 2,
              },
            ],
          },
        },

        // Navigation Bar - Barra de navegación
        text_content_navigation: {
          id: "text-navigation",
          type: "text_content",
          sectionId: "navigation-section",
          order: 2,
          props: {
            title: "Navegación",
            content: `← Volver atrás                    🔍 Encuentra el blog de tu interés`,
          },
        },

        // Collection Runway - Pasarela de colecciones
        text_content_collections: {
          id: "text-collections",
          type: "text_content",
          sectionId: "collections-section",
          order: 3,
          props: {
            title: "PASARELA DE COLECCIONES",
            content: `PASARELA DE COLECCIONES

Descubre looks para cada momento de tu vida

[Card 1 - NUEVO] [Card 2 - NUEVO]`,
          },
        },

        // Blog Posts Grid - Grid de posts del blog
        blog_posts_grid: {
          id: "blog-posts-grid",
          type: "blog_posts",
          sectionId: "blog-section",
          order: 4,
          props: {
            title: "Posts Destacados",
            selectedPosts: [
              "post-trending",
              "post-1",
              "post-2",
              "post-3",
              "post-4",
            ],
            maxPosts: 5,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },

        // Fashion Reels - Reels de moda
        social_media_posts_reels: {
          id: "social-reels",
          type: "social_media_posts",
          sectionId: "reels-section",
          order: 5,
          props: {
            title: "FASHION REELS",
            platform: "instagram",
            selectedPosts: ["reel-1", "reel-2", "reel-3", "reel-4"],
            maxPosts: 4,
            showCaptions: true,
            showEngagement: false,
            autoSync: true,
          },
        },

        // Digital Spokespersons - Voceros digitales
        social_media_posts_spokespersons: {
          id: "social-spokespersons",
          type: "social_media_posts",
          sectionId: "spokespersons-section",
          order: 6,
          props: {
            title: "NUESTROS VOCEROS DIGITALES",
            platform: "instagram",
            selectedPosts: [
              "spokesperson-1",
              "spokesperson-2",
              "spokesperson-3",
            ],
            maxPosts: 3,
            showCaptions: true,
            showEngagement: false,
            autoSync: true,
          },
        },

        // Product Carousel - Carrusel de productos
        product_grid_carousel: {
          id: "products-carousel",
          type: "product_grid",
          sectionId: "products-section",
          order: 7,
          props: {
            title: "CONECTA CON TU ESTILO",
            selectedProducts: ["prod-1", "prod-2", "prod-3", "prod-4"],
            maxProducts: 4,
            showPrices: true,
            showRatings: true,
          },
        },
      },
      metadata: {
        title: "Blogs de Moda - Tu Tienda Online",
        slug: "blogs/moda",
        description:
          "Descubre las últimas tendencias de moda, consejos de estilo y looks para cada ocasión. Tu guía completa de moda.",
      },
    };
  }

  // Contenido para página de categoría (home de categoría)
  private static getCategoryPageContent(pageId: string): ResolvedContent {
    return {
      pageId,
      pageType: "category",
      templateId: "template-category-123",
      resolvedData: {
        // Hero Section para la categoría
        hero_section_category: {
          id: "hero-category",
          type: "hero_section",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Tecnología y Electrónicos",
            subtitle: "Descubre los últimos avances en tecnología",
            description:
              "Explora nuestra amplia selección de dispositivos electrónicos, smartphones, laptops y accesorios de las mejores marcas del mercado.",
            backgroundImage:
              "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop",
            ctaText: "Explorar Categoría",
            ctaLink: "/categoria/tecnologia",
            ctaStyle: "primary",
          },
        },

        // Banner promocional
        banner_promotional: {
          id: "banner-promo",
          type: "banner",
          sectionId: "banner-section",
          order: 1,
          props: {
            title: "¡Oferta Especial!",
            description:
              "Hasta 30% de descuento en productos seleccionados de tecnología",
            image:
              "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=200&fit=crop",
            ctaText: "Ver Ofertas",
            ctaLink: "/ofertas/tecnologia",
          },
        },

        // Contenido de texto sobre la categoría
        text_content_description: {
          id: "text-description",
          type: "text_content",
          sectionId: "text-section",
          order: 2,
          props: {
            title: "Sobre Nuestra Categoría de Tecnología",
            content: `
              <p>En nuestra sección de tecnología encontrarás los dispositivos más innovadores y actualizados del mercado. 
              Desde smartphones de última generación hasta laptops profesionales, pasando por accesorios inteligentes 
              y gadgets que harán tu vida más fácil.</p>
              
              <h3>¿Por qué elegir nuestros productos tecnológicos?</h3>
              <ul>
                <li><strong>Calidad Garantizada:</strong> Todos nuestros productos cuentan con garantía oficial</li>
                <li><strong>Precios Competitivos:</strong> Las mejores ofertas del mercado</li>
                <li><strong>Envío Gratis:</strong> En compras superiores a $500</li>
                <li><strong>Soporte Técnico:</strong> Asistencia especializada 24/7</li>
              </ul>
              
              <p>Explora nuestras subcategorías y encuentra exactamente lo que necesitas para estar a la vanguardia 
              de la tecnología.</p>
            `,
            format: "html",
          },
        },

        // Grid de productos destacados
        product_grid_featured: {
          id: "products-featured",
          type: "product_grid",
          sectionId: "products-section",
          order: 3,
          props: {
            title: "Productos Destacados",
            selectedProducts: [
              "prod-1",
              "prod-2",
              "prod-3",
              "prod-4",
              "prod-5",
              "prod-6",
            ],
            maxProducts: 6,
            showPrices: true,
            showRatings: true,
          },
        },

        // Galería de imágenes de productos
        image_gallery_showcase: {
          id: "gallery-showcase",
          type: "image_gallery",
          sectionId: "gallery-section",
          order: 4,
          props: {
            title: "Galería de Productos",
            images: [
              {
                id: "img-1",
                url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
                alt: "iPhone 15 Pro Max",
                order: 1,
              },
              {
                id: "img-2",
                url: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
                alt: "MacBook Air M2",
                order: 2,
              },
              {
                id: "img-3",
                url: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop",
                alt: "AirPods Pro",
                order: 3,
              },
              {
                id: "img-4",
                url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop",
                alt: "Apple Watch Series 9",
                order: 4,
              },
              {
                id: "img-5",
                url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
                alt: "iPad Pro 12.9",
                order: 5,
              },
              {
                id: "img-6",
                url: "https://images.unsplash.com/photo-1527443224154-c4a3942d2ac0?w=400&h=300&fit=crop",
                alt: "Studio Display",
                order: 6,
              },
            ],
          },
        },

        // Grid de categorías relacionadas
        category_grid_related: {
          id: "categories-related",
          type: "category_grid",
          sectionId: "categories-section",
          order: 5,
          props: {
            title: "Categorías Relacionadas",
            selectedCategories: [
              "cat-1",
              "cat-2",
              "cat-3",
              "cat-4",
              "cat-5",
              "cat-6",
            ],
            maxCategories: 6,
          },
        },
      },
      metadata: {
        title: "Tecnología y Electrónicos - Tu Tienda Online",
        slug: "categoria/tecnologia",
        description:
          "Descubre los mejores productos de tecnología y electrónicos. Smartphones, laptops, accesorios y más con envío gratis.",
      },
    };
  }

  // Contenido para página de post
  private static getPostPageContent(pageId: string): ResolvedContent {
    return {
      pageId,
      pageType: "post",
      templateId: "template-post-123",
      resolvedData: {
        // Hero Section para el post
        hero_section_post: {
          id: "hero-post",
          type: "hero_section",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Guía Completa: Cómo Elegir el Mejor Smartphone en 2024",
            subtitle:
              "Todo lo que necesitas saber para tomar la mejor decisión",
            description:
              "En esta guía te ayudamos a entender las características más importantes de los smartphones modernos y cómo elegir el que mejor se adapte a tus necesidades.",
            backgroundImage:
              "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=1200&h=600&fit=crop",
            ctaText: "Leer Guía",
            ctaLink: "/post/guia-smartphone-2024",
            ctaStyle: "primary",
          },
        },

        // Contenido del post
        text_content_article: {
          id: "text-article",
          type: "text_content",
          sectionId: "text-section",
          order: 1,
          props: {
            title: "Introducción a la Tecnología Smartphone",
            content: `
              <p>Los smartphones han evolucionado enormemente en los últimos años, ofreciendo características que antes solo estaban disponibles en dispositivos profesionales. 
              Desde cámaras de alta resolución hasta procesadores de última generación, la tecnología móvil ha alcanzado niveles impresionantes.</p>
              
              <h2>Características Clave a Considerar</h2>
              
              <h3>1. Procesador y Rendimiento</h3>
              <p>El procesador es el cerebro de tu smartphone. Los chips más recientes ofrecen mejor rendimiento, eficiencia energética y capacidades de inteligencia artificial.</p>
              
              <h3>2. Sistema de Cámaras</h3>
              <p>La calidad de las cámaras ha mejorado significativamente. Busca dispositivos con múltiples lentes, estabilización óptica y capacidades de grabación en 4K.</p>
              
              <h3>3. Pantalla y Resolución</h3>
              <p>Las pantallas OLED y AMOLED ofrecen colores más vibrantes y negros más profundos. La resolución 4K se está volviendo estándar en dispositivos premium.</p>
              
              <h3>4. Batería y Carga</h3>
              <p>La duración de la batería es crucial. Busca dispositivos con carga rápida, carga inalámbrica y baterías de larga duración.</p>
              
              <h2>Recomendaciones por Presupuesto</h2>
              <p>Hemos categorizado nuestras recomendaciones en diferentes rangos de precio para ayudarte a encontrar el mejor valor según tu presupuesto.</p>
            `,
            format: "html",
          },
        },

        // Productos recomendados en el post
        product_grid_recommended: {
          id: "products-recommended",
          type: "product_grid",
          sectionId: "products-section",
          order: 2,
          props: {
            title: "Smartphones Recomendados",
            selectedProducts: ["prod-1", "prod-2", "prod-3", "prod-4"],
            maxProducts: 4,
            showPrices: true,
            showRatings: true,
          },
        },

        // Galería de comparación
        image_gallery_comparison: {
          id: "gallery-comparison",
          type: "image_gallery",
          sectionId: "gallery-section",
          order: 3,
          props: {
            title: "Comparación Visual",
            images: [
              {
                id: "comp-1",
                url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
                alt: "iPhone 15 Pro Max - Vista frontal",
                order: 1,
              },
              {
                id: "comp-2",
                url: "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=400&h=300&fit=crop",
                alt: "Samsung Galaxy S24 Ultra - Vista lateral",
                order: 2,
              },
              {
                id: "comp-3",
                url: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop",
                alt: "Google Pixel 8 Pro - Detalle de cámara",
                order: 3,
              },
            ],
          },
        },
      },
      metadata: {
        title: "Guía Completa: Cómo Elegir el Mejor Smartphone en 2024",
        slug: "post/guia-smartphone-2024",
        description:
          "Descubre todo lo que necesitas saber para elegir el smartphone perfecto. Guía completa con recomendaciones y comparaciones.",
      },
    };
  }

  // Contenido para página de business_category
  private static getBusinessCategoryPageContent(
    pageId: string
  ): ResolvedContent {
    return {
      pageId,
      pageType: "business_category",
      templateId: "template-business-category-123",
      resolvedData: {
        // Hero Section para categoría de negocio
        hero_section_business: {
          id: "hero-business",
          type: "hero_section",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Soluciones Empresariales",
            subtitle: "Tecnología para hacer crecer tu negocio",
            description:
              "Descubre nuestras soluciones tecnológicas diseñadas específicamente para empresas. Desde hardware empresarial hasta software de gestión, todo lo que necesitas para optimizar tu negocio.",
            backgroundImage:
              "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=600&fit=crop",
            ctaText: "Ver Soluciones",
            ctaLink: "/empresas/soluciones",
            ctaStyle: "primary",
          },
        },

        // Banner de servicios empresariales
        banner_enterprise: {
          id: "banner-enterprise",
          type: "banner",
          sectionId: "banner-section",
          order: 1,
          props: {
            title: "Soporte Empresarial 24/7",
            description:
              "Nuestro equipo de expertos está disponible para ayudarte con la implementación y soporte de tus soluciones tecnológicas",
            image:
              "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=200&fit=crop",
            ctaText: "Contactar Soporte",
            ctaLink: "/empresas/soporte",
          },
        },

        // Contenido sobre servicios empresariales
        text_content_services: {
          id: "text-services",
          type: "text_content",
          sectionId: "text-section",
          order: 2,
          props: {
            title: "Nuestros Servicios Empresariales",
            content: `
              <p>Ofrecemos soluciones tecnológicas integrales para empresas de todos los tamaños. Nuestro enfoque se centra en la eficiencia, 
              la seguridad y la escalabilidad de tus sistemas.</p>
              
              <h3>Servicios Principales</h3>
              <ul>
                <li><strong>Consultoría IT:</strong> Análisis y optimización de tu infraestructura tecnológica</li>
                <li><strong>Implementación de Sistemas:</strong> Instalación y configuración de soluciones empresariales</li>
                <li><strong>Soporte Técnico:</strong> Mantenimiento y resolución de problemas 24/7</li>
                <li><strong>Capacitación:</strong> Entrenamiento para tu equipo en nuevas tecnologías</li>
              </ul>
              
              <h3>Beneficios para tu Empresa</h3>
              <p>Nuestras soluciones están diseñadas para aumentar la productividad, reducir costos operativos y mejorar la seguridad 
              de tus datos empresariales.</p>
            `,
            format: "html",
          },
        },

        // Productos empresariales
        product_grid_enterprise: {
          id: "products-enterprise",
          type: "product_grid",
          sectionId: "products-section",
          order: 3,
          props: {
            title: "Productos Empresariales",
            selectedProducts: [
              "prod-enterprise-1",
              "prod-enterprise-2",
              "prod-enterprise-3",
              "prod-enterprise-4",
            ],
            maxProducts: 4,
            showPrices: true,
            showRatings: false,
          },
        },

        // Categorías de servicios
        category_grid_services: {
          id: "categories-services",
          type: "category_grid",
          sectionId: "categories-section",
          order: 4,
          props: {
            title: "Categorías de Servicios",
            selectedCategories: [
              "serv-1",
              "serv-2",
              "serv-3",
              "serv-4",
              "serv-5",
              "serv-6",
            ],
            maxCategories: 6,
          },
        },
      },
      metadata: {
        title: "Soluciones Empresariales - Tecnología para tu Negocio",
        slug: "empresas/soluciones",
        description:
          "Descubre nuestras soluciones tecnológicas para empresas. Consultoría IT, implementación de sistemas y soporte técnico especializado.",
      },
    };
  }

  // Contenido para página de producto (por defecto)
  private static getProductPageContent(pageId: string): ResolvedContent {
    return {
      pageId,
      pageType: "product",
      templateId: "template-product-123",
      resolvedData: {
        // Componente Hero Section - Principal
        hero_section_main: {
          id: "hero-main",
          type: "hero_section",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "iPhone 15 Pro Max",
            subtitle: "El smartphone más avanzado de Apple",
            description:
              "Descubre la nueva generación de iPhone con chip A17 Pro, cámara de 48MP y pantalla Super Retina XDR de 6.7 pulgadas.",
            backgroundImage:
              "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1200&h=600&fit=crop",
            ctaText: "Comprar Ahora",
            ctaLink: "/productos/iphone-15-pro-max",
            ctaStyle: "primary",
          },
        },

        // Componente Product Grid - Productos Relacionados
        product_grid_related: {
          id: "products-related",
          type: "product_grid",
          sectionId: "products-section",
          order: 1,
          props: {
            title: "Productos Relacionados",
            selectedProducts: ["prod-1", "prod-2", "prod-3", "prod-4"],
            maxProducts: 4,
            showPrices: true,
            showRatings: true,
          },
        },

        // Componente Text Content - Descripción del Producto
        text_content_description: {
          id: "text-description",
          type: "text_content",
          sectionId: "text-section",
          order: 2,
          props: {
            title: "Características del iPhone 15 Pro Max",
            content: `
              <p>El iPhone 15 Pro Max representa la cúspide de la innovación en smartphones. Con su diseño en titanio y 
              las tecnologías más avanzadas, este dispositivo redefine lo que es posible en un teléfono inteligente.</p>
              
              <h3>Características Principales</h3>
              <ul>
                <li><strong>Chip A17 Pro:</strong> El procesador más potente en un smartphone</li>
                <li><strong>Cámara de 48MP:</strong> Fotografía profesional en tu bolsillo</li>
                <li><strong>Pantalla Super Retina XDR:</strong> Colores vibrantes y negros profundos</li>
                <li><strong>Diseño en Titanio:</strong> Resistencia y elegancia en cada detalle</li>
                <li><strong>iOS 17:</strong> El sistema operativo más avanzado de Apple</li>
              </ul>
              
              <p>Experimenta la tecnología del futuro, hoy.</p>
            `,
            format: "html",
          },
        },

        // Componente Image Gallery - Galería del Producto
        image_gallery_product: {
          id: "gallery-product",
          type: "image_gallery",
          sectionId: "gallery-section",
          order: 3,
          props: {
            title: "Galería del Producto",
            images: [
              {
                id: "product-img-1",
                url: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
                alt: "iPhone 15 Pro Max - Vista frontal",
                order: 1,
              },
              {
                id: "product-img-2",
                url: "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=400&h=300&fit=crop",
                alt: "iPhone 15 Pro Max - Vista lateral",
                order: 2,
              },
              {
                id: "product-img-3",
                url: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop",
                alt: "iPhone 15 Pro Max - Detalle de cámara",
                order: 3,
              },
            ],
          },
        },
      },
      metadata: {
        title: "iPhone 15 Pro Max - El smartphone más avanzado",
        slug: "productos/iphone-15-pro-max",
        description:
          "Descubre el iPhone 15 Pro Max con chip A17 Pro, cámara de 48MP y diseño en titanio. La experiencia iPhone más avanzada.",
      },
    };
  }

  // Obtener variables de template
  static async getTemplateVariables(_templateId: string) {
    // TODO: Implementar cuando el backend esté listo
    return {
      title: "{{page_title}}",
      description: "{{page_description}}",
      hero_title: "{{hero_title}}",
      hero_subtitle: "{{hero_subtitle}}",
    };
  }

  // Resolver variables de template con datos reales
  static async resolveVariables(
    _templateId: string,
    pageData: Record<string, any>
  ) {
    // TODO: Implementar lógica de resolución de variables
    return {
      page_title: pageData.title || "Título por defecto",
      page_description: pageData.description || "Descripción por defecto",
      hero_title: pageData.heroTitle || "Título Hero por defecto",
      hero_subtitle: pageData.heroSubtitle || "Subtítulo Hero por defecto",
    };
  }

  // Crear contenido desde template
  static async createContentFromTemplate(
    _templateId: string,
    pageId: string,
    pageType: string
  ) {
    // TODO: Implementar cuando el backend esté listo
    return this.getPageContent(pageId, pageType);
  }

  // Guardar contenido de página
  static async savePageContent(
    pageId: string,
    pageType: string,
    content: ResolvedContent
  ) {
    // TODO: Implementar cuando el backend esté listo
    console.log("Guardando contenido:", { pageId, pageType, content });
    return { success: true, message: "Contenido guardado exitosamente" };
  }

  // Método para obtener todas las páginas con contenido
  static async getPagesWithContent(): Promise<ResolvedContent[]> {
    // Mock: retornar páginas disponibles basadas en el schema de la DB
    const pages: ResolvedContent[] = [];

    // Home Posts (páginas principales)
    pages.push(this.getHomePostContent("recetas-home"));
    pages.push(this.getHomePostContent("moda-home"));
    pages.push(this.getHomePostContent("tecnologia-home"));

    // Post Categories (categorías de contenido)
    pages.push(this.getPostCategoryContent("recetas-saludables"));
    pages.push(this.getPostCategoryContent("recetas-desayunos"));
    pages.push(this.getPostCategoryContent("recetas-platos-fuertes"));
    pages.push(this.getPostCategoryContent("recetas-bebidas"));

    // Posts individuales
    pages.push(this.getPostContent("post-pasta-carbonara"));
    pages.push(this.getPostContent("post-smoothie-verde"));
    pages.push(this.getPostContent("post-pancakes-americanos"));

    // Business Categories (categorías de e-commerce)
    const businessCategories = [
      this.getBusinessCategoryContent("categoria-electrodomesticos"),
      this.getBusinessCategoryContent("categoria-utensilios-cocina"),
      this.getBusinessCategoryContent("categoria-ingredientes-premium"),
      this.getBusinessCategoryContent("categoria-fitness"),
      this.getBusinessCategoryContent("categoria-running"),
      this.getBusinessCategoryContent("categoria-smartphones"),
      this.getBusinessCategoryContent("categoria-laptops"),
    ];

    pages.push(...businessCategories);

    // Products - Electrodomésticos
    pages.push(this.getProductContent("producto-licuadora-vitamix"));
    pages.push(this.getProductContent("producto-horno-conveccion"));
    pages.push(this.getProductContent("producto-batidora-kitchenaid"));

    // Products - Utensilios de Cocina
    pages.push(this.getProductContent("producto-sarten-antiadherente"));
    pages.push(this.getProductContent("producto-cuchillo-chef"));
    pages.push(this.getProductContent("producto-tabla-cortar"));

    // Products - Ingredientes Premium
    pages.push(this.getProductContent("producto-aceite-oliva"));
    pages.push(this.getProductContent("producto-especias-gourmet"));

    // Products - Fitness
    pages.push(this.getProductContent("producto-mancuernas"));
    pages.push(this.getProductContent("producto-banco-pesas"));

    // Products - Running
    pages.push(this.getProductContent("producto-tenis-running"));
    pages.push(this.getProductContent("producto-reloj-gps"));

    // Products - Smartphones
    pages.push(this.getProductContent("producto-iphone-15"));
    pages.push(this.getProductContent("producto-samsung-s24"));

    // Products - Laptops
    pages.push(this.getProductContent("producto-macbook-pro"));
    pages.push(this.getProductContent("producto-dell-xps"));

    return pages;
  }

  // Método para obtener productos por categoría
  static async getProductsByCategory(
    categoryId: string
  ): Promise<ResolvedContent[]> {
    const allPages = await this.getPagesWithContent();
    const productPages = allPages.filter((page) => page.pageType === "product");

    return productPages.filter(
      (page) => page.metadata?.categoryId === categoryId
    );
  }

  // Método legacy para obtener todas las páginas con contenido (mantener para compatibilidad)
  static async getPagesWithContentLegacy(): Promise<ResolvedContent[]> {
    return [
      {
        pageId: "recetas-home",
        pageType: "category",
        templateId: "template-recetas-home-123",
        resolvedData: {},
        metadata: {
          title: "Recetas - Página Principal",
          slug: "recetas",
          description:
            "Página principal de recetas con hero, categorías y recetas destacadas",
        },
      },
      {
        pageId: "recetas-saludables",
        pageType: "category",
        templateId: "template-recetas-categoria-123",
        resolvedData: {},
        metadata: {
          title: "Recetas Saludables",
          slug: "recetas/saludables",
          description: "Categoría de recetas saludables y nutritivas",
        },
      },
      {
        pageId: "recetas-desayunos",
        pageType: "category",
        templateId: "template-recetas-categoria-123",
        resolvedData: {},
        metadata: {
          title: "Recetas de Desayunos",
          slug: "recetas/desayunos",
          description: "Categoría de recetas para el desayuno",
        },
      },
      {
        pageId: "recetas-platos-fuertes",
        pageType: "category",
        templateId: "template-recetas-categoria-123",
        resolvedData: {},
        metadata: {
          title: "Platos Fuertes",
          slug: "recetas/platos-fuertes",
          description: "Categoría de platos principales y fuertes",
        },
      },
      {
        pageId: "recetas-bebidas",
        pageType: "category",
        templateId: "template-recetas-categoria-123",
        resolvedData: {},
        metadata: {
          title: "Recetas de Bebidas",
          slug: "recetas/bebidas",
          description: "Categoría de bebidas y cócteles",
        },
      },

      // POSTS INDIVIDUALES (Individual Posts)
      {
        pageId: "post-pasta-carbonara",
        pageType: "post",
        templateId: "template-post-individual-123",
        resolvedData: {},
        metadata: {
          title: "Pasta Carbonara Tradicional",
          slug: "posts/pasta-carbonara-tradicional",
          description: "Receta tradicional italiana de pasta carbonara",
        },
      },
      {
        pageId: "post-smoothie-verde",
        pageType: "post",
        templateId: "template-post-individual-123",
        resolvedData: {},
        metadata: {
          title: "Smoothie Verde Energético",
          slug: "posts/smoothie-verde-energetico",
          description: "Smoothie saludable con espinacas y frutas",
        },
      },
      {
        pageId: "post-pancakes-americanos",
        pageType: "post",
        templateId: "template-post-individual-123",
        resolvedData: {},
        metadata: {
          title: "Pancakes Americanos Perfectos",
          slug: "posts/pancakes-americanos-perfectos",
          description: "Cómo hacer pancakes esponjosos estilo americano",
        },
      },

      // PRODUCTOS (Individual Products)
      {
        pageId: "producto-licuadora-vitamix",
        pageType: "product",
        templateId: "template-producto-individual-123",
        resolvedData: {},
        metadata: {
          title: "Licuadora Vitamix Pro 750",
          slug: "productos/licuadora-vitamix-pro-750",
          description: "Licuadora profesional de alta velocidad",
        },
      },
      {
        pageId: "producto-sarten-antiadherente",
        pageType: "product",
        templateId: "template-producto-individual-123",
        resolvedData: {},
        metadata: {
          title: "Sartén Antiadherente Cerámica",
          slug: "productos/sarten-antiadherente-ceramica",
          description: "Sartén de cerámica antiadherente de 24cm",
        },
      },

      // CATEGORÍAS DE NEGOCIO (Business Categories)
      {
        pageId: "categoria-electrodomesticos",
        pageType: "business_category",
        templateId: "template-categoria-negocio-123",
        resolvedData: {},
        metadata: {
          title: "Electrodomésticos",
          slug: "categoria/electrodomesticos",
          description: "Categoría de negocio para electrodomésticos de cocina",
        },
      },
      {
        pageId: "categoria-utensilios-cocina",
        pageType: "business_category",
        templateId: "template-categoria-negocio-123",
        resolvedData: {},
        metadata: {
          title: "Utensilios de Cocina",
          slug: "categoria/utensilios-cocina",
          description:
            "Categoría de negocio para utensilios y herramientas de cocina",
        },
      },
      {
        pageId: "categoria-ingredientes-premium",
        pageType: "business_category",
        templateId: "template-categoria-negocio-123",
        resolvedData: {},
        metadata: {
          title: "Ingredientes Premium",
          slug: "categoria/ingredientes-premium",
          description:
            "Categoría de negocio para ingredientes gourmet y premium",
        },
      },
    ];
  }

  // Contenido para página principal de recetas
  private static getRecetasHomeContent(): ResolvedContent {
    return {
      pageId: "recetas-home",
      pageType: "category",
      templateId: "template-recetas-home-123",
      resolvedData: {
        // Hero Section - Texto principal
        text_content_hero: {
          id: "text-hero-recetas",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Hero Section",
            content: `Bienvenido a

MUNDO DE RECETAS

Descubre las mejores recetas para cada ocasión`,
          },
        },

        // Banner - Call to action del hero
        banner_cta_hero: {
          id: "banner-cta-recetas",
          type: "banner",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "¡Cocina con nosotros!",
            description: "Únete a nuestra comunidad culinaria",
            image:
              "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=200&fit=crop",
            ctaText: "Ver Recetas",
            ctaLink: "/recetas/categorias",
          },
        },

        // Image Gallery - Imágenes del hero
        image_gallery_hero: {
          id: "gallery-hero-recetas",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 2,
          props: {
            title: "Imágenes Destacadas",
            images: [
              {
                id: "hero-receta-1",
                url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
                alt: "Plato gourmet con ingredientes frescos",
                order: 1,
              },
              {
                id: "hero-receta-2",
                url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
                alt: "Chef preparando una receta",
                order: 2,
              },
              {
                id: "hero-receta-3",
                url: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
                alt: "Mesa con ingredientes de cocina",
                order: 3,
              },
            ],
          },
        },

        // Category Grid - Categorías principales de recetas
        category_grid_main: {
          id: "categories-recetas-main",
          type: "category_grid",
          sectionId: "categories-section",
          order: 3,
          props: {
            title: "Explora Nuestras Categorías",
            selectedCategories: [
              "saludables",
              "desayunos",
              "platos-fuertes",
              "bebidas",
            ],
            maxCategories: 4,
          },
        },

        // Blog Posts - Recetas destacadas
        blog_posts_main: {
          id: "recetas-destacadas",
          type: "blog_posts",
          sectionId: "recipes-section",
          order: 4,
          props: {
            title: "RECETAS DESTACADAS",
            selectedPosts: [
              "receta-pasta-carbonara",
              "receta-enchiladas",
              "receta-smoothie",
              "receta-pan",
            ],
            maxPosts: 4,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },

        // Social Media Posts - Recetas de Instagram
        social_media_posts_recetas: {
          id: "social-recetas-community",
          type: "social_media_posts",
          sectionId: "social-section",
          order: 5,
          props: {
            title: "RECETAS DE LA COMUNIDAD",
            platform: "instagram",
            selectedPosts: [
              "instagram-receta-1",
              "instagram-receta-2",
              "instagram-receta-3",
              "instagram-receta-4",
            ],
            maxPosts: 4,
            showCaptions: true,
            showEngagement: false,
            autoSync: true,
          },
        },
      },
      metadata: {
        title: "Mundo de Recetas - Página Principal",
        slug: "recetas",
        description:
          "Descubre las mejores recetas para cada ocasión. Tu guía culinaria completa.",
      },
    };
  }

  // Contenido para categoría de recetas saludables
  private static getRecetasSaludablesContent(): ResolvedContent {
    return {
      pageId: "recetas-saludables",
      pageType: "category",
      templateId: "template-recetas-categoria-123",
      resolvedData: {
        // Text Content - Título de la categoría
        text_content_title: {
          id: "text-title-saludables",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Recetas Saludables",
            content: `RECETAS

SALUDABLES

Descubre recetas nutritivas y deliciosas para cuidar tu salud`,
          },
        },

        // Image Gallery - Imágenes de recetas saludables
        image_gallery_hero: {
          id: "gallery-saludables",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "Imágenes de Recetas Saludables",
            images: [
              {
                id: "saludable-1",
                url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
                alt: "Ensalada fresca con vegetales",
                order: 1,
              },
              {
                id: "saludable-2",
                url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=300&fit=crop",
                alt: "Smoothie verde nutritivo",
                order: 2,
              },
            ],
          },
        },

        // Navigation Bar
        text_content_navigation: {
          id: "text-navigation-saludables",
          type: "text_content",
          sectionId: "navigation-section",
          order: 2,
          props: {
            title: "Navegación",
            content: `← Volver a Recetas                    🔍 Buscar recetas saludables`,
          },
        },

        // Blog Posts - Recetas saludables
        blog_posts_grid: {
          id: "recetas-saludables-grid",
          type: "blog_posts",
          sectionId: "recipes-section",
          order: 3,
          props: {
            title: "Recetas Saludables",
            selectedPosts: [
              "ensalada-quinoa",
              "smoothie-verde",
              "pollo-grill",
              "sopa-vegetales",
            ],
            maxPosts: 8,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },

        // Social Media Posts - Recetas saludables de Instagram
        social_media_posts_saludables: {
          id: "social-saludables",
          type: "social_media_posts",
          sectionId: "social-section",
          order: 4,
          props: {
            title: "RECETAS SALUDABLES DE LA COMUNIDAD",
            platform: "instagram",
            selectedPosts: [
              "instagram-saludable-1",
              "instagram-saludable-2",
              "instagram-saludable-3",
            ],
            maxPosts: 3,
            showCaptions: true,
            showEngagement: false,
            autoSync: true,
          },
        },
      },
      metadata: {
        title: "Recetas Saludables - Mundo de Recetas",
        slug: "recetas/saludables",
        description:
          "Descubre recetas saludables y nutritivas para mantener una dieta balanceada.",
      },
    };
  }

  // Contenido para categoría de desayunos
  private static getRecetasDesayunosContent(): ResolvedContent {
    return {
      pageId: "recetas-desayunos",
      pageType: "category",
      templateId: "template-recetas-categoria-123",
      resolvedData: {
        // Text Content - Título de la categoría
        text_content_title: {
          id: "text-title-desayunos",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Recetas de Desayunos",
            content: `RECETAS DE

DESAYUNOS

Comienza tu día con energía y sabor`,
          },
        },

        // Image Gallery - Imágenes de desayunos
        image_gallery_hero: {
          id: "gallery-desayunos",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "Imágenes de Desayunos",
            images: [
              {
                id: "desayuno-1",
                url: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=400&h=300&fit=crop",
                alt: "Pancakes con frutas frescas",
                order: 1,
              },
              {
                id: "desayuno-2",
                url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
                alt: "Tostadas con aguacate",
                order: 2,
              },
            ],
          },
        },

        // Navigation Bar
        text_content_navigation: {
          id: "text-navigation-desayunos",
          type: "text_content",
          sectionId: "navigation-section",
          order: 2,
          props: {
            title: "Navegación",
            content: `← Volver a Recetas                    🔍 Buscar recetas de desayuno`,
          },
        },

        // Blog Posts - Recetas de desayunos
        blog_posts_grid: {
          id: "recetas-desayunos-grid",
          type: "blog_posts",
          sectionId: "recipes-section",
          order: 3,
          props: {
            title: "Recetas de Desayunos",
            selectedPosts: [
              "pancakes-americanos",
              "avocado-toast",
              "smoothie-bowl",
              "omelet-vegetales",
            ],
            maxPosts: 8,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },
      },
      metadata: {
        title: "Recetas de Desayunos - Mundo de Recetas",
        slug: "recetas/desayunos",
        description:
          "Descubre las mejores recetas de desayuno para empezar tu día con energía.",
      },
    };
  }

  // Contenido para categoría de platos fuertes
  private static getRecetasPlatosFuertesContent(): ResolvedContent {
    return {
      pageId: "recetas-platos-fuertes",
      pageType: "category",
      templateId: "template-recetas-categoria-123",
      resolvedData: {
        // Text Content - Título de la categoría
        text_content_title: {
          id: "text-title-platos-fuertes",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Platos Fuertes",
            content: `PLATOS

FUERTES

Recetas principales para deleitar tu paladar`,
          },
        },

        // Image Gallery - Imágenes de platos fuertes
        image_gallery_hero: {
          id: "gallery-platos-fuertes",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "Imágenes de Platos Fuertes",
            images: [
              {
                id: "plato-fuerte-1",
                url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
                alt: "Pasta carbonara gourmet",
                order: 1,
              },
              {
                id: "plato-fuerte-2",
                url: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop",
                alt: "Asado de res con vegetales",
                order: 2,
              },
            ],
          },
        },

        // Navigation Bar
        text_content_navigation: {
          id: "text-navigation-platos-fuertes",
          type: "text_content",
          sectionId: "navigation-section",
          order: 2,
          props: {
            title: "Navegación",
            content: `← Volver a Recetas                    🔍 Buscar platos principales`,
          },
        },

        // Blog Posts - Recetas de platos fuertes
        blog_posts_grid: {
          id: "recetas-platos-fuertes-grid",
          type: "blog_posts",
          sectionId: "recipes-section",
          order: 3,
          props: {
            title: "Platos Fuertes",
            selectedPosts: [
              "pasta-carbonara",
              "asado-res",
              "pollo-teriyaki",
              "lasagna-vegetales",
            ],
            maxPosts: 8,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },
      },
      metadata: {
        title: "Platos Fuertes - Mundo de Recetas",
        slug: "recetas/platos-fuertes",
        description:
          "Descubre las mejores recetas de platos principales y fuertes.",
      },
    };
  }

  // Contenido para categoría de bebidas
  private static getRecetasBebidasContent(): ResolvedContent {
    return {
      pageId: "recetas-bebidas",
      pageType: "category",
      templateId: "template-recetas-categoria-123",
      resolvedData: {
        // Text Content - Título de la categoría
        text_content_title: {
          id: "text-title-bebidas",
          type: "text_content",
          sectionId: "hero-section",
          order: 0,
          props: {
            title: "Recetas de Bebidas",
            content: `RECETAS DE

BEBIDAS

Refréscate con nuestras deliciosas bebidas`,
          },
        },

        // Image Gallery - Imágenes de bebidas
        image_gallery_hero: {
          id: "gallery-bebidas",
          type: "image_gallery",
          sectionId: "hero-section",
          order: 1,
          props: {
            title: "Imágenes de Bebidas",
            images: [
              {
                id: "bebida-1",
                url: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop",
                alt: "Cóctel tropical refrescante",
                order: 1,
              },
              {
                id: "bebida-2",
                url: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&h=300&fit=crop",
                alt: "Smoothie de frutas",
                order: 2,
              },
            ],
          },
        },

        // Navigation Bar
        text_content_navigation: {
          id: "text-navigation-bebidas",
          type: "text_content",
          sectionId: "navigation-section",
          order: 2,
          props: {
            title: "Navegación",
            content: `← Volver a Recetas                    🔍 Buscar recetas de bebidas`,
          },
        },

        // Blog Posts - Recetas de bebidas
        blog_posts_grid: {
          id: "recetas-bebidas-grid",
          type: "blog_posts",
          sectionId: "recipes-section",
          order: 3,
          props: {
            title: "Recetas de Bebidas",
            selectedPosts: [
              "smoothie-frutas",
              "mojito-clasico",
              "lemonade-fresa",
              "cafe-frappuccino",
            ],
            maxPosts: 8,
            showExcerpt: true,
            showDate: true,
            showAuthor: false,
          },
        },
      },
      metadata: {
        title: "Recetas de Bebidas - Mundo de Recetas",
        slug: "recetas/bebidas",
        description:
          "Descubre las mejores recetas de bebidas refrescantes y cócteles.",
      },
    };
  }
}
