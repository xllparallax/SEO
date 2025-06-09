/* eslint-disable @typescript-eslint/ban-ts-comment */
import { createFileRoute } from "@tanstack/react-router";
import { Search, MessageCircle, ShoppingBag, ChevronRight, Lock } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../auth";

export const Route = createFileRoute("/_authenticated/(root)/")({
  component: App,
});

const services = [
  {
    id: "seo",
    name: "SEO Inteligente",
    description:
      "Optimiza tu contenido y mejora el posicionamiento de tu tienda.",
    icon: <Search className="w-8 h-8" />,
    color: "from-indigo-600 to-blue-600",
    lightColor: "from-indigo-50 to-blue-50",
    darkColor: "dark:from-indigo-900/50",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    disabled: true,
    comingSoon: true,
  },
  {
    id: "agents",
    name: "Agentes Virtuales",
    description:
      "Asistentes virtuales para atención al cliente y gestión de reversas.",
    icon: <MessageCircle className="w-8 h-8" />,
    color: "from-blue-600 to-cyan-600",
    lightColor: "from-blue-50 to-cyan-50",
    darkColor: "dark:from-blue-900/50 dark:to-cyan-900/50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    id: "retail",
    name: "Retail Intelligence",
    description:
      "Analiza los precios de tus productos en diferentes marketplaces.",
    icon: <ShoppingBag className="w-8 h-8" />,
    color: "from-purple-600 to-fuchsia-600",
    lightColor: "from-purple-50 to-fuchsia-50",
    darkColor: "dark:from-purple-900/50 dark:to-fuchsia-900/50",
    iconBg: "bg-purple-100 ",
    iconColor: "text-purple-600 dark:text-purple-400",
    disabled: true,
    comingSoon: true,
  },
];

function App() {
  const { data } = useAuth();

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto">
      <div className="relative mb-16 p-8 md:p-12 rounded-3xl overflow-hidden -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/90 to-purple-600/90 animate-gradient"></div>
        <div className="absolute inset-0">
          <svg
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 1280 720"
          >
            <g
              className="wave"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            >
              <path d="M0,160 C320,300,420,300,740,160 C1060,20,1120,20,1280,160 V720 H0 V160 Z" />
            </g>
            <g
              className="wave"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            >
              <path d="M0,220 C320,360,420,360,740,220 C1060,80,1120,80,1280,220 V720 H0 V220 Z" />
            </g>
            <g
              className="wave"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="2"
            >
              <path d="M0,280 C320,420,420,420,740,280 C1060,140,1120,140,1280,280 V720 H0 V280 Z" />
            </g>
          </svg>
        </div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            ¡Hola, {data?.user?.name}! 👋
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl">
            Explora el poder de la automatización con IA. ¿Por dónde quieres
            comenzar?
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div key={service.id} className="relative">
            {/* Badge "Próximamente" para servicios deshabilitados */}
            {service.comingSoon && (
              <div className="absolute top-4 right-4 z-20 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                Actualiza tu plan para acceder a {service.name}.
              </div>
            )}

            {service.disabled ? (
              // Versión deshabilitada
              <div className="bg-white group relative rounded-2xl overflow-hidden transition-all duration-500 cursor-not-allowed opacity-60">
                <div className="relative p-6 md:p-8 z-10">
                  <div
                    className={`text-gray-400 bg-gray-100 mb-6 p-4 rounded-2xl inline-flex`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 text-gray-500">
                    {service.name}
                  </h3>
                  <p className="text-gray-400 font-light mb-6">
                    {service.description}
                  </p>
                  <div className="flex items-center text-gray-400 transition-all">
                    <Lock className="w-4 h-4 mr-2" />
                    <span>No disponible</span>
                  </div>
                </div>
              </div>
            ) : (
              // Versión habilitada (solo para Agentes)
              <Button
                as="link"
                //@ts-ignore
                to={service.id}
                className="bg-white group relative rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-lg cursor-pointer hover:bg-transparent w-full"
              >
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 ${service.lightColor} ${service.darkColor} transition-opacity duration-500`}
                ></div>

                <div className="relative p-6 md:p-8 z-10">
                  <div
                    className={`text-black ${service.iconColor} ${service.iconBg} mb-6 p-4 rounded-2xl inline-flex transform transition-transform duration-500 group-hover:scale-110`}
                  >
                    {service.icon}
                  </div>
                  <h3
                    className="text-xl md:text-2xl font-bold mb-3 text-black"
                    style={{
                      backgroundImage: `linear-gradient(to right, ${service.color})`,
                    }}
                  >
                    {service.name}
                  </h3>
                  <p className="text-gray-600 font-light mb-6">
                    {service.description}
                  </p>
                  <div className="flex items-center text-indigo-600 dark:text-indigo-400 transition-all">
                    <span>Explorar</span>
                    <ChevronRight className="ml-1 w-5 h-5 transform transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
