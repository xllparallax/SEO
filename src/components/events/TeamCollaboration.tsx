import React, { useState } from "react";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "admin" | "manager" | "creator" | "editor" | "viewer";
  avatar: string;
  status: "online" | "away" | "offline";
  lastActive: string;
  skills: string[];
  currentTasks: number;
  completedTasks: number;
}

interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  assigneeName: string;
  eventId: string;
  eventName: string;
  status: "todo" | "in-progress" | "review" | "completed";
  priority: "high" | "medium" | "low";
  dueDate: string;
  createdAt: string;
  tags: string[];
  comments: number;
  attachments: number;
}

interface Event {
  id: string;
  name: string;
  status: "upcoming" | "active" | "completed";
  teamMembers: string[];
  progress: number;
  startDate: string;
  endDate: string;
}

export function TeamCollaboration() {
  const [activeTab, setActiveTab] = useState<
    "members" | "tasks" | "events" | "activity"
  >("members");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const teamMembers: TeamMember[] = [
    {
      id: "1",
      name: "Ana García",
      email: "ana.garcia@company.com",
      role: "admin",
      avatar: "AG",
      status: "online",
      lastActive: "hace 2 minutos",
      skills: ["Marketing", "Content Creation", "Analytics"],
      currentTasks: 5,
      completedTasks: 23,
    },
    {
      id: "2",
      name: "Carlos López",
      email: "carlos.lopez@company.com",
      role: "manager",
      avatar: "CL",
      status: "away",
      lastActive: "hace 15 minutos",
      skills: ["Project Management", "Strategy", "Leadership"],
      currentTasks: 3,
      completedTasks: 18,
    },
    {
      id: "3",
      name: "María Rodríguez",
      email: "maria.rodriguez@company.com",
      role: "creator",
      avatar: "MR",
      status: "online",
      lastActive: "hace 5 minutos",
      skills: ["Design", "Content Creation", "Branding"],
      currentTasks: 7,
      completedTasks: 31,
    },
    {
      id: "4",
      name: "Pedro Martín",
      email: "pedro.martin@company.com",
      role: "editor",
      avatar: "PM",
      status: "offline",
      lastActive: "hace 2 horas",
      skills: ["Writing", "SEO", "Research"],
      currentTasks: 4,
      completedTasks: 15,
    },
    {
      id: "5",
      name: "Luis Fernández",
      email: "luis.fernandez@company.com",
      role: "viewer",
      avatar: "LF",
      status: "online",
      lastActive: "hace 1 minuto",
      skills: ["Analytics", "Reporting", "Data Analysis"],
      currentTasks: 2,
      completedTasks: 8,
    },
  ];

  const tasks: Task[] = [
    {
      id: "1",
      title: "Crear landing page Black Friday",
      description:
        "Diseñar y desarrollar la página principal para Black Friday con todas las ofertas",
      assignee: "1",
      assigneeName: "Ana García",
      eventId: "1",
      eventName: "Black Friday 2024",
      status: "in-progress",
      priority: "high",
      dueDate: "2024-11-25",
      createdAt: "2024-11-20",
      tags: ["design", "development", "landing-page"],
      comments: 3,
      attachments: 2,
    },
    {
      id: "2",
      title: "Configurar emails promocionales",
      description: "Crear y programar la secuencia de emails para Cyber Monday",
      assignee: "2",
      assigneeName: "Carlos López",
      eventId: "2",
      eventName: "Cyber Monday",
      status: "todo",
      priority: "high",
      dueDate: "2024-11-28",
      createdAt: "2024-11-22",
      tags: ["email", "marketing", "automation"],
      comments: 1,
      attachments: 0,
    },
    {
      id: "3",
      title: "Crear banners promocionales",
      description:
        "Diseñar banners para redes sociales y web para la campaña navideña",
      assignee: "3",
      assigneeName: "María Rodríguez",
      eventId: "3",
      eventName: "Navidad 2024",
      status: "review",
      priority: "medium",
      dueDate: "2024-12-15",
      createdAt: "2024-12-10",
      tags: ["design", "banners", "social-media"],
      comments: 5,
      attachments: 4,
    },
    {
      id: "4",
      title: "Optimizar SEO para productos",
      description:
        "Revisar y optimizar las meta descripciones y títulos de productos",
      assignee: "4",
      assigneeName: "Pedro Martín",
      eventId: "1",
      eventName: "Black Friday 2024",
      status: "completed",
      priority: "medium",
      dueDate: "2024-11-22",
      createdAt: "2024-11-18",
      tags: ["seo", "optimization", "content"],
      comments: 2,
      attachments: 1,
    },
  ];

  const events: Event[] = [
    {
      id: "1",
      name: "Black Friday 2024",
      status: "upcoming",
      teamMembers: ["1", "2", "4"],
      progress: 75,
      startDate: "2024-11-29",
      endDate: "2024-11-30",
    },
    {
      id: "2",
      name: "Cyber Monday",
      status: "upcoming",
      teamMembers: ["1", "2"],
      progress: 45,
      startDate: "2024-12-02",
      endDate: "2024-12-02",
    },
    {
      id: "3",
      name: "Navidad 2024",
      status: "upcoming",
      teamMembers: ["3", "5"],
      progress: 20,
      startDate: "2024-12-20",
      endDate: "2024-12-25",
    },
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800";
      case "manager":
        return "bg-blue-100 text-blue-800";
      case "creator":
        return "bg-green-100 text-green-800";
      case "editor":
        return "bg-yellow-100 text-yellow-800";
      case "viewer":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return "Administrador";
      case "manager":
        return "Gerente";
      case "creator":
        return "Creador";
      case "editor":
        return "Editor";
      case "viewer":
        return "Visualizador";
      default:
        return "Usuario";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online":
        return "bg-green-500";
      case "away":
        return "bg-yellow-500";
      case "offline":
        return "bg-gray-400";
      default:
        return "bg-gray-400";
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case "todo":
        return "bg-gray-100 text-gray-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "review":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTaskStatusLabel = (status: string) => {
    switch (status) {
      case "todo":
        return "Por hacer";
      case "in-progress":
        return "En progreso";
      case "review":
        return "En revisión";
      case "completed":
        return "Completado";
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Colaboración en Equipo
          </h2>
          <p className="text-gray-600">
            Gestiona tu equipo, tareas y colaboración para eventos
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            + Invitar Miembro
          </button>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
            Configuración
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <nav className="flex space-x-8 px-6">
          {[
            {
              id: "members",
              name: "Miembros",
              icon: "👥",
              count: teamMembers.length,
            },
            { id: "tasks", name: "Tareas", icon: "📋", count: tasks.length },
            { id: "events", name: "Eventos", icon: "📅", count: events.length },
            { id: "activity", name: "Actividad", icon: "📊", count: 0 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-4 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                {tab.count}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Members Tab */}
      {activeTab === "members" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedMember(member)}
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    {member.avatar}
                  </div>
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(
                      member.status
                    )}`}
                  ></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-600">{member.email}</p>
                  <p className="text-xs text-gray-500">{member.lastActive}</p>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(
                    member.role
                  )}`}
                >
                  {getRoleLabel(member.role)}
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Habilidades
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      {member.currentTasks}
                    </div>
                    <div className="text-xs text-gray-500">Tareas activas</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {member.completedTasks}
                    </div>
                    <div className="text-xs text-gray-500">Completadas</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tasks Tab */}
      {activeTab === "tasks" && (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white rounded-lg shadow-sm border-2 p-6 hover:shadow-md transition-all cursor-pointer ${getPriorityColor(
                task.priority
              )}`}
              onClick={() => setSelectedTask(task)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {task.description}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>
                      📅 {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                    <span>👤 {task.assigneeName}</span>
                    <span>📝 {task.comments} comentarios</span>
                    <span>📎 {task.attachments} archivos</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getTaskStatusColor(
                      task.status
                    )}`}
                  >
                    {getTaskStatusLabel(task.status)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {task.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="text-sm text-gray-500">{task.eventName}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Events Tab */}
      {activeTab === "events" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">{event.name}</h3>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    event.status === "upcoming"
                      ? "bg-yellow-100 text-yellow-800"
                      : event.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {event.status === "upcoming"
                    ? "Próximo"
                    : event.status === "active"
                    ? "Activo"
                    : "Completado"}
                </span>
              </div>

              <div className="mb-4">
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

              <div className="space-y-2">
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Fechas:</span>{" "}
                  {new Date(event.startDate).toLocaleDateString()} -{" "}
                  {new Date(event.endDate).toLocaleDateString()}
                </div>
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Equipo:</span>{" "}
                  {event.teamMembers.length} miembros
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <button className="w-full bg-blue-100 text-blue-700 px-4 py-2 rounded-md hover:bg-blue-200 transition-colors">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Activity Tab */}
      {activeTab === "activity" && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Actividad Reciente
          </h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm">✅</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">Ana García</span> completó la
                  tarea "Crear landing page Black Friday"
                </p>
                <p className="text-xs text-gray-500">hace 2 horas</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-sm">📝</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">María Rodríguez</span> creó
                  nuevo contenido "Banners promocionales"
                </p>
                <p className="text-xs text-gray-500">hace 4 horas</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-sm">👥</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">Carlos López</span> asignó nueva
                  tarea a Pedro Martín
                </p>
                <p className="text-xs text-gray-500">hace 6 horas</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Member Details Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold">
                    {selectedMember.avatar}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {selectedMember.name}
                    </h3>
                    <p className="text-gray-600">{selectedMember.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Rol
                    </label>
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-medium ${getRoleColor(
                        selectedMember.role
                      )}`}
                    >
                      {getRoleLabel(selectedMember.role)}
                    </span>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estado
                    </label>
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-3 h-3 rounded-full ${getStatusColor(
                          selectedMember.status
                        )}`}
                      ></div>
                      <span className="text-sm text-gray-900 capitalize">
                        {selectedMember.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Habilidades
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {selectedMember.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {selectedMember.currentTasks}
                    </div>
                    <div className="text-sm text-gray-600">Tareas activas</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {selectedMember.completedTasks}
                    </div>
                    <div className="text-sm text-gray-600">Completadas</div>
                  </div>
                </div>

                <div className="flex space-x-2 pt-4">
                  <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
                    Editar
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
                    Mensaje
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
