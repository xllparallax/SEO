import React from "react";

interface EventCardProps {
  event: {
    id: string;
    name: string;
    type: string;
    startDate: string;
    endDate: string;
    status: "upcoming" | "active" | "completed";
    checklist: any[];
    content: {
      landingPages: number;
      blogPosts: number;
      banners: number;
    };
  };
  onEdit: () => void;
  onDelete: () => void;
  onSelect: () => void;
  isSelected: boolean;
}

export function EventCard({
  event,
  onEdit,
  onDelete,
  onSelect,
  isSelected,
}: EventCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-yellow-100 text-yellow-800";
      case "active":
        return "bg-green-100 text-green-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "black-friday":
        return "🛍️";
      case "cyber-monday":
        return "💻";
      case "mothers-day":
        return "🌹";
      default:
        return "📅";
    }
  };

  const completedTasks = event.checklist.filter(
    (task) => task.completed
  ).length;
  const totalTasks = event.checklist.length;
  const progressPercentage =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div
      className={`bg-white rounded-lg shadow-md border-2 transition-all cursor-pointer ${
        isSelected
          ? "border-blue-500 shadow-lg"
          : "border-gray-200 hover:border-gray-300"
      }`}
      onClick={onSelect}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{getTypeIcon(event.type)}</span>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {event.name}
              </h3>
              <p className="text-sm text-gray-500">
                {new Date(event.startDate).toLocaleDateString()} -{" "}
                {new Date(event.endDate).toLocaleDateString()}
              </p>
            </div>
          </div>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              event.status
            )}`}
          >
            {event.status === "upcoming"
              ? "Próximo"
              : event.status === "active"
              ? "Activo"
              : "Completado"}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Progreso</span>
            <span>
              {completedTasks}/{totalTasks} tareas
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Content Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {event.content.landingPages}
            </div>
            <div className="text-xs text-gray-500">Landing Pages</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {event.content.blogPosts}
            </div>
            <div className="text-xs text-gray-500">Blog Posts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {event.content.banners}
            </div>
            <div className="text-xs text-gray-500">Banners</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="flex-1 bg-gray-100 text-gray-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Editar
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="flex-1 bg-red-100 text-red-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-200 transition-colors"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}
