import { cloneElement, Fragment } from "react";
import {
  Search,
  Bot,
  Tag,
  LayoutGrid,
  BookOpen,
  LineChart,
} from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "../../components/ui/button";

export const Route = createFileRoute("/_layout/")({
  component: App,
});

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

const categories = [
  {
    slug: "seo",
    id: "seo",
    title: "SEO",
    description:
      "Optimiza tu contenido y mejora el posicionamiento de tu negocio en los buscadores.",
    icon: <Search className="w-5 h-5" />,
    color: "bg-blue-50 text-blue-600",
  },
  {
    slug: "agents",
    id: "agents",
    title: "Agentes",
    description:
      "Automatiza la interacción con clientes con asistentes virtuales que responden en tiempo real.",
    icon: <Bot className="w-5 h-5" />,
    color: "bg-purple-50 text-purple-600",
  },
  {
    slug: "retail",
    id: "retail",
    title: "Retail",
    description:
      "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
    icon: <Tag className="w-5 h-5" />,
    color: "bg-amber-50 text-amber-600",
  },
];

function App() {
  return (
    <Fragment>
      <section className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-gradient-to-r from-indigo-500 to-blue-600 rounded-xl p-6 text-white">
            <h1 className="text-2xl font-bold mb-2">
              ¡Bienvenido de nuevo, John!
            </h1>
            <p className="text-indigo-100 max-w-2xl mb-6">
              Administra tus automatizaciones de IA y potencia tu negocio.
              Accede rápidamente a tus herramientas favoritas.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {categories.map((category) => (
                <Button
                  as="link"
                  to={
                    category.slug as
                      | "/"
                      | "/about"
                      | "/login"
                      | "/agents"
                      | "/pricing/history"
                      | "/pricing"
                      | "/recipes/generate"
                      | "/admin"
                      | "/retail"
                      | "/seo"
                      | "/on-page"
                      | "/recipes"
                      | "/restaurants"
                  }
                  key={category.id}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-colors text-left"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-white/20 rounded-lg p-2">
                      {cloneElement(category.icon, {
                        className: "w-4 h-4",
                      })}
                    </div>
                    <span className="font-medium">{category.title}</span>
                  </div>
                  <p className="text-xs text-indigo-100 line-clamp-2">
                    {category.description}
                  </p>
                </Button>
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
                      <div className="text-sm text-gray-500">
                        {activity.date}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-xl border border-gray-100 shadow-sm mb-6">
                <div className="p-5 border-b border-gray-100">
                  <h2 className="font-semibold text-gray-800">
                    Uso de créditos
                  </h2>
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
            </div>
          </div>
        </div>
      </section>
    </Fragment>
  );
}
