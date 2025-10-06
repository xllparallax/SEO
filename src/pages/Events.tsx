import React, { useState } from "react";
import { EventDashboard } from "../components/events/EventDashboard";
import { EventCalendar } from "../components/events/EventCalendar";
import { EventTemplates } from "../components/events/EventTemplates";
import { ContentManager } from "../components/events/ContentManager";
import { TeamCollaboration } from "../components/events/TeamCollaboration";
import { EventAnalytics } from "../components/events/EventAnalytics";

export default function Events() {
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "calendar" | "templates" | "content" | "team" | "analytics"
  >("dashboard");

  const tabs = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: "📊",
      description: "Vista general y métricas",
    },
    {
      id: "calendar",
      name: "Calendario",
      icon: "📅",
      description: "Gestión de eventos y fechas",
    },
    {
      id: "templates",
      name: "Plantillas",
      icon: "📋",
      description: "Plantillas de eventos reutilizables",
    },
    {
      id: "content",
      name: "Contenido",
      icon: "📝",
      description: "Gestión y programación de contenido",
    },
    {
      id: "team",
      name: "Equipo",
      icon: "👥",
      description: "Colaboración y asignaciones",
    },
    {
      id: "analytics",
      name: "Analytics",
      icon: "📈",
      description: "Métricas y rendimiento",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Centro de Eventos Comerciales
              </h1>
              <p className="mt-2 text-gray-600">
                Plataforma integral para la gestión de eventos, contenido y
                promociones
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                <span>+</span>
                <span>Nuevo Evento</span>
              </button>
              <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                Configuración
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-1 bg-white p-1 rounded-lg shadow-sm border border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex flex-col items-center space-y-1 px-4 py-3 rounded-md font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-blue-100 text-blue-700 shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                <span className="text-xl">{tab.icon}</span>
                <span className="text-sm font-medium">{tab.name}</span>
                <span className="text-xs text-gray-500 hidden sm:block">
                  {tab.description}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="space-y-6">
          {activeTab === "dashboard" && <EventDashboard />}
          {activeTab === "calendar" && <EventCalendar />}
          {activeTab === "templates" && <EventTemplates />}
          {activeTab === "content" && <ContentManager />}
          {activeTab === "team" && <TeamCollaboration />}
          {activeTab === "analytics" && <EventAnalytics />}
        </div>
      </div>
    </div>
  );
}
