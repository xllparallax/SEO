import React, { useState } from "react";

interface ScheduledContent {
  id: string;
  title: string;
  type: "landing-page" | "blog-post" | "banner";
  eventId: string;
  eventName: string;
  startDate: string;
  endDate: string;
  status: "scheduled" | "active" | "expired";
  content: {
    title: string;
    description: string;
    url: string;
  };
}

export function ContentScheduler() {
  const [scheduledContent, setScheduledContent] = useState<ScheduledContent[]>([
    {
      id: "1",
      title: "Landing Page Black Friday",
      type: "landing-page",
      eventId: "1",
      eventName: "Black Friday 2024",
      startDate: "2024-11-29T00:00:00Z",
      endDate: "2024-11-30T23:59:59Z",
      status: "scheduled",
      content: {
        title: "Black Friday - Hasta 70% OFF",
        description: "Las mejores ofertas del año en Black Friday",
        url: "/black-friday-2024",
      },
    },
    {
      id: "2",
      title: "Banner Promocional",
      type: "banner",
      eventId: "1",
      eventName: "Black Friday 2024",
      startDate: "2024-11-29T00:00:00Z",
      endDate: "2024-11-30T23:59:59Z",
      status: "scheduled",
      content: {
        title: "¡Black Friday ya está aquí!",
        description: "Descuentos increíbles en todos los productos",
        url: "/banner-black-friday",
      },
    },
  ]);

  const [showScheduler, setShowScheduler] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-yellow-100 text-yellow-800";
      case "active":
        return "bg-green-100 text-green-800";
      case "expired":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "landing-page":
        return "🌐";
      case "blog-post":
        return "📝";
      case "banner":
        return "🎯";
      default:
        return "📄";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Contenido Programado
        </h2>
        <button
          onClick={() => setShowScheduler(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          + Programar Contenido
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scheduledContent.map((content) => (
          <div
            key={content.id}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{getTypeIcon(content.type)}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {content.title}
                  </h3>
                  <p className="text-sm text-gray-500">{content.eventName}</p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  content.status
                )}`}
              >
                {content.status === "scheduled"
                  ? "Programado"
                  : content.status === "active"
                  ? "Activo"
                  : "Expirado"}
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="font-medium text-gray-900">
                  {content.content.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {content.content.description}
                </p>
              </div>

              <div className="text-sm text-gray-500">
                <div>
                  Inicio: {new Date(content.startDate).toLocaleString()}
                </div>
                <div>Fin: {new Date(content.endDate).toLocaleString()}</div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-100 text-blue-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-blue-200 transition-colors">
                  Editar
                </button>
                <button className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-200 transition-colors">
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
