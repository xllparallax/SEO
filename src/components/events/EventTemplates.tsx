import React, { useState } from "react";

interface EventTemplate {
  id: string;
  name: string;
  description: string;
  category: "seasonal" | "product" | "custom" | "holiday";
  type: string;
  duration: number; // in days
  checklist: string[];
  contentTypes: string[];
  teamRoles: string[];
  estimatedROI: number;
  difficulty: "easy" | "medium" | "hard";
  popularity: number;
  lastUsed?: string;
  usageCount: number;
}

interface TemplateCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export function EventTemplates() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<
    "popularity" | "name" | "lastUsed" | "difficulty"
  >("popularity");

  const categories: TemplateCategory[] = [
    {
      id: "all",
      name: "Todas",
      description: "Ver todas las plantillas",
      icon: "📋",
      color: "bg-gray-500",
    },
    {
      id: "seasonal",
      name: "Estacionales",
      description: "Eventos por temporada",
      icon: "🍂",
      color: "bg-orange-500",
    },
    {
      id: "product",
      name: "Productos",
      description: "Lanzamientos y promociones",
      icon: "🛍️",
      color: "bg-blue-500",
    },
    {
      id: "holiday",
      name: "Festivos",
      description: "Días festivos y celebraciones",
      icon: "🎉",
      color: "bg-purple-500",
    },
    {
      id: "custom",
      name: "Personalizadas",
      description: "Plantillas creadas por ti",
      icon: "⚙️",
      color: "bg-green-500",
    },
  ];

  const templates: EventTemplate[] = [
    {
      id: "1",
      name: "Black Friday Master",
      description:
        "Plantilla completa para Black Friday con checklist detallado y estrategias de contenido",
      category: "seasonal",
      type: "black-friday",
      duration: 2,
      checklist: [
        "Configurar landing page principal",
        "Crear banners promocionales",
        "Programar emails de marketing",
        "Preparar inventario",
        "Configurar tracking de conversiones",
        "Crear contenido para redes sociales",
        "Preparar soporte al cliente",
      ],
      contentTypes: [
        "Landing Page",
        "Email Marketing",
        "Banners",
        "Social Media",
        "Blog Posts",
      ],
      teamRoles: [
        "Marketing Manager",
        "Content Creator",
        "Designer",
        "Developer",
        "Analyst",
      ],
      estimatedROI: 350,
      difficulty: "hard",
      popularity: 95,
      lastUsed: "2024-11-15",
      usageCount: 12,
    },
    {
      id: "2",
      name: "Cyber Monday Express",
      description:
        "Plantilla rápida para Cyber Monday con enfoque en productos digitales",
      category: "seasonal",
      type: "cyber-monday",
      duration: 1,
      checklist: [
        "Actualizar precios de productos digitales",
        "Crear banner promocional",
        "Configurar descuentos automáticos",
        "Enviar notificación push",
      ],
      contentTypes: ["Banner", "Email", "Push Notification"],
      teamRoles: ["Marketing Manager", "Developer"],
      estimatedROI: 200,
      difficulty: "easy",
      popularity: 78,
      lastUsed: "2024-12-01",
      usageCount: 8,
    },
    {
      id: "3",
      name: "Lanzamiento de Producto",
      description:
        "Plantilla para lanzar nuevos productos con estrategia completa de marketing",
      category: "product",
      type: "product-launch",
      duration: 14,
      checklist: [
        "Crear página de producto",
        "Desarrollar estrategia de pre-lanzamiento",
        "Crear contenido educativo",
        "Configurar pre-orders",
        "Preparar materiales de marketing",
        "Entrenar equipo de ventas",
        "Configurar analytics",
      ],
      contentTypes: [
        "Product Page",
        "Blog Posts",
        "Videos",
        "Social Media",
        "Email Series",
      ],
      teamRoles: [
        "Product Manager",
        "Marketing Manager",
        "Content Creator",
        "Designer",
        "Sales Team",
      ],
      estimatedROI: 500,
      difficulty: "hard",
      popularity: 82,
      lastUsed: "2024-10-20",
      usageCount: 5,
    },
    {
      id: "4",
      name: "Día de la Madre",
      description:
        "Plantilla para eventos del Día de la Madre con enfoque emocional",
      category: "holiday",
      type: "mothers-day",
      duration: 7,
      checklist: [
        "Crear contenido emocional",
        "Seleccionar productos relevantes",
        "Configurar descuentos especiales",
        "Preparar regalos promocionales",
        "Crear campaña de email",
      ],
      contentTypes: [
        "Email Campaign",
        "Social Media",
        "Blog Posts",
        "Gift Guides",
      ],
      teamRoles: ["Content Creator", "Marketing Manager", "Designer"],
      estimatedROI: 180,
      difficulty: "medium",
      popularity: 65,
      lastUsed: "2024-05-10",
      usageCount: 3,
    },
    {
      id: "5",
      name: "Navidad Premium",
      description:
        "Plantilla completa para la temporada navideña con múltiples campañas",
      category: "holiday",
      type: "christmas",
      duration: 30,
      checklist: [
        "Crear calendario de adviento",
        "Desarrollar guías de regalos",
        "Configurar múltiples promociones",
        "Crear contenido festivo",
        "Preparar envíos express",
        "Configurar tracking de ventas",
      ],
      contentTypes: [
        "Landing Pages",
        "Email Series",
        "Social Media",
        "Blog Posts",
        "Gift Guides",
      ],
      teamRoles: [
        "Marketing Manager",
        "Content Creator",
        "Designer",
        "Operations",
        "Customer Service",
      ],
      estimatedROI: 400,
      difficulty: "hard",
      popularity: 88,
      lastUsed: "2023-12-01",
      usageCount: 2,
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "Fácil";
      case "medium":
        return "Medio";
      case "hard":
        return "Difícil";
      default:
        return "N/A";
    }
  };

  const filteredTemplates = templates
    .filter(
      (template) =>
        selectedCategory === "all" || template.category === selectedCategory
    )
    .filter(
      (template) =>
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "popularity":
          return b.popularity - a.popularity;
        case "name":
          return a.name.localeCompare(b.name);
        case "lastUsed":
          return (
            new Date(b.lastUsed || 0).getTime() -
            new Date(a.lastUsed || 0).getTime()
          );
        case "difficulty":
          return a.difficulty.localeCompare(b.difficulty);
        default:
          return 0;
      }
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Plantillas de Eventos
          </h2>
          <p className="text-gray-600">
            Plantillas predefinidas para acelerar la creación de eventos
          </p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + Crear Plantilla
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Buscar plantillas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex space-x-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <span>{category.icon}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Ordenar por:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="popularity">Popularidad</option>
              <option value="name">Nombre</option>
              <option value="lastUsed">Último uso</option>
              <option value="difficulty">Dificultad</option>
            </select>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {template.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {template.description}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(
                      template.difficulty
                    )}`}
                  >
                    {getDifficultyLabel(template.difficulty)}
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {template.duration}
                  </div>
                  <div className="text-xs text-gray-500">días</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {template.estimatedROI}%
                  </div>
                  <div className="text-xs text-gray-500">ROI estimado</div>
                </div>
              </div>

              {/* Content Types */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Tipos de contenido:
                </p>
                <div className="flex flex-wrap gap-1">
                  {template.contentTypes.slice(0, 3).map((type, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                    >
                      {type}
                    </span>
                  ))}
                  {template.contentTypes.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs">
                      +{template.contentTypes.length - 3}
                    </span>
                  )}
                </div>
              </div>

              {/* Team Roles */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Roles necesarios:
                </p>
                <div className="flex flex-wrap gap-1">
                  {template.teamRoles.slice(0, 2).map((role, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs"
                    >
                      {role}
                    </span>
                  ))}
                  {template.teamRoles.length > 2 && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs">
                      +{template.teamRoles.length - 2}
                    </span>
                  )}
                </div>
              </div>

              {/* Usage Stats */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>Usado {template.usageCount} veces</span>
                <span>Popularidad: {template.popularity}%</span>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
                  Usar Plantilla
                </button>
                <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                  👁️
                </button>
                <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors">
                  ⚙️
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No se encontraron plantillas
          </h3>
          <p className="text-gray-600 mb-4">
            Intenta ajustar los filtros de búsqueda
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Crear Nueva Plantilla
          </button>
        </div>
      )}
    </div>
  );
}
