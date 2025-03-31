import React, { useState } from "react";
import {
  Search,
  Bot,
  Tag,
  ChevronRight,
  // Plus,
  LayoutGrid,
  // Eye,
  // Clock,
  // Filter,
  // ArrowUpDown,
  // Edit,
  // Trash2,
  ClipboardCheck,
  FileText,
  PanelTop,
  BookOpen,
  Store,
  LineChart,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { userQueryOptions } from "../../lib/api";
import { redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/")({
  component: App,
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      throw redirect({ to: "/login" });
    }
  },
});

const categories = [
  {
    id: "seo",
    title: "SEO",
    description:
      "Optimiza tu contenido y mejora el posicionamiento de tu negocio en los buscadores.",
    icon: <Search className="w-5 h-5" />,
    color: "bg-blue-50 text-blue-600",
    services: [
      {
        id: "collections",
        title: "Colecciones",
        description:
          "Organiza y optimiza colecciones de productos para mejor visibilidad en buscadores.",
        icon: <LayoutGrid className="w-4 h-4" />,
      },
      {
        id: "recipes",
        title: "Recetas",
        description:
          "Estructura y optimiza recetas para destacar en resultados de búsqueda.",
        icon: <ClipboardCheck className="w-4 h-4" />,
      },
      {
        id: "enriched-content",
        title: "Contenido Enriquecido",
        description:
          "Mejora tu contenido con datos estructurados y elementos multimedia optimizados.",
        icon: <FileText className="w-4 h-4" />,
      },
      {
        id: "on-page",
        title: "SEO On Page",
        description:
          "Optimiza elementos internos de tu sitio web para mejorar rankings.",
        icon: <PanelTop className="w-4 h-4" />,
      },
      {
        id: "blogs",
        title: "Blogs",
        description: "Crea y optimiza artículos de blog con enfoque SEO.",
        icon: <BookOpen className="w-4 h-4" />,
      },
    ],
  },
  {
    id: "agents",
    title: "Agentes",
    description:
      "Automatiza la interacción con clientes con asistentes virtuales que responden en tiempo real.",
    icon: <Bot className="w-5 h-5" />,
    color: "bg-purple-50 text-purple-600",
    services: [
      {
        id: "restaurants",
        title: "Restaurantes",
        description:
          "Asistentes virtuales específicos para atención en restaurantes y gestión de reservas.",
        icon: <Store className="w-4 h-4" />,
      },
    ],
  },
  {
    id: "pricing",
    title: "Pricing",
    description:
      "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
    icon: <Tag className="w-5 h-5" />,
    color: "bg-amber-50 text-amber-600",
    services: [
      {
        id: "price-comparator",
        title: "Comparador de Precios",
        description:
          "Analiza y compara precios del mercado para optimizar tu estrategia comercial.",
        icon: <LineChart className="w-4 h-4" />,
      },
    ],
  },
];

function App() {
  // Estados para la navegación
  const [activeView, setActiveView] = useState("home"); // 'home', 'category', 'service'
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeService, setActiveService] = useState(null);
  const [activeTab, setActiveTab] = useState("todas");

  // Datos de las categorías

  // Datos recientes (simulados para la dashboard)
  const recentActivity = [
    {
      id: 1,
      title: "Colección de Televisores",
      type: "collections",
      category: "SEO",
      date: "Hace 2 horas",
      icon: <LayoutGrid className="w-4 h-4" />,
      color: "text-blue-500 bg-blue-50",
    },
    {
      id: 2,
      title: "Comparador de precios - Electrónica",
      type: "price-comparator",
      category: "Pricing",
      date: "Hace 1 día",
      icon: <LineChart className="w-4 h-4" />,
      color: "text-amber-500 bg-amber-50",
    },
    {
      id: 3,
      title: "Blog sobre marketing digital",
      type: "blogs",
      category: "SEO",
      date: "Hace 3 días",
      icon: <BookOpen className="w-4 h-4" />,
      color: "text-blue-500 bg-blue-50",
    },
  ];

  // Datos de ejemplo para la tabla de colecciones
  const collectionData = [
    {
      id: 1,
      nombre: "Televisores LG",
      categoria: ["Electrónica", "TV y Video", "Televisores"],
      estado: "Pendiente",
      actualizacion: "2025-03-13",
    },
    {
      id: 2,
      nombre: "Laptops Dell",
      categoria: ["Electrónica", "Computadoras", "Laptops"],
      estado: "Publicada",
      actualizacion: "2025-03-10",
    },
    {
      id: 3,
      nombre: "Smartphones Samsung",
      categoria: ["Electrónica", "Telefonía", "Celulares"],
      estado: "Pendiente",
      actualizacion: "2025-03-05",
    },
  ];

  // Funciones de navegación
  const goToCategory = (category) => {
    setActiveCategory(category);
    setActiveView("category");
  };

  const goToService = (service) => {
    setActiveService(service);
    setActiveView("service");
  };

  // Componente Header con diseño moderno

  // Sidebar dinámico que se adapta al contexto (global o servicio)

  // Vista del dashboard moderno
  const DashboardView = () => (
    <>
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-gradient-to-r from-indigo-500 to-blue-600 rounded-xl p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">
            ¡Bienvenido de nuevo, John!
          </h1>
          <p className="text-indigo-100 max-w-2xl mb-6">
            Administra tus automatizaciones de IA y potencia tu negocio. Accede
            rápidamente a tus herramientas favoritas.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-colors text-left"
                onClick={() => goToCategory(category)}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-white/20 rounded-lg p-2">
                    {React.cloneElement(category.icon, {
                      className: "w-4 h-4",
                    })}
                  </div>
                  <span className="font-medium">{category.title}</span>
                </div>
                <p className="text-xs text-indigo-100 line-clamp-2">
                  {category.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-5 border-b border-gray-100">
                <h2 className="font-semibold text-gray-800">
                  Actividad reciente
                </h2>
                <button className="text-indigo-600 text-sm font-medium hover:text-indigo-700">
                  Ver todas
                </button>
              </div>

              <div className="p-1">
                {recentActivity.map((activity, idx) => (
                  <div
                    key={activity.id}
                    className={`p-4 flex items-center hover:bg-gray-50 cursor-pointer ${idx !== recentActivity.length - 1 ? "border-b border-gray-100" : ""}`}
                  >
                    <div className={`p-2 rounded-lg ${activity.color} mr-4`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800">
                        {activity.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {activity.category} - {activity.type}
                      </p>
                    </div>
                    <div className="text-sm text-gray-500">{activity.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-6">
              <div className="p-5 border-b border-gray-100">
                <h2 className="font-semibold text-gray-800">Uso de créditos</h2>
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">Disponibles</span>
                  <span className="font-semibold text-gray-800">
                    120 créditos
                  </span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-2.5 mb-4">
                  <div
                    className="bg-indigo-600 h-2.5 rounded-full"
                    style={{ width: "25%" }}
                  ></div>
                </div>

                <button className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Recargar créditos
                </button>
              </div>
            </div>

            {/* <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="p-5 border-b border-gray-100">
                <h2 className="font-semibold text-gray-800">
                  Automatizaciones populares
                </h2>
              </div>

              <div className="p-5 space-y-4">
                {categories.flatMap((category) =>
                  category.services.slice(0, 1).map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        setActiveCategory(category);
                        goToService(service);
                      }}
                    >
                      <div className={`p-2 rounded-lg ${category.color} mr-3`}>
                        {React.cloneElement(service.icon, {
                          className: "w-4 h-4",
                        })}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-800">
                          {service.title}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {category.title}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );

  // Vista de categoría con diseño actualizado
  const CategoryView = () => (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {activeCategory?.title}
          </h1>
          <p className="text-gray-600">{activeCategory?.description}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeCategory?.services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
            onClick={() => goToService(service)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-lg ${activeCategory.color}`}>
                {React.cloneElement(service.icon, { className: "w-5 h-5" })}
              </div>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{service.description}</p>
            <button className="flex items-center justify-end w-full text-indigo-600 font-medium text-sm gap-1 mt-2 group">
              <span>Usar</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <section className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <DashboardView />
      </section>
    </div>
  );
}
