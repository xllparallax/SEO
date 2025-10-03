import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Home,
  Tag,
  ShoppingBag,
  Edit,
  Eye,
  MoreVertical,
  BarChart3,
} from "lucide-react";
import { ContentService } from "../services/content";
import type { ResolvedContent } from "../types/content";
import ProductCard from "../components/ProductCard";
import HomePostCard from "../components/cards/HomePostCard";
import PostCard from "../components/cards/PostCard";
import BusinessCategoryCard from "../components/cards/BusinessCategoryCard";
import PostCategoryCard from "../components/cards/PostCategoryCard";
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

export default function ContentListNew() {
  const [pages, setPages] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"content" | "ecommerce">(
    "content"
  );

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      setLoading(true);

      // Mock data de keywords para mapear con las páginas
      const keywordMap: { [key: string]: { text: string; volume: number } } = {
        "keyword-recetas-001": { text: "recetas saludables", volume: 45000 },
        "keyword-moda-001": { text: "moda sostenible", volume: 18000 },
        "keyword-tecnologia-001": {
          text: "tecnología innovación",
          volume: 35000,
        },
        "keyword-saludables-001": {
          text: "desayunos saludables",
          volume: 32000,
        },
        "keyword-desayunos-001": { text: "desayunos rápidos", volume: 28000 },
        "keyword-platos-fuertes-001": {
          text: "platos principales",
          volume: 25000,
        },
        "keyword-bebidas-001": { text: "bebidas saludables", volume: 22000 },
        "keyword-pasta-001": { text: "pasta italiana", volume: 15000 },
        "keyword-smoothie-001": { text: "smoothie verde", volume: 12000 },
        "keyword-pancakes-001": { text: "pancakes americanos", volume: 16000 },
        "keyword-electrodomesticos-001": {
          text: "comprar electrodomésticos",
          volume: 38000,
        },
        "keyword-utensilios-001": { text: "utensilios cocina", volume: 29000 },
        "keyword-ingredientes-001": {
          text: "ingredientes premium",
          volume: 24000,
        },
        "keyword-fitness-001": { text: "equipo fitness", volume: 42000 },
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
          kpis: generateKpis(page.pageType),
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
        return <Tag className="h-4 w-4 text-white" />;
      case "product":
        return <ShoppingBag className="h-4 w-4 text-white" />;
      default:
        return <FileText className="h-4 w-4 text-white" />;
    }
  };

  const getRoute = (pageId: string, pageType: string): string => {
    switch (pageType) {
      case "home_post":
        return `/home-content/${pageId}`;
      case "post_category":
        return `/category/${pageId}`;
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

  const getItemCount = (page: ResolvedContent): number => {
    // Calcular número de elementos hijos basado en el tipo
    switch (page.pageType) {
      case "home_post":
        return 5; // Número de subcategorías
      case "post_category":
        return 3; // Número de posts
      case "business_category":
        return 2; // Número de subcategorías o productos
      default:
        return 0;
    }
  };

  const generateKpis = (pageType: string) => {
    // Generar KPIs mock basados en el tipo
    const baseViews = Math.floor(Math.random() * 5000) + 500;
    const baseCtr = Math.random() * 10 + 1;

    return {
      views: baseViews,
      clicks: Math.floor(baseViews * (baseCtr / 100)),
      ctr: Math.round(baseCtr * 10) / 10,
      engagement: pageType === "post" ? Math.random() * 20 + 5 : undefined,
      conversion: pageType === "product" ? Math.random() * 15 + 2 : undefined,
      ranking: Math.floor(Math.random() * 50) + 1,
      trend:
        Math.random() > 0.5 ? "up" : Math.random() > 0.5 ? "down" : "stable",
    };
  };

  // Función para renderizar la carta correcta según el tipo
  const renderCard = (page: any) => {
    switch (page.type) {
      case "home_post":
        return <HomePostCard key={page.id} page={page} />;
      case "post":
        return <PostCard key={page.id} page={page} />;
      case "business_category":
        return <BusinessCategoryCard key={page.id} page={page} />;
      case "post_category":
        return <PostCategoryCard key={page.id} page={page} />;
      default:
        return <ContentCard key={page.id} page={page} />;
    }
  };

  // Filtrar páginas por tipo
  const homePosts = pages.filter((page) => page.type === "home_post");
  const latestPosts = pages
    .filter((page) => page.type === "post")
    .sort((a, b) => {
      // Ordenar por fecha de modificación (más reciente primero)
      const dateA = new Date(a.lastModified || "2024-01-01");
      const dateB = new Date(b.lastModified || "2024-01-01");
      return dateB.getTime() - dateA.getTime();
    })
    .slice(0, 6);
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
          <p className="text-gray-500">Cargando contenido...</p>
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
                Gestión de Contenido
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Organiza y edita todos tus contenidos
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
          context="general"
          title="Analíticas de Gestión de Contenido"
          description="Rendimiento SEO general de todos los contenidos del sitio"
        />

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab("content")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "content"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Contenido
              </button>
              <button
                onClick={() => setActiveTab("ecommerce")}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === "ecommerce"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                E-commerce
              </button>
            </nav>
          </div>
        </div>

        {/* Content Tab */}
        {activeTab === "content" && (
          <div className="space-y-8">
            {/* Home Posts */}
            {homePosts.length > 0 && (
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Homes de Contenido
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Desde aquí puedes acceder a las categorías de posts
                  específicas
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {homePosts.map((page) => renderCard(page))}
                </div>
              </div>
            )}

            {/* Latest Posts */}
            {latestPosts.length > 0 && (
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Últimos Posts
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Los 6 posts más recientes
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {latestPosts.map((page) => renderCard(page))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* E-commerce Tab */}
        {activeTab === "ecommerce" && (
          <div className="space-y-8">
            {/* Business Categories */}
            {businessCategories.length > 0 && (
              <div>
                <h2 className="text-lg font-medium text-gray-900 mb-4">
                  Categorías de Negocio
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {businessCategories.map((page) => renderCard(page))}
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
        )}

        {pages.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay contenido
            </h3>
            <p className="text-gray-500">
              Comienza creando tu primer contenido.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente de tarjeta de contenido ultra simplificado
function ContentCard({ page }: { page: ContentPage }) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all duration-200 cursor-pointer group">
      <div className="p-6">
        {/* Header compacto */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
              {page.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {page.name}
              </h3>
            </div>
          </div>

          {/* Menu de tres puntos */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowDropdown(!showDropdown);
              }}
              className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors opacity-0 group-hover:opacity-100"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <div className="py-1">
                  <Link
                    to={page.route}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowDropdown(false)}
                  >
                    <Edit className="h-4 w-4 mr-3" />
                    Editar Contenido
                  </Link>

                  <Link
                    to={`/simulation/${page.id}`}
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowDropdown(false)}
                  >
                    <Eye className="h-4 w-4 mr-3" />
                    Vista Previa
                  </Link>

                  <Link
                    to="/analytics"
                    className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => setShowDropdown(false)}
                  >
                    <BarChart3 className="h-4 w-4 mr-3" />
                    Analíticas
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tags y keyword */}
        <div className="flex items-center space-x-2 mb-4 flex-wrap gap-1">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Contenido
          </span>
          {page.keywordText && (
            <div className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
              <Tag className="h-3 w-3 mr-1" />
              <span className="text-xs font-medium">{page.keywordText}</span>
              {page.keywordVolume && (
                <span className="ml-1 text-xs text-gray-500">
                  {page.keywordVolume >= 1000
                    ? (page.keywordVolume / 1000).toFixed(1) + "K"
                    : page.keywordVolume.toString()}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Métricas principales */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-gray-900">
              {page.kpis.views >= 1000
                ? (page.kpis.views / 1000).toFixed(1) + "K"
                : page.kpis.views.toString()}
            </div>
            <div className="text-xs text-gray-500">Views</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">
              {page.kpis.ctr}%
            </div>
            <div className="text-xs text-gray-500">CTR</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-purple-600">
              #{page.kpis.ranking}
            </div>
            <div className="text-xs text-gray-500">Ranking</div>
          </div>
        </div>

        {/* Fecha de modificación */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="text-xs text-gray-400 text-center">
            Modificado: {page.lastModified}
          </div>
        </div>
      </div>
    </div>
  );
}
