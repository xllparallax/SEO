import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Home, Tag, ShoppingBag, BarChart3 } from "lucide-react";
import { ContentService } from "../services/content";
import type { ResolvedContent } from "../types/content";
import ProductCard from "../components/ProductCard";
import BusinessCategoryCard from "../components/cards/BusinessCategoryCard";
import ContentAnalyticsPanel from "../components/analytics/ContentAnalyticsPanel";

interface ContentPage {
  id: string;
  name: string;
  type:
    | "product"
    | "post"
    | "home_post"
    | "post_category"
    | "business_category";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string;
  itemCount?: number;
  isMainHome?: boolean;
  keywordId?: string;
  keywordText?: string;
  keywordVolume?: number;
  organizationId?: string;
  kpis: {
    views: number;
    clicks: number;
    ctr: number;
    engagement?: number;
    conversion?: number;
    ranking?: number;
    trend?: string;
  };
}

export default function Ecommerce() {
  const [pages, setPages] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      setLoading(true);

      // Mapeo de keywords para simular datos
      const keywordMap: Record<string, { text: string; volume: number }> = {
        "keyword-recetas-001": { text: "recetas saludables", volume: 120000 },
        "keyword-fitness-001": { text: "rutinas fitness", volume: 85000 },
        "keyword-tech-001": { text: "tecnología 2024", volume: 95000 },
        "keyword-running-001": { text: "equipamiento running", volume: 36000 },
        "keyword-smartphones-001": { text: "smartphone 2024", volume: 85000 },
        "keyword-laptops-001": { text: "laptop gaming", volume: 55000 },
      };

      // Obtener todas las páginas
      const allPages = await ContentService.getPagesWithContent();

      const contentPages: ContentPage[] = allPages.map((page) => {
        const keywordInfo = page.keywordId ? keywordMap[page.keywordId] : null;

        return {
          id: page.pageId,
          name: page.metadata?.name || "Sin nombre",
          type: page.pageType,
          description: page.metadata?.description || "Sin descripción",
          icon: getIcon(page.pageType),
          route: getRoute(page.pageId, page.pageType),
          lastModified: page.metadata?.updatedAt
            ? new Date(page.metadata.updatedAt).toLocaleDateString()
            : "N/A",
          componentCount: Object.keys(page.resolvedData).length,
          parentCategory: page.metadata?.parentId,
          itemCount: getItemCount(page),
          isMainHome: page.metadata?.parentId === null,
          keywordId: page.keywordId,
          keywordText: keywordInfo?.text,
          keywordVolume: keywordInfo?.volume,
          organizationId: page.organizationId,
          kpis: generateKpis(),
        };
      });

      setPages(contentPages);
    } catch (error) {
      console.error("Error loading pages:", error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "home_post":
        return <Home className="h-4 w-4 text-white" />;
      case "post_category":
        return <FileText className="h-4 w-4 text-white" />;
      case "post":
        return <FileText className="h-4 w-4 text-white" />;
      case "business_category":
        return <ShoppingBag className="h-4 w-4 text-white" />;
      case "product":
        return <Tag className="h-4 w-4 text-white" />;
      default:
        return <FileText className="h-4 w-4 text-white" />;
    }
  };

  const getRoute = (pageId: string, pageType: string) => {
    switch (pageType) {
      case "home_post":
        return `/home-content/${pageId}`;
      case "post_category":
        return `/category-content/${pageId}`;
      case "business_category":
        return `/category-view/${pageId}`;
      case "product":
        return `/content/products/${pageId}`;
      case "post":
        return `/content/posts/${pageId}`;
      default:
        return `/content/${pageId}`;
    }
  };

  const getItemCount = (page: ResolvedContent) => {
    // Simular conteo de items basado en el tipo de página
    switch (page.pageType) {
      case "home_post":
        return Math.floor(Math.random() * 20) + 5;
      case "post_category":
        return Math.floor(Math.random() * 15) + 3;
      case "business_category":
        return Math.floor(Math.random() * 50) + 10;
      case "product":
        return 1;
      case "post":
        return 1;
      default:
        return 0;
    }
  };

  const generateKpis = () => {
    return {
      views: Math.floor(Math.random() * 10000) + 1000,
      clicks: Math.floor(Math.random() * 1000) + 100,
      ctr: Math.random() * 5 + 1,
      engagement: Math.random() * 100,
      conversion: Math.random() * 10,
      ranking: Math.floor(Math.random() * 50) + 1,
      trend:
        Math.random() > 0.5 ? "up" : Math.random() > 0.5 ? "down" : "stable",
    };
  };

  // Filtrar páginas por tipo de e-commerce
  const businessCategories = pages.filter(
    (page) => page.type === "business_category"
  );
  const products = pages
    .filter((page) => page.type === "product")
    .sort(
      (a, b) => b.kpis.views + b.kpis.clicks - (a.kpis.views + a.kpis.clicks)
    )
    .slice(0, 3);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p className="text-gray-500">Cargando contenido de e-commerce...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                Gestión de E-commerce
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Organiza y edita categorías de negocio y productos
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                to="/analytics"
                className="flex items-center px-3 py-2 text-sm text-gray-600 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Analíticas
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Panel de Analíticas Contextuales */}
        <ContentAnalyticsPanel
          context="business_category"
          title="Analíticas de E-commerce"
          description="Rendimiento SEO de categorías de negocio y productos"
        />

        {/* Contenido de E-commerce */}
        <div className="space-y-8">
          {/* Business Categories */}
          {businessCategories.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Categorías de Negocio
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {businessCategories.map((page) => (
                  <BusinessCategoryCard key={page.id} page={page} />
                ))}
              </div>
            </div>
          )}

          {/* Products */}
          {products.length > 0 && (
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">
                Productos{" "}
                <span className="text-sm font-normal text-gray-500">
                  (Top 3 por performance)
                </span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((page) => (
                  <ProductCard key={page.id} product={page as any} />
                ))}
              </div>
            </div>
          )}
        </div>

        {pages.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay contenido de e-commerce
            </h3>
            <p className="text-gray-500">
              Comienza creando tu primera categoría de negocio.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
