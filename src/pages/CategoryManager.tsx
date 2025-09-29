import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  Eye,
  Plus,
  Tag,
  FileText,
  Calendar,
  MoreVertical,
} from "lucide-react";

interface ContentPage {
  id: string;
  name: string;
  type: "category" | "product" | "post" | "business_category";
  description: string;
  icon: React.ReactNode;
  route: string;
  lastModified?: string;
  componentCount?: number;
  parentCategory?: string;
  itemCount?: number;
}

interface CategoryData {
  id: string;
  name: string;
  description: string;
  subcategories: ContentPage[];
  posts: ContentPage[];
  stats: {
    totalPosts: number;
    totalSubcategories: number;
    lastModified: string;
  };
}

// Componente para tarjetas con menú de tres puntos
function CategoryCard({
  item,
  type,
}: {
  item: ContentPage;
  type: "subcategory" | "post";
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
    <Link to={`/simulation/${item.id}`} className="block">
      <div className="bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 rounded-md">{item.icon}</div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {item.name}
                </h3>
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    type === "subcategory"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-purple-100 text-purple-800"
                  }`}
                >
                  {type === "subcategory" ? "Subcategoría" : "Post"}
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
                      to={item.route}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      onClick={() => setShowDropdown(false)}
                    >
                      <Edit className="h-4 w-4 mr-3" />
                      Editar
                    </Link>

                    <Link
                      to={`/simulation/${item.id}`}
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
            {item.description}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-2">
              <span>{item.componentCount} componentes</span>
              {item.itemCount !== undefined && (
                <span className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded">
                  {item.itemCount}
                </span>
              )}
            </div>
            {item.lastModified && <span>{item.lastModified}</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function CategoryManager() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (categoryId) {
      loadCategoryData(categoryId);
    }
  }, [categoryId]);

  const loadCategoryData = async (categoryId: string) => {
    try {
      setLoading(true);

      // Simular carga de datos de categoría
      // En el futuro, esto vendrá del backend
      const mockCategoryData: CategoryData = {
        id: categoryId,
        name: getCategoryName(categoryId),
        description: getCategoryDescription(categoryId),
        subcategories: getSubcategories(categoryId),
        posts: getPosts(categoryId),
        stats: {
          totalPosts: getPosts(categoryId).length,
          totalSubcategories: getSubcategories(categoryId).length,
          lastModified: "2024-01-15",
        },
      };

      setCategoryData(mockCategoryData);
    } catch (error) {
      console.error("Error loading category data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryName = (categoryId: string) => {
    const names: Record<string, string> = {
      // Homes de Contenido
      "recetas-home": "Mundo de Recetas",
      "moda-home": "Mundo de Moda",
      "tecnologia-home": "Mundo de Tecnología",
      // Homes de E-commerce
      "cocina-home": "Mundo de Cocina",
      "deportes-home": "Mundo de Deportes",
      "tecnologia-home-ecommerce": "Mundo de Tecnología",
      // Subcategorías de Contenido
      "recetas-saludables": "Recetas Saludables",
      "recetas-desayunos": "Recetas de Desayunos",
      "recetas-platos-fuertes": "Platos Fuertes",
      "recetas-bebidas": "Recetas de Bebidas",
    };
    return names[categoryId] || "Categoría";
  };

  const getCategoryDescription = (categoryId: string) => {
    const descriptions: Record<string, string> = {
      // Homes de Contenido
      "recetas-home":
        "Página principal con hero, categorías de recetas y recetas destacadas",
      "moda-home":
        "Página principal de moda con tendencias y categorías de ropa",
      "tecnologia-home":
        "Página principal de tecnología con reviews y categorías de gadgets",
      // Homes de E-commerce
      "cocina-home": "Página principal de productos de cocina y gastronomía",
      "deportes-home": "Página principal de productos deportivos y fitness",
      "tecnologia-home-ecommerce":
        "Página principal de productos tecnológicos y electrónicos",
      // Subcategorías de Contenido
      "recetas-saludables": "Categoría de recetas saludables y nutritivas",
      "recetas-desayunos": "Categoría de recetas para el desayuno",
      "recetas-platos-fuertes": "Categoría de platos principales y fuertes",
      "recetas-bebidas": "Categoría de bebidas y cócteles",
    };
    return descriptions[categoryId] || "Descripción de la categoría";
  };

  const getSubcategories = (categoryId: string): ContentPage[] => {
    const subcategoriesMap: Record<string, ContentPage[]> = {
      "recetas-home": [
        {
          id: "recetas-saludables",
          name: "Recetas Saludables",
          type: "category",
          description: "Categoría de recetas saludables y nutritivas",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-saludables",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 8,
        },
        {
          id: "recetas-desayunos",
          name: "Recetas de Desayunos",
          type: "category",
          description: "Categoría de recetas para el desayuno",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-desayunos",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 6,
        },
        {
          id: "recetas-platos-fuertes",
          name: "Platos Fuertes",
          type: "category",
          description: "Categoría de platos principales y fuertes",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-platos-fuertes",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 10,
        },
        {
          id: "recetas-bebidas",
          name: "Recetas de Bebidas",
          type: "category",
          description: "Categoría de bebidas y cócteles",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/recetas-bebidas",
          lastModified: "2024-01-11",
          componentCount: 4,
          itemCount: 5,
        },
      ],
      "moda-home": [
        {
          id: "moda-mujer",
          name: "Moda Mujer",
          type: "category",
          description: "Categoría de moda para mujer",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/moda-mujer",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 12,
        },
        {
          id: "moda-hombre",
          name: "Moda Hombre",
          type: "category",
          description: "Categoría de moda para hombre",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/moda-hombre",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 8,
        },
        {
          id: "moda-accesorios",
          name: "Accesorios",
          type: "category",
          description: "Categoría de accesorios de moda",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/moda-accesorios",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 4,
        },
      ],
      "tecnologia-home": [
        {
          id: "tecnologia-smartphones",
          name: "Smartphones",
          type: "category",
          description: "Categoría de teléfonos inteligentes",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/tecnologia-smartphones",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 6,
        },
        {
          id: "tecnologia-laptops",
          name: "Laptops",
          type: "category",
          description: "Categoría de computadoras portátiles",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/tecnologia-laptops",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 8,
        },
        {
          id: "tecnologia-gadgets",
          name: "Gadgets",
          type: "category",
          description: "Categoría de gadgets tecnológicos",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/tecnologia-gadgets",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 4,
        },
      ],
      // Homes de E-commerce
      "cocina-home": [
        {
          id: "electrodomesticos",
          name: "Electrodomésticos",
          type: "business_category",
          description: "Categoría de electrodomésticos de cocina",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/electrodomesticos",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 15,
        },
        {
          id: "utensilios-cocina",
          name: "Utensilios de Cocina",
          type: "business_category",
          description: "Categoría de utensilios y herramientas de cocina",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/utensilios-cocina",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 12,
        },
        {
          id: "ingredientes-premium",
          name: "Ingredientes Premium",
          type: "business_category",
          description: "Categoría de ingredientes gourmet y premium",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/ingredientes-premium",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 8,
        },
      ],
      "deportes-home": [
        {
          id: "fitness",
          name: "Fitness",
          type: "business_category",
          description: "Categoría de productos de fitness y gimnasio",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/fitness",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 10,
        },
        {
          id: "running",
          name: "Running",
          type: "business_category",
          description: "Categoría de productos para correr",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/running",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 8,
        },
        {
          id: "deportes-acuaticos",
          name: "Deportes Acuáticos",
          type: "business_category",
          description: "Categoría de productos para deportes acuáticos",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/deportes-acuaticos",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 10,
        },
      ],
      "tecnologia-home-ecommerce": [
        {
          id: "smartphones",
          name: "Smartphones",
          type: "business_category",
          description: "Categoría de teléfonos inteligentes",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/smartphones",
          lastModified: "2024-01-14",
          componentCount: 5,
          itemCount: 12,
        },
        {
          id: "laptops",
          name: "Laptops",
          type: "business_category",
          description: "Categoría de computadoras portátiles",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/laptops",
          lastModified: "2024-01-13",
          componentCount: 4,
          itemCount: 15,
        },
        {
          id: "gadgets",
          name: "Gadgets",
          type: "business_category",
          description: "Categoría de gadgets tecnológicos",
          icon: <Tag className="h-5 w-5" />,
          route: "/content/gadgets",
          lastModified: "2024-01-12",
          componentCount: 4,
          itemCount: 15,
        },
      ],
    };

    return subcategoriesMap[categoryId] || [];
  };

  const getPosts = (categoryId: string): ContentPage[] => {
    const allPosts: Record<string, ContentPage[]> = {
      "recetas-home": [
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
      ],
      "recetas-saludables": [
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
          id: "post-ensalada-quinoa",
          name: "Ensalada de Quinoa y Vegetales",
          type: "post",
          description: "Ensalada nutritiva y balanceada con quinoa",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-ensalada-quinoa",
          lastModified: "2024-01-07",
          componentCount: 3,
          parentCategory: "recetas-saludables",
        },
      ],
      "recetas-desayunos": [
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
        {
          id: "post-avocado-toast",
          name: "Avocado Toast Gourmet",
          type: "post",
          description: "Toast de aguacate con ingredientes premium",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-avocado-toast",
          lastModified: "2024-01-06",
          componentCount: 3,
          parentCategory: "recetas-desayunos",
        },
      ],
      "recetas-platos-fuertes": [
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
          id: "post-pollo-teriyaki",
          name: "Pollo Teriyaki Asiático",
          type: "post",
          description: "Pollo marinado con salsa teriyaki casera",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-pollo-teriyaki",
          lastModified: "2024-01-05",
          componentCount: 3,
          parentCategory: "recetas-platos-fuertes",
        },
      ],
      "recetas-bebidas": [
        {
          id: "post-smoothie-frutas",
          name: "Smoothie de Frutas Tropicales",
          type: "post",
          description: "Smoothie refrescante con frutas tropicales",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-smoothie-frutas",
          lastModified: "2024-01-04",
          componentCount: 3,
          parentCategory: "recetas-bebidas",
        },
        {
          id: "post-limonada-jengibre",
          name: "Limonada de Jengibre",
          type: "post",
          description: "Limonada refrescante con jengibre y menta",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/post-limonada-jengibre",
          lastModified: "2024-01-03",
          componentCount: 3,
          parentCategory: "recetas-bebidas",
        },
      ],
      // Homes de E-commerce - Productos
      "cocina-home": [
        {
          id: "producto-licuadora-vitamix",
          name: "Licuadora Vitamix Pro 750",
          type: "product",
          description: "Licuadora profesional de alta velocidad",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-licuadora-vitamix",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "electrodomesticos",
        },
        {
          id: "producto-sarten-antiadherente",
          name: "Sartén Antiadherente Cerámica",
          type: "product",
          description: "Sartén de cerámica antiadherente de 24cm",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-sarten-antiadherente",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "utensilios-cocina",
        },
        {
          id: "producto-aceite-oliva",
          name: "Aceite de Oliva Extra Virgen",
          type: "product",
          description: "Aceite de oliva premium de primera presión",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-aceite-oliva",
          lastModified: "2024-01-08",
          componentCount: 4,
          parentCategory: "ingredientes-premium",
        },
      ],
      "deportes-home": [
        {
          id: "producto-mancuernas",
          name: "Mancuernas Ajustables",
          type: "product",
          description: "Mancuernas ajustables de 5-25kg",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-mancuernas",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "fitness",
        },
        {
          id: "producto-tenis-running",
          name: "Tenis Running Nike Air Max",
          type: "product",
          description: "Tenis para running con tecnología Air Max",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-tenis-running",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "running",
        },
      ],
      "tecnologia-home-ecommerce": [
        {
          id: "producto-iphone-15",
          name: "iPhone 15 Pro Max",
          type: "product",
          description: "Smartphone Apple con chip A17 Pro",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-iphone-15",
          lastModified: "2024-01-10",
          componentCount: 4,
          parentCategory: "smartphones",
        },
        {
          id: "producto-macbook-pro",
          name: "MacBook Pro M3",
          type: "product",
          description: "Laptop Apple con chip M3 Pro",
          icon: <FileText className="h-5 w-5" />,
          route: "/content/producto-macbook-pro",
          lastModified: "2024-01-09",
          componentCount: 4,
          parentCategory: "laptops",
        },
      ],
    };
    return allPosts[categoryId] || [];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando categoría...</p>
        </div>
      </div>
    );
  }

  if (!categoryData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Categoría no encontrada
          </h2>
          <p className="text-gray-600 mb-4">
            La categoría solicitada no existe
          </p>
          <Link
            to="/content"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Volver al Listado
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Simplified */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Link
                  to="/content"
                  className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Volver</span>
                </Link>
                <div className="h-4 w-px bg-gray-300"></div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">
                    {categoryData.name}
                  </h1>
                  <p className="text-gray-500 text-sm">
                    {categoryData.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Link
                  to={`/simulation/${categoryId}`}
                  className="flex items-center space-x-2 px-3 py-2 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50"
                >
                  <Eye className="h-4 w-4" />
                  <span>Vista Previa</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats - Simplified */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Posts
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {categoryData.stats.totalPosts}
                </p>
              </div>
              <FileText className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Subcategorías
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {categoryData.stats.totalSubcategories}
                </p>
              </div>
              <Tag className="h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                  Última Mod.
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {categoryData.stats.lastModified}
                </p>
              </div>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Subcategorías */}
        {categoryData.subcategories.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-medium text-gray-900">
                Subcategorías
              </h2>
              <button className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700">
                <Plus className="h-4 w-4" />
                <span>Nueva</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categoryData.subcategories.map((subcategory) => (
                <CategoryCard
                  key={subcategory.id}
                  item={subcategory}
                  type="subcategory"
                />
              ))}
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-purple-600" />
                Posts de la Categoría
              </h2>
              <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                <Plus className="h-4 w-4" />
                <span>Nuevo Post</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Post
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoría Padre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Componentes
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Última Modificación
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categoryData.posts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                            {post.icon}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {post.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {post.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {post.parentCategory?.replace("-", " ") || "N/A"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {post.componentCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {post.lastModified}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <Link
                          to={post.route}
                          className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                        >
                          <Edit className="h-4 w-4" />
                          <span>Editar</span>
                        </Link>
                        <Link
                          to={`/simulation/${post.id}`}
                          className="text-gray-600 hover:text-gray-900 flex items-center space-x-1"
                        >
                          <Eye className="h-4 w-4" />
                          <span>Ver</span>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {categoryData.posts.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No hay posts en esta categoría
              </h3>
              <p className="text-gray-600 mb-4">
                Comienza creando tu primer post
              </p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Crear Primer Post
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
