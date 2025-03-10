import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart,
  TrendingUp,
  Users,
  Globe,
  FileText,
  Zap,
  Layers,
  BookOpen,
} from "lucide-react";

export const Route = createFileRoute("/_seo/seo/")({
  component: RouteComponent,
});

function RouteComponent() {
  const stats = [
    {
      title: "Colecciones Activas",
      value: "124",
      change: "+12%",
      icon: <Layers size={24} className="text-indigo-600" />,
    },
    {
      title: "Páginas Indexadas",
      value: "3,521",
      change: "+18%",
      icon: <Globe size={24} className="text-green-600" />,
    },
    {
      title: "Tráfico Orgánico",
      value: "28.5K",
      change: "+24%",
      icon: <TrendingUp size={24} className="text-blue-600" />,
    },
    {
      title: "Recetas Creadas",
      value: "87",
      change: "+7%",
      icon: <BookOpen size={24} className="text-amber-600" />,
    },
  ];

  return (
    <div className="p-6 w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-[#6B7280]">Resumen de todas las actividades SEO</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              {stat.icon}
            </div>
            <div className="mt-2">
              <span className="text-sm font-medium text-green-600">
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-1">
                vs mes anterior
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Rendimiento SEO</h2>
            <button className="text-sm text-indigo-600 hover:text-indigo-800">
              Ver detalles
            </button>
          </div>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <BarChart size={32} className="text-gray-400" />
            <span className="ml-2 text-gray-500">
              Gráfico de rendimiento SEO
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Actividad Reciente</h2>
            <button className="text-sm text-indigo-600 hover:text-indigo-800">
              Ver todo
            </button>
          </div>
          <div className="space-y-4">
            {[
              {
                icon: <FileText size={16} />,
                text: 'Nueva colección "Televisores Samsung" creada',
                time: "Hace 2h",
              },
              {
                icon: <Zap size={16} />,
                text: "Optimización SEO completada para 142 productos",
                time: "Hace 5h",
              },
              {
                icon: <Globe size={16} />,
                text: "18 nuevas páginas indexadas",
                time: "Hace 1d",
              },
              {
                icon: <Users size={16} />,
                text: 'Aumento de tráfico en colección "Smartphones"',
                time: "Hace 2d",
              },
            ].map((item, index) => (
              <div key={index} className="flex items-start">
                <div className="p-2 bg-gray-100 rounded-full mr-3">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-medium">{item.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
