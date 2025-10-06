import React, { useState } from "react";

interface CalendarEvent {
  id: string;
  name: string;
  type:
    | "black-friday"
    | "cyber-monday"
    | "mothers-day"
    | "christmas"
    | "custom";
  startDate: string;
  endDate: string;
  status: "upcoming" | "active" | "completed";
  priority: "high" | "medium" | "low";
  team: string[];
  progress: number;
  color: string;
}

interface CalendarDay {
  date: Date;
  events: CalendarEvent[];
  isCurrentMonth: boolean;
  isToday: boolean;
}

export function EventCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"month" | "week" | "day">("month");
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(
    null
  );

  const events: CalendarEvent[] = [
    {
      id: "1",
      name: "Black Friday 2024",
      type: "black-friday",
      startDate: "2024-11-29",
      endDate: "2024-11-30",
      status: "upcoming",
      priority: "high",
      team: ["Ana García", "Carlos López"],
      progress: 75,
      color: "bg-red-500",
    },
    {
      id: "2",
      name: "Cyber Monday",
      type: "cyber-monday",
      startDate: "2024-12-02",
      endDate: "2024-12-02",
      status: "upcoming",
      priority: "high",
      team: ["Ana García", "Pedro Martín"],
      progress: 45,
      color: "bg-blue-500",
    },
    {
      id: "3",
      name: "Navidad 2024",
      type: "christmas",
      startDate: "2024-12-20",
      endDate: "2024-12-25",
      status: "upcoming",
      priority: "medium",
      team: ["María Rodríguez", "Luis Fernández"],
      progress: 20,
      color: "bg-green-500",
    },
    {
      id: "4",
      name: "Día de la Madre",
      type: "mothers-day",
      startDate: "2024-05-12",
      endDate: "2024-05-12",
      status: "completed",
      priority: "medium",
      team: ["Ana García", "María Rodríguez"],
      progress: 100,
      color: "bg-pink-500",
    },
  ];

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "black-friday":
        return "🛍️";
      case "cyber-monday":
        return "💻";
      case "mothers-day":
        return "🌹";
      case "christmas":
        return "🎄";
      default:
        return "📅";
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

  const generateCalendarDays = (): CalendarDay[] => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: CalendarDay[] = [];
    const today = new Date();

    for (let i = 0; i < 42; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);

      const dayEvents = events.filter((event) => {
        const eventStart = new Date(event.startDate);
        const eventEnd = new Date(event.endDate);
        return date >= eventStart && date <= eventEnd;
      });

      days.push({
        date,
        events: dayEvents,
        isCurrentMonth: date.getMonth() === month,
        isToday: date.toDateString() === today.toDateString(),
      });
    }

    return days;
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Calendario de Eventos
          </h2>
          <div className="flex space-x-2">
            {[
              { value: "month", label: "Mes" },
              { value: "week", label: "Semana" },
              { value: "day", label: "Día" },
            ].map((mode) => (
              <button
                key={mode.value}
                onClick={() => setViewMode(mode.value as any)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  viewMode === mode.value
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigateMonth("prev")}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
          >
            ←
          </button>
          <h3 className="text-lg font-semibold text-gray-900">
            {currentDate.toLocaleDateString("es-ES", {
              month: "long",
              year: "numeric",
            })}
          </h3>
          <button
            onClick={() => navigateMonth("next")}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
          >
            →
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Hoy
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {weekDays.map((day) => (
            <div
              key={day}
              className="p-4 text-center font-medium text-gray-700 bg-gray-50"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, index) => (
            <div
              key={index}
              className={`min-h-[120px] border-r border-b border-gray-200 p-2 ${
                !day.isCurrentMonth ? "bg-gray-50" : "bg-white"
              } ${day.isToday ? "bg-blue-50" : ""}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-sm font-medium ${
                    day.isCurrentMonth ? "text-gray-900" : "text-gray-400"
                  } ${day.isToday ? "text-blue-600" : ""}`}
                >
                  {day.date.getDate()}
                </span>
                {day.isToday && (
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                )}
              </div>

              <div className="space-y-1">
                {day.events.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`p-1 rounded text-xs cursor-pointer hover:opacity-80 transition-opacity ${event.color} text-white`}
                  >
                    <div className="flex items-center space-x-1">
                      <span>{getEventTypeIcon(event.type)}</span>
                      <span className="truncate">{event.name}</span>
                    </div>
                  </div>
                ))}
                {day.events.length > 3 && (
                  <div className="text-xs text-gray-500">
                    +{day.events.length - 3} más
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">
                  {selectedEvent.name}
                </h3>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">
                    {getEventTypeIcon(selectedEvent.type)}
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {selectedEvent.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(selectedEvent.startDate).toLocaleDateString()} -{" "}
                      {new Date(selectedEvent.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      selectedEvent.status
                    )}`}
                  >
                    {selectedEvent.status === "upcoming"
                      ? "Próximo"
                      : selectedEvent.status === "active"
                      ? "Activo"
                      : "Completado"}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                      selectedEvent.priority
                    )
                      .replace("border-", "bg-")
                      .replace("-500", "-100")} ${getPriorityColor(
                      selectedEvent.priority
                    )
                      .replace("border-", "text-")
                      .replace("-500", "-800")}`}
                  >
                    {selectedEvent.priority === "high"
                      ? "Alta"
                      : selectedEvent.priority === "medium"
                      ? "Media"
                      : "Baja"}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Progreso</span>
                    <span>{selectedEvent.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${selectedEvent.progress}%` }}
                    />
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Equipo asignado:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedEvent.team.map((member, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                      >
                        {member}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2 pt-4">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                    Editar
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
                    Ver Detalles
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h4 className="font-medium text-gray-900 mb-3">Leyenda</h4>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-600">Black Friday</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-600">Cyber Monday</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Navidad</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-pink-500 rounded"></div>
            <span className="text-sm text-gray-600">Día de la Madre</span>
          </div>
        </div>
      </div>
    </div>
  );
}
