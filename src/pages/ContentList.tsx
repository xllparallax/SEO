import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Home,
  Tag,
  ShoppingBag,
  Building,
  Edit,
  Eye,
  Play,
  Settings,
  MoreVertical,
} from "lucide-react";
import { ContentService } from "../services/content";

interface ContentPage {
  id: string;
  name: string;
  type: "category" | "product" | "post" | "business_category";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string; // Para mostrar jerarquía
  itemCount?: number; // Cantidad de elementos dentro de esta categoría
  isMainHome?: boolean; // Identificador para homes principales
}

export default function ContentList() {
  const [pages, setPages] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string>("content");

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = async () => {
    try {
      setLoading(true);

      // Obtener páginas con contenido
      await ContentService.getPagesWithContent();

      // Mapear a la estructura de ContentPage organizada por tipo
      const mappedPages: ContentPage[] = [
        // HOMES DE POSTS (Solo los principales)
        {
          id: "recetas-home",
          name: "Mundo de Recetas",
          type: "category",
          description: "Home principal de recetas con todas las categorías",
          icon: <Home className="h-5 w-5" />,
          route: "/content/recetas-home",
          lastModified: "2024-01-15",
          componentCount: 6,
          itemCount: 29, // Total de posts en todas las subcategorías
          isMainHome: true, // Identificador para homes principales
        },
        {
          id: "moda-home",
          name: "Mundo de Moda",
          type: "category",
          description: "Home principal de moda y tendencias",
          icon: <Home className="h-5 w-5" />,
          route: "/content/moda-home",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 24,
          isMainHome: true,
        },
        {
          id: "tecnologia-home",
          name: "Mundo de Tecnología",
          type: "category",
          description: "Home principal de tecnología e innovación",
          icon: <Home className="h-5 w-5" />,
          route: "/content/tecnologia-home",
          lastModified: "2024-01-13",
          componentCount: 5,
          itemCount: 18,
          isMainHome: true,
        },

        // POSTS INDIVIDUALES (Individual Posts) - Solo para referencia
        {
          id: "post-pasta-carbonara",
          name: "Pasta Carbonara Tradicional",
          type: "post",
          description: "Receta tradicional italiana de pasta carbonara",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pasta-carbonara",
          lastModified: "2024-01-10",
          componentCount: 3,
          parentCategory: "recetas-platos-fuertes",
        },
        {
          id: "post-smoothie-verde",
          name: "Smoothie Verde Energético",
          type: "post",
          description: "Smoothie saludable con espinacas y frutas",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-smoothie-verde",
          lastModified: "2024-01-09",
          componentCount: 3,
          parentCategory: "recetas-saludables",
        },
        {
          id: "post-pancakes-americanos",
          name: "Pancakes Americanos Perfectos",
          type: "post",
          description: "Cómo hacer pancakes esponjosos estilo americano",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pancakes-americanos",
          lastModified: "2024-01-08",
          componentCount: 3,
          parentCategory: "recetas-desayunos",
        },

        // PRODUCTOS (Individual Products)
        {
          id: "producto-licuadora-vitamix",
          name: "Licuadora Vitamix Pro 750",
          type: "product",
          description: "Licuadora profesional de alta velocidad",
          icon: <ShoppingBag className="h-5 w-5" />,
          route: "/content/producto-licuadora-vitamix",
          lastModified: "2024-01-07",
          componentCount: 4,
          parentCategory: "categoria-electrodomesticos",
        },
        {
          id: "producto-sarten-antiadherente",
          name: "Sartén Antiadherente Cerámica",
          type: "product",
          description: "Sartén de cerámica antiadherente de 24cm",
          icon: <ShoppingBag className="h-5 w-5" />,
          route: "/content/producto-sarten-antiadherente",
          lastModified: "2024-01-06",
          componentCount: 4,
        },

        // HOMES DE E-COMMERCE (Solo los principales)
        {
          id: "cocina-home",
          name: "Mundo de Cocina",
          type: "business_category",
          description: "Home principal de productos de cocina y gastronomía",
          icon: <Building className="h-5 w-5" />,
          route: "/content/cocina-home",
          lastModified: "2024-01-05",
          componentCount: 5,
          itemCount: 35, // Total de productos en todas las subcategorías
          isMainHome: true,
        },
        {
          id: "deportes-home",
          name: "Mundo de Deportes",
          type: "business_category",
          description: "Home principal de productos deportivos y fitness",
          icon: <Building className="h-5 w-5" />,
          route: "/content/deportes-home",
          lastModified: "2024-01-04",
          componentCount: 5,
          itemCount: 28,
          isMainHome: true,
        },
        {
          id: "tecnologia-home-ecommerce",
          name: "Mundo de Tecnología",
          type: "business_category",
          description:
            "Home principal de productos tecnológicos y electrónicos",
          icon: <Building className="h-5 w-5" />,
          route: "/content/tecnologia-home-ecommerce",
          lastModified: "2024-01-03",
          componentCount: 5,
          itemCount: 42,
          isMainHome: true,
        },
      ];

      setPages(mappedPages);
    } catch (error) {
      console.error("Error loading pages:", error);
    } finally {
      setLoading(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "category":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "product":
        return "bg-green-100 text-green-800 border-green-200";
      case "post":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "business_category":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "category":
        return "Categoría";
      case "product":
        return "Producto";
      case "post":
        return "Post";
      case "business_category":
        return "Negocio";
      default:
        return "Otro";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando páginas de contenido...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Gestión de Contenido
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Administra el contenido de todas las páginas
              </p>
            </div>
          </div>
        </div>

        {/* Stats - Simplified */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Total
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {pages.length}
                </p>
              </div>
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Contenido
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "category" && p.isMainHome) ||
                        p.type === "post"
                    ).length
                  }
                </p>
              </div>
              <Tag className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  E-commerce
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "business_category" && p.isMainHome) ||
                        p.type === "product"
                    ).length
                  }
                </p>
              </div>
              <ShoppingBag className="h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Activos
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {
                    pages.filter(
                      (p) =>
                        p.lastModified &&
                        new Date(p.lastModified) > new Date("2024-01-01")
                    ).length
                  }
                </p>
              </div>
              <Building className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab("content")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === "content"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <FileText className="h-4 w-4" />
                <span>Contenido</span>
                <span className="bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "category" && p.isMainHome) ||
                        p.type === "post"
                    ).length
                  }
                </span>
              </button>

              <button
                onClick={() => setActiveTab("ecommerce")}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === "ecommerce"
                    ? "border-green-500 text-green-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>E-commerce</span>
                <span className="bg-gray-100 text-gray-900 py-0.5 px-2 rounded-full text-xs">
                  {
                    pages.filter(
                      (p) =>
                        (p.type === "business_category" && p.isMainHome) ||
                        p.type === "product"
                    ).length
                  }
                </span>
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "content" && (
              <div className="space-y-8">
                {/* Sección: Homes de Posts */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Home className="h-5 w-5 mr-2 text-blue-600" />
                    Homes de Contenido
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Accede a los homes principales de cada dominio de contenido
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter(
                        (page) => page.type === "category" && page.isMainHome
                      )
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={page}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>

                {/* Sección: Posts Individuales (Opcional - para referencia) */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-purple-600" />
                    Posts Individuales
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Posts individuales para edición directa
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter((page) => page.type === "post")
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={page}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ecommerce" && (
              <div className="space-y-8">
                {/* Sección: Homes de E-commerce */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Building className="h-5 w-5 mr-2 text-orange-600" />
                    Homes de E-commerce
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Accede a los homes principales de cada dominio de productos
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter(
                        (page) =>
                          page.type === "business_category" && page.isMainHome
                      )
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={page}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>

                {/* Sección: Productos (Opcional - para referencia) */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <ShoppingBag className="h-5 w-5 mr-2 text-green-600" />
                    Productos
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Productos individuales para edición directa
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pages
                      .filter((page) => page.type === "product")
                      .map((page) => (
                        <PageCard
                          key={page.id}
                          page={page}
                          getTypeColor={getTypeColor}
                          getTypeLabel={getTypeLabel}
                        />
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* Empty State for Tab */}
            {((activeTab === "content" &&
              pages.filter(
                (p) =>
                  (p.type === "category" && p.isMainHome) || p.type === "post"
              ).length === 0) ||
              (activeTab === "ecommerce" &&
                pages.filter(
                  (p) =>
                    (p.type === "business_category" && p.isMainHome) ||
                    p.type === "product"
                ).length === 0)) && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">
                  {activeTab === "content" && "📝"}
                  {activeTab === "ecommerce" && "🛍️"}
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No hay {activeTab === "content" ? "contenido" : "e-commerce"}{" "}
                  disponible
                </h3>
                <p className="text-gray-600">
                  Comienza creando tu primer elemento
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Empty State */}
        {pages.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay páginas de contenido
            </h3>
            <p className="text-gray-600 mb-6">
              Comienza creando tu primera página de contenido
            </p>
            <button
              onClick={loadPages}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Recargar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente para renderizar cada tarjeta de página - Minimalist
function PageCard({
  page,
  getTypeColor,
  getTypeLabel,
}: {
  page: ContentPage;
  getTypeColor: (type: string) => string;
  getTypeLabel: (type: string) => string;
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Cerrar dropdown al hacer clic fuera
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
    <Link to="/category/recetas-home" className="block">
      <div className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 rounded-md">{page.icon}</div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {page.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getTypeColor(
                    page.type
                  )}`}
                >
                  {getTypeLabel(page.type)}
                </span>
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
                className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >
                <MoreVertical className="h-4 w-4" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-1 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                  <div className="py-1">
                    <Link
                      to={page.route}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Edit className="h-4 w-4 mr-3" />
                      Editar Contenido
                    </Link>

                    {page.type === "category" && (
                      <Link
                        to={`/category/${page.id}`}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Settings className="h-4 w-4 mr-3" />
                        Gestionar
                      </Link>
                    )}

                    <Link
                      to={`/simulation/${page.id}`}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Eye className="h-4 w-4 mr-3" />
                      Vista Previa
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-xs mb-3 line-clamp-2">
            {page.description}
          </p>

          {/* Stats - Simplified */}
          <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              {page.componentCount !== undefined && (
                <span>{page.componentCount} componentes</span>
              )}
              {page.itemCount !== undefined && (
                <span className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                  {page.itemCount}
                </span>
              )}
            </div>
            {page.lastModified && <span>{page.lastModified}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}
