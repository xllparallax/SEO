import { useState, useEffect } from "react";

export interface Organization {
  id: string;
  name: string;
  description: string;
  userCount: number;
  pageCount: number;
  lastActive: string;
  pages: OrganizationPage[];
}

export interface OrganizationPage {
  id: string;
  name: string;
  type: "business-categories" | "products" | "content-categories" | "content";
  description: string;
  templateId?: string;
  templateName?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssignedTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  components: any[];
  createdAt: string;
  updatedAt: string;
  usage: number;
  conversionRate: string;
  status: "active" | "draft";
  isStarred: boolean;
  hasAI: boolean;
}

const mockOrganizations: Organization[] = [
  {
    id: "1",
    name: "TechCorp Solutions",
    description: "Empresa de tecnología y software",
    userCount: 25,
    pageCount: 12,
    lastActive: "2024-01-20",
    pages: [
      {
        id: "page-1",
        name: "Categorías de Negocio",
        type: "business-categories",
        description: "Páginas de categorías principales del negocio",
        templateId: "template-1",
        templateName: "Plantilla E-commerce Avanzada",
        isActive: true,
        createdAt: "2024-01-15",
        updatedAt: "2024-01-20",
      },
      {
        id: "page-2",
        name: "Productos",
        type: "products",
        description: "Páginas de productos individuales",
        templateId: "template-2",
        templateName: "Plantilla Producto Premium",
        isActive: true,
        createdAt: "2024-01-15",
        updatedAt: "2024-01-20",
      },
      {
        id: "page-3",
        name: "Categorías de Contenido",
        type: "content-categories",
        description: "Organización de contenido por categorías",
        templateId: "template-3",
        templateName: "Plantilla Blog Moderna",
        isActive: true,
        createdAt: "2024-01-15",
        updatedAt: "2024-01-20",
      },
      {
        id: "page-4",
        name: "Contenido",
        type: "content",
        description: "Páginas de contenido general",
        templateId: "template-4",
        templateName: "Plantilla Contenido Dinámico",
        isActive: true,
        createdAt: "2024-01-15",
        updatedAt: "2024-01-20",
      },
    ],
  },
  {
    id: "2",
    name: "Fashion Store",
    description: "Tienda de moda online",
    userCount: 15,
    pageCount: 8,
    lastActive: "2024-01-19",
    pages: [
      {
        id: "page-5",
        name: "Categorías de Negocio",
        type: "business-categories",
        description: "Categorías de moda y accesorios",
        templateId: "template-5",
        templateName: "Plantilla Moda Elegante",
        isActive: true,
        createdAt: "2024-01-10",
        updatedAt: "2024-01-19",
      },
      {
        id: "page-6",
        name: "Productos",
        type: "products",
        description: "Páginas de productos de moda",
        templateId: "template-6",
        templateName: "Plantilla Producto Moda",
        isActive: true,
        createdAt: "2024-01-10",
        updatedAt: "2024-01-19",
      },
      {
        id: "page-7",
        name: "Categorías de Contenido",
        type: "content-categories",
        description: "Blog y contenido de moda",
        templateId: "template-7",
        templateName: "Plantilla Blog Moda",
        isActive: true,
        createdAt: "2024-01-10",
        updatedAt: "2024-01-19",
      },
      {
        id: "page-8",
        name: "Contenido",
        type: "content",
        description: "Páginas de contenido general",
        isActive: false,
        createdAt: "2024-01-10",
        updatedAt: "2024-01-19",
      },
    ],
  },
  {
    id: "3",
    name: "Restaurant Chain",
    description: "Cadena de restaurantes",
    userCount: 8,
    pageCount: 6,
    lastActive: "2024-01-18",
    pages: [
      {
        id: "page-9",
        name: "Categorías de Negocio",
        type: "business-categories",
        description: "Categorías de menú y servicios",
        templateId: "template-8",
        templateName: "Plantilla Restaurante",
        isActive: true,
        createdAt: "2024-01-12",
        updatedAt: "2024-01-18",
      },
      {
        id: "page-10",
        name: "Productos",
        type: "products",
        description: "Páginas de platos y bebidas",
        templateId: "template-9",
        templateName: "Plantilla Menú Digital",
        isActive: true,
        createdAt: "2024-01-12",
        updatedAt: "2024-01-18",
      },
      {
        id: "page-11",
        name: "Categorías de Contenido",
        type: "content-categories",
        description: "Blog culinario y eventos",
        isActive: false,
        createdAt: "2024-01-12",
        updatedAt: "2024-01-18",
      },
      {
        id: "page-12",
        name: "Contenido",
        type: "content",
        description: "Páginas de contenido general",
        isActive: false,
        createdAt: "2024-01-12",
        updatedAt: "2024-01-18",
      },
    ],
  },
];

const mockTemplates: AssignedTemplate[] = [
  {
    id: "template-1",
    name: "Plantilla E-commerce Avanzada",
    description:
      "Plantilla optimizada para conversión con componentes dinámicos de IA",
    category: "ecommerce",
    components: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    usage: 45,
    conversionRate: "23.4%",
    status: "active",
    isStarred: true,
    hasAI: true,
  },
  {
    id: "template-2",
    name: "Plantilla Producto Premium",
    description:
      "Plantilla especializada para páginas de productos individuales",
    category: "product",
    components: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    usage: 32,
    conversionRate: "18.7%",
    status: "active",
    isStarred: false,
    hasAI: true,
  },
  {
    id: "template-3",
    name: "Plantilla Blog Moderna",
    description: "Plantilla para blogs y contenido editorial",
    category: "content",
    components: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    usage: 28,
    conversionRate: "15.2%",
    status: "active",
    isStarred: false,
    hasAI: false,
  },
  {
    id: "template-4",
    name: "Plantilla Contenido Dinámico",
    description: "Plantilla flexible para contenido general",
    category: "content",
    components: [],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    usage: 19,
    conversionRate: "12.8%",
    status: "active",
    isStarred: false,
    hasAI: false,
  },
  {
    id: "template-5",
    name: "Plantilla Moda Elegante",
    description: "Plantilla especializada para tiendas de moda",
    category: "fashion",
    components: [],
    createdAt: "2024-01-10",
    updatedAt: "2024-01-19",
    usage: 22,
    conversionRate: "16.3%",
    status: "active",
    isStarred: true,
    hasAI: true,
  },
  {
    id: "template-6",
    name: "Plantilla Producto Moda",
    description: "Plantilla para productos de moda y accesorios",
    category: "fashion",
    components: [],
    createdAt: "2024-01-10",
    updatedAt: "2024-01-19",
    usage: 15,
    conversionRate: "14.1%",
    status: "active",
    isStarred: false,
    hasAI: false,
  },
  {
    id: "template-7",
    name: "Plantilla Blog Moda",
    description: "Plantilla para blog de moda y tendencias",
    category: "fashion",
    components: [],
    createdAt: "2024-01-10",
    updatedAt: "2024-01-19",
    usage: 12,
    conversionRate: "11.5%",
    status: "active",
    isStarred: false,
    hasAI: false,
  },
  {
    id: "template-8",
    name: "Plantilla Restaurante",
    description: "Plantilla para restaurantes y servicios gastronómicos",
    category: "restaurant",
    components: [],
    createdAt: "2024-01-12",
    updatedAt: "2024-01-18",
    usage: 8,
    conversionRate: "9.2%",
    status: "active",
    isStarred: false,
    hasAI: false,
  },
  {
    id: "template-9",
    name: "Plantilla Menú Digital",
    description: "Plantilla especializada para menús digitales",
    category: "restaurant",
    components: [],
    createdAt: "2024-01-12",
    updatedAt: "2024-01-18",
    usage: 6,
    conversionRate: "8.7%",
    status: "active",
    isStarred: false,
    hasAI: false,
  },
];

export const useOrganizations = () => {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadOrganizations = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setOrganizations(mockOrganizations);
      } catch (err) {
        setError("Error al cargar las organizaciones");
      } finally {
        setLoading(false);
      }
    };

    loadOrganizations();
  }, []);

  const getOrganizationById = (id: string) => {
    return organizations.find((org) => org.id === id);
  };

  const getTemplatesByOrganization = (orgId: string) => {
    const org = getOrganizationById(orgId);
    if (!org) return [];

    const templateIds = org.pages
      .filter((page) => page.templateId)
      .map((page) => page.templateId!);

    return mockTemplates.filter((template) =>
      templateIds.includes(template.id)
    );
  };

  const assignTemplateToPage = (
    orgId: string,
    pageId: string,
    templateId: string
  ) => {
    setOrganizations((prev) =>
      prev.map((org) => {
        if (org.id === orgId) {
          return {
            ...org,
            pages: org.pages.map((page) => {
              if (page.id === pageId) {
                const template = mockTemplates.find((t) => t.id === templateId);
                return {
                  ...page,
                  templateId,
                  templateName: template?.name,
                  updatedAt: new Date().toISOString(),
                };
              }
              return page;
            }),
          };
        }
        return org;
      })
    );
  };

  const unassignTemplateFromPage = (orgId: string, pageId: string) => {
    setOrganizations((prev) =>
      prev.map((org) => {
        if (org.id === orgId) {
          return {
            ...org,
            pages: org.pages.map((page) => {
              if (page.id === pageId) {
                return {
                  ...page,
                  templateId: undefined,
                  templateName: undefined,
                  updatedAt: new Date().toISOString(),
                };
              }
              return page;
            }),
          };
        }
        return org;
      })
    );
  };

  return {
    organizations,
    loading,
    error,
    getOrganizationById,
    getTemplatesByOrganization,
    assignTemplateToPage,
    unassignTemplateFromPage,
  };
};
