import React, { useState } from "react";
import {
  Search,
  Bot,
  Tag,
  ChevronRight,
  Plus,
  LayoutGrid,
  Eye,
  Clock,
  Filter,
  ArrowUpDown,
  Edit,
  Trash2,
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

  // Vista de servicio mejorada (por ejemplo, Colecciones)
  const ServiceView = () => (
    <div className="max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-indigo-500 to-blue-600 rounded-xl px-8 py-8 mb-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold mb-2">{activeService?.title}</h1>
            <p className="text-indigo-100 max-w-2xl">
              Gestiona y optimiza tus {activeService?.title.toLowerCase()} para
              un mejor SEO.
            </p>
          </div>
          <button className="bg-white text-indigo-600 rounded-lg px-4 py-2 font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors">
            <Plus className="w-5 h-5" />
            <span>Nueva {activeService?.title.slice(0, -1).toLowerCase()}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">
              Total {activeService?.title}
            </h3>
            <div className="text-blue-500 bg-blue-50 p-2 rounded-lg">
              <LayoutGrid className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold mt-2">3</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-green-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">Publicadas</h3>
            <div className="text-green-500 bg-green-50 p-2 rounded-lg">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold mt-2">1</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-amber-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">Pendientes</h3>
            <div className="text-amber-500 bg-amber-50 p-2 rounded-lg">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold mt-2">2</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-purple-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">Impresiones</h3>
            <div className="text-purple-500 bg-purple-50 p-2 rounded-lg">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold mt-2">154</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-8">
        <div className="flex justify-between p-5 border-b border-gray-100">
          <div className="relative w-72">
            <input
              type="text"
              placeholder="Buscar colecciones..."
              className="w-full pl-10 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          </div>

          <div className="flex gap-2">
            <button className="px-3 py-2 text-sm flex items-center gap-1.5 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filtrar</span>
            </button>
            <button className="px-3 py-2 text-sm flex items-center gap-1.5 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <ArrowUpDown className="w-4 h-4" />
              <span>Ordenar</span>
            </button>
            <button className="px-3 py-2 text-sm flex items-center gap-1.5 text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <LayoutGrid className="w-4 h-4" />
              <span>Columnas</span>
            </button>
          </div>
        </div>

        <div className="border-b border-gray-100">
          <div className="flex">
            <button
              className={`px-4 py-3 text-sm font-medium ${activeTab === "todas" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-600 hover:text-gray-800"}`}
              onClick={() => setActiveTab("todas")}
            >
              Todas (3)
            </button>
            <button
              className={`px-4 py-3 text-sm font-medium ${activeTab === "publicadas" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-600 hover:text-gray-800"}`}
              onClick={() => setActiveTab("publicadas")}
            >
              Publicadas (1)
            </button>
            <button
              className={`px-4 py-3 text-sm font-medium ${activeTab === "pendientes" ? "text-indigo-600 border-b-2 border-indigo-600" : "text-gray-600 hover:text-gray-800"}`}
              onClick={() => setActiveTab("pendientes")}
            >
              Pendientes (2)
            </button>
          </div>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left py-4 px-6 font-medium text-gray-600">
                Nombre
              </th>
              <th className="text-left py-4 px-6 font-medium text-gray-600">
                Categoría
              </th>
              <th className="text-left py-4 px-6 font-medium text-gray-600">
                Estado
              </th>
              <th className="text-left py-4 px-6 font-medium text-gray-600">
                Actualización
              </th>
              <th className="text-left py-4 px-6 font-medium text-gray-600">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {collectionData.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="py-4 px-6 font-medium text-gray-800">
                  {item.nombre}
                </td>
                <td className="py-4 px-6 text-gray-600">
                  <div className="flex items-center gap-1">
                    {item.categoria.map((cat, index) => (
                      <React.Fragment key={index}>
                        {index > 0 && (
                          <ChevronRight className="w-3 h-3 text-gray-400" />
                        )}
                        <span>{cat}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                      item.estado === "Publicada"
                        ? "bg-green-50 text-green-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {item.estado}
                  </span>
                </td>
                <td className="py-4 px-6 text-gray-600">
                  {item.actualizacion}
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-5 flex items-center justify-between text-sm text-gray-600">
          <p>Mostrando 3 de 3</p>
          <div className="flex gap-2">
            <button
              className="px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              disabled
            >
              Anterior
            </button>
            <button
              className="px-3 py-1.5 border border-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
              disabled
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <DashboardView />
        {/* {activeView === "category" && activeCategory && <CategoryView />} */}
        {/* {activeView === "service" && activeService && <ServiceView />} */}
      </section>
    </>
  );
}

// import { ReactNode, useState } from "react";
// import {
//   LayoutGrid,
//   ClipboardCheck,
//   FileText,
//   PanelTop,
//   BookOpen,
//   Bot,
//   Tag,
//   Store,
//   LineChart,
//   Search,
//   Link as Ranking,
//   ChevronRight,
// } from "lucide-react";
// import { createFileRoute, Link, redirect } from "@tanstack/react-router";
// import { userQueryOptions } from "../../lib/api";
