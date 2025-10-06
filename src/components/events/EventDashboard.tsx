import React, { useState } from "react";

interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: string;
  color: string;
}

interface Event {
  id: string;
  name: string;
  type: string;
  status: "upcoming" | "active" | "completed";
  startDate: string;
  endDate: string;
  progress: number;
  team: string[];
  priority: "high" | "medium" | "low";
}

interface RecentActivity {
  id: string;
  type:
    | "event_created"
    | "task_completed"
    | "content_published"
    | "team_assigned";
  message: string;
  timestamp: string;
  user: string;
  eventName?: string;
}

export function EventDashboard() {
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "90d" | "1y">(
    "30d"
  );

  const metrics: MetricCard[] = [
    {
      title: "Eventos Activos",
      value: "12",
      change: "+3 esta semana",
      changeType: "positive",
      icon: "📅",
      color: "blue",
    },
    {
      title: "Contenido Programado",
      value: "47",
      change: "+12% vs mes anterior",
      changeType: "positive",
      icon: "📝",
      color: "green",
    },
    {
      title: "Tareas Completadas",
      value: "89%",
      change: "+5% esta semana",
      changeType: "positive",
      icon: "✅",
      color: "emerald",
    },
    {
      title: "ROI Promedio",
      value: "340%",
      change: "+23% vs mes anterior",
      changeType: "positive",
      icon: "💰",
      color: "yellow",
    },
  ];

  const upcomingEvents: Event[] = [
    {
      id: "1",
      name: "Black Friday 2024",
      type: "black-friday",
      status: "upcoming",
      startDate: "2024-11-29",
      endDate: "2024-11-30",
      progress: 75,
      team: ["Ana García", "Carlos López", "María Rodríguez"],
      priority: "high",
    },
    {
      id: "2",
      name: "Cyber Monday",
      type: "cyber-monday",
      status: "upcoming",
      startDate: "2024-12-02",
      endDate: "2024-12-02",
      progress: 45,
      team: ["Ana García", "Pedro Martín"],
      priority: "high",
    },
    {
      id: "3",
      name: "Navidad 2024",
      type: "christmas",
      status: "upcoming",
      startDate: "2024-12-20",
      endDate: "2024-12-25",
      progress: 20,
      team: ["María Rodríguez", "Luis Fernández"],
      priority: "medium",
    },
  ];

  const recentActivity: RecentActivity[] = [
    {
      id: "1",
      type: "event_created",
      message: "Nuevo evento creado",
      timestamp: "hace 2 horas",
      user: "Ana García",
      eventName: "Black Friday 2024",
    },
    {
      id: "2",
      type: "task_completed",
      message: "Tarea completada",
      timestamp: "hace 4 horas",
      user: "Carlos López",
      eventName: "Cyber Monday",
    },
    {
      id: "3",
      type: "content_published",
      message: "Contenido publicado",
      timestamp: "hace 6 horas",
      user: "María Rodríguez",
      eventName: "Navidad 2024",
    },
    {
      id: "4",
      type: "team_assigned",
      message: "Miembro asignado al equipo",
      timestamp: "hace 1 día",
      user: "Pedro Martín",
      eventName: "Black Friday 2024",
    },
  ];

  const getMetricColor = (color: string) => {
    const colors = {
      blue: "bg-blue-500",
      green: "bg-green-500",
      emerald: "bg-emerald-500",
      yellow: "bg-yellow-500",
    };
    return colors[color as keyof typeof colors] || "bg-gray-500";
  };

  const getChangeColor = (type: string) => {
    switch (type) {
      case "positive":
        return "text-green-600";
      case "negative":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "event_created":
        return "🎉";
      case "task_completed":
        return "✅";
      case "content_published":
        return "📝";
      case "team_assigned":
        return "👥";
      default:
        return "📋";
    }
  };

  return (
    <div className="space-y-6">
      {/* Time Range Selector */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Dashboard de Eventos
        </h2>
        <div className="flex space-x-2">
          {[
            { value: "7d", label: "7 días" },
            { value: "30d", label: "30 días" },
            { value: "90d", label: "90 días" },
            { value: "1y", label: "1 año" },
          ].map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value as any)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                timeRange === range.value
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {metric.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {metric.value}
                </p>
                <p
                  className={`text-sm mt-1 ${getChangeColor(
                    metric.changeType
                  )}`}
                >
                  {metric.change}
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-lg ${getMetricColor(
                  metric.color
                )} flex items-center justify-center`}
              >
                <span className="text-2xl">{metric.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Próximos Eventos
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-medium text-gray-900">
                        {event.name}
                      </h4>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                          event.priority
                        )}`}
                      >
                        {event.priority === "high"
                          ? "Alta"
                          : event.priority === "medium"
                          ? "Media"
                          : "Baja"}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>
                        {new Date(event.startDate).toLocaleDateString()}
                      </span>
                      <span>•</span>
                      <span>{event.team.length} miembros</span>
                    </div>
                    <div className="mt-2">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progreso</span>
                        <span>{event.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${event.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <button className="ml-4 text-gray-400 hover:text-gray-600">
                    →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Actividad Reciente
            </h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">
                      {getActivityIcon(activity.type)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span>{" "}
                      {activity.message}
                      {activity.eventName && (
                        <span className="text-blue-600">
                          {" "}
                          en {activity.eventName}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {activity.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                Ver toda la actividad →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Acciones Rápidas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <span className="text-2xl">📅</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Crear Evento</p>
              <p className="text-sm text-gray-600">Nuevo evento comercial</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <span className="text-2xl">📝</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Programar Contenido</p>
              <p className="text-sm text-gray-600">Contenido automático</p>
            </div>
          </button>
          <button className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <span className="text-2xl">👥</span>
            <div className="text-left">
              <p className="font-medium text-gray-900">Asignar Equipo</p>
              <p className="text-sm text-gray-600">Gestionar colaboradores</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
