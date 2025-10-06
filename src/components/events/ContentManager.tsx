import React, { useState } from "react";

interface ContentItem {
  id: string;
  title: string;
  type:
    | "landing-page"
    | "blog-post"
    | "banner"
    | "email"
    | "social-media"
    | "video";
  status: "draft" | "scheduled" | "published" | "archived";
  eventId: string;
  eventName: string;
  author: string;
  createdAt: string;
  scheduledDate?: string;
  publishedDate?: string;
  views?: number;
  engagement?: number;
  priority: "high" | "medium" | "low";
  tags: string[];
  content: {
    title: string;
    description: string;
    url?: string;
    thumbnail?: string;
  };
}

interface ContentFilter {
  type: string;
  status: string;
  event: string;
  author: string;
  dateRange: string;
}

export function ContentManager() {
  const [activeView, setActiveView] = useState<"grid" | "list" | "timeline">(
    "grid"
  );
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(
    null
  );
  const [filters, setFilters] = useState<ContentFilter>({
    type: "all",
    status: "all",
    event: "all",
    author: "all",
    dateRange: "all",
  });

  const contentItems: ContentItem[] = [
    {
      id: "1",
      title: "Black Friday Landing Page",
      type: "landing-page",
      status: "scheduled",
      eventId: "1",
      eventName: "Black Friday 2024",
      author: "Ana García",
      createdAt: "2024-11-15",
      scheduledDate: "2024-11-29T00:00:00Z",
      priority: "high",
      tags: ["black-friday", "promocion", "landing"],
      content: {
        title: "Black Friday - Hasta 70% OFF",
        description: "Las mejores ofertas del año en Black Friday",
        url: "/black-friday-2024",
        thumbnail: "/thumbnails/black-friday.jpg",
      },
    },
    {
      id: "2",
      title: "Banner Promocional Cyber Monday",
      type: "banner",
      status: "published",
      eventId: "2",
      eventName: "Cyber Monday",
      author: "Carlos López",
      createdAt: "2024-12-01",
      publishedDate: "2024-12-02T00:00:00Z",
      views: 1250,
      engagement: 8.5,
      priority: "high",
      tags: ["cyber-monday", "banner", "promocion"],
      content: {
        title: "¡Cyber Monday ya está aquí!",
        description: "Descuentos increíbles en productos digitales",
        url: "/banner-cyber-monday",
      },
    },
    {
      id: "3",
      title: "Guía de Regalos Navideños",
      type: "blog-post",
      status: "draft",
      eventId: "3",
      eventName: "Navidad 2024",
      author: "María Rodríguez",
      createdAt: "2024-12-10",
      priority: "medium",
      tags: ["navidad", "regalos", "guia"],
      content: {
        title: "Los Mejores Regalos para esta Navidad",
        description: "Una guía completa con las mejores ideas de regalos",
        thumbnail: "/thumbnails/navidad-guia.jpg",
      },
    },
    {
      id: "4",
      title: "Email Campaign Black Friday",
      type: "email",
      status: "scheduled",
      eventId: "1",
      eventName: "Black Friday 2024",
      author: "Pedro Martín",
      createdAt: "2024-11-20",
      scheduledDate: "2024-11-28T09:00:00Z",
      priority: "high",
      tags: ["email", "black-friday", "marketing"],
      content: {
        title: "Black Friday - Últimas Horas",
        description: "No te pierdas las mejores ofertas del año",
      },
    },
    {
      id: "5",
      title: "Video Tutorial Producto",
      type: "video",
      status: "published",
      eventId: "4",
      eventName: "Lanzamiento iPhone 15",
      author: "Luis Fernández",
      createdAt: "2024-11-25",
      publishedDate: "2024-11-26T10:00:00Z",
      views: 3200,
      engagement: 12.3,
      priority: "medium",
      tags: ["video", "tutorial", "iphone"],
      content: {
        title: "Cómo usar las nuevas funciones del iPhone 15",
        description: "Tutorial completo de las nuevas características",
        thumbnail: "/thumbnails/iphone-tutorial.jpg",
      },
    },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "landing-page":
        return "🌐";
      case "blog-post":
        return "📝";
      case "banner":
        return "🎯";
      case "email":
        return "📧";
      case "social-media":
        return "📱";
      case "video":
        return "🎥";
      default:
        return "📄";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "draft":
        return "bg-gray-100 text-gray-800";
      case "scheduled":
        return "bg-yellow-100 text-yellow-800";
      case "published":
        return "bg-green-100 text-green-800";
      case "archived":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "draft":
        return "Borrador";
      case "scheduled":
        return "Programado";
      case "published":
        return "Publicado";
      case "archived":
        return "Archivado";
      default:
        return "Desconocido";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-500";
      case "medium":
        return "border-yellow-500";
      case "low":
        return "border-green-500";
      default:
        return "border-gray-300";
    }
  };

  const filteredContent = contentItems.filter((item) => {
    if (filters.type !== "all" && item.type !== filters.type) return false;
    if (filters.status !== "all" && item.status !== filters.status)
      return false;
    if (filters.event !== "all" && item.eventId !== filters.event) return false;
    if (filters.author !== "all" && item.author !== filters.author)
      return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Gestión de Contenido
          </h2>
          <p className="text-gray-600">
            Organiza y programa todo tu contenido para eventos
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            + Crear Contenido
          </button>
          <div className="flex items-center space-x-2">
            {[
              { value: "grid", icon: "⊞", label: "Cuadrícula" },
              { value: "list", icon: "☰", label: "Lista" },
              { value: "timeline", icon: "⏰", label: "Cronología" },
            ].map((view) => (
              <button
                key={view.value}
                onClick={() => setActiveView(view.value as any)}
                className={`p-2 rounded-md transition-colors ${
                  activeView === view.value
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
                title={view.label}
              >
                {view.icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo
            </label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos</option>
              <option value="landing-page">Landing Page</option>
              <option value="blog-post">Blog Post</option>
              <option value="banner">Banner</option>
              <option value="email">Email</option>
              <option value="social-media">Redes Sociales</option>
              <option value="video">Video</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Estado
            </label>
            <select
              value={filters.status}
              onChange={(e) =>
                setFilters({ ...filters, status: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos</option>
              <option value="draft">Borrador</option>
              <option value="scheduled">Programado</option>
              <option value="published">Publicado</option>
              <option value="archived">Archivado</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Evento
            </label>
            <select
              value={filters.event}
              onChange={(e) =>
                setFilters({ ...filters, event: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos</option>
              <option value="1">Black Friday 2024</option>
              <option value="2">Cyber Monday</option>
              <option value="3">Navidad 2024</option>
              <option value="4">Lanzamiento iPhone 15</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Autor
            </label>
            <select
              value={filters.author}
              onChange={(e) =>
                setFilters({ ...filters, author: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos</option>
              <option value="Ana García">Ana García</option>
              <option value="Carlos López">Carlos López</option>
              <option value="María Rodríguez">María Rodríguez</option>
              <option value="Pedro Martín">Pedro Martín</option>
              <option value="Luis Fernández">Luis Fernández</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rango de Fecha
            </label>
            <select
              value={filters.dateRange}
              onChange={(e) =>
                setFilters({ ...filters, dateRange: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todos</option>
              <option value="today">Hoy</option>
              <option value="week">Esta semana</option>
              <option value="month">Este mes</option>
              <option value="year">Este año</option>
            </select>
          </div>
        </div>
      </div>

      {/* Content Grid/List */}
      {activeView === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredContent.map((item) => (
            <div
              key={item.id}
              className={`bg-white rounded-lg shadow-sm border-2 transition-all cursor-pointer hover:shadow-md ${getPriorityColor(
                item.priority
              )}`}
              onClick={() => setSelectedContent(item)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getTypeIcon(item.type)}</span>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500">{item.eventName}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      item.status
                    )}`}
                  >
                    {getStatusLabel(item.status)}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">
                    {item.content.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                    {item.tags.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                        +{item.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Por {item.author}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>

                {item.views && (
                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    <span>👁️ {item.views} vistas</span>
                    {item.engagement && (
                      <span>💬 {item.engagement}% engagement</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeView === "list" && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contenido
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Evento
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Autor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredContent.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">
                          {getTypeIcon(item.type)}
                        </span>
                        <div>
                          <div className="font-medium text-gray-900">
                            {item.title}
                          </div>
                          <div className="text-sm text-gray-500">
                            {item.content.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 capitalize">
                      {item.type.replace("-", " ")}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {getStatusLabel(item.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {item.eventName}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {item.author}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        Editar
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Content Details Modal */}
      {selectedContent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">
                    {getTypeIcon(selectedContent.type)}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {selectedContent.title}
                    </h3>
                    <p className="text-gray-600">{selectedContent.eventName}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedContent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estado
                    </label>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        selectedContent.status
                      )}`}
                    >
                      {getStatusLabel(selectedContent.status)}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Prioridad
                    </label>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getPriorityColor(
                        selectedContent.priority
                      )
                        .replace("border-", "bg-")
                        .replace("-500", "-100")} ${getPriorityColor(
                        selectedContent.priority
                      )
                        .replace("border-", "text-")
                        .replace("-500", "-800")}`}
                    >
                      {selectedContent.priority === "high"
                        ? "Alta"
                        : selectedContent.priority === "medium"
                        ? "Media"
                        : "Baja"}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descripción
                  </label>
                  <p className="text-gray-900">
                    {selectedContent.content.description}
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedContent.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Autor
                    </label>
                    <p className="text-gray-900">{selectedContent.author}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fecha de creación
                    </label>
                    <p className="text-gray-900">
                      {new Date(selectedContent.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {selectedContent.scheduledDate && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fecha programada
                    </label>
                    <p className="text-gray-900">
                      {new Date(selectedContent.scheduledDate).toLocaleString()}
                    </p>
                  </div>
                )}

                {selectedContent.views && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Vistas
                      </label>
                      <p className="text-gray-900">
                        {selectedContent.views.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Engagement
                      </label>
                      <p className="text-gray-900">
                        {selectedContent.engagement}%
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex space-x-3 pt-6 border-t border-gray-200">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                    Editar
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
                    Duplicar
                  </button>
                  <button className="flex-1 bg-red-100 text-red-700 px-4 py-2 rounded-md hover:bg-red-200 transition-colors">
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
