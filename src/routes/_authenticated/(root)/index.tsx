import { useAuth } from "../../../context/auth";
import { Section } from "../../../components/ui/section";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, ChevronRight, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/_authenticated/(root)/")({
  component: App,
});

function TimeDisplay() {
  const formatDate = () => {
    const date = new Date();
    const days = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
    const months = [
      "Enero",
      "Febrero",
      "Marzo",
      "Abril",
      "Mayo",
      "Junio",
      "Julio",
      "Agosto",
      "Septiembre",
      "Octubre",
      "Noviembre",
      "Diciembre",
    ];

    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const dayNumber = date.getDate();

    return `${dayName}, ${monthName} ${dayNumber}`;
  };

  return (
    <span className="text-xs font-semibold text-neutral-700 dark:text-gray-200">
      {formatDate()}
    </span>
  );
}

export function ServicesCards() {
  const navigate = useNavigate();

  const services = [
    {
      id: "seo",
      name: "SEO Inteligente",
      description:
        "Optimiza tu contenido y mejora el posicionamiento de tu tienda.",
      icon: <Search className="w-6 h-6" />,
      gradient: "from-purple-200 to-purple-400",
      iconColor: "text-white dark:text-gray-900",
      path: "/seo",
      colorArrow: "text-blue-400",
    },
    {
      id: "agents",
      name: "Agentes Virtuales",
      description:
        "Asistentes virtuales para atención al cliente y gestión de reservas.",
      icon: <MessageCircle className="w-6 h-6" />,
      gradient: "from-blue-200 to-blue-400",
      iconColor: "text-white dark:text-gray-900",
      path: "/agents",
      colorArrow: "text-purple-400",
    },
    {
      id: "retail",
      name: "Retail Inteligente",
      description:
        "Analiza los precios de tus productos en diferentes marketplaces.",
      icon: <ShoppingBag className="w-6 h-6" />,
      gradient: "from-green-200 to-green-400",
      iconColor: "text-white dark:text-gray-900",
      path: "/retail",
      colorArrow: "text-green-400",
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-7 w-full">
      {services.map((service) => (
        <div
          key={service.id}
          onClick={() => navigate({ to: service.path })}
          className="flex flex-col items-center h-auto w-full sm:w-72 border border-gray-200 dark:border-gray-700 rounded-2xl cursor-pointer bg-white overflow-hidden hover:scale-105 transition-all duration-150"
        >
          <div
            className={`flex items-center justify-center h-42 w-full bg-gradient-to-br ${service.gradient} ${service.iconColor}`}
          >
            {service.icon}
          </div>
          <div className="flex flex-col gap-4 md:gap-2 w-full p-5 dark:bg-gray-800">
            <h2 className="text-sm font-semibold text-neutral-700 dark:text-gray-200">
              {service.name}
            </h2>
            <p className="text-sm md:text-xs text-neutral-600 dark:text-gray-200">
              {service.description}
            </p>
            <div className="flex items-center justify-end">
              <ChevronRight className={`${service.colorArrow}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function App() {
  const { data } = useAuth();

  return (
    <Section>
      <header className="flex flex-col w-full items-start md:mt-6 gap-4 md:gap-8">
        <TimeDisplay />
        <div className="flex flex-col">
          <p className="font-semibold text-2xl md:text-3xl dark:text-white">
            Hola, {data?.user?.name}
          </p>
          <p className="flex items-end gap-7 font-semibold text-2xl md:text-3xl">
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Cómo podemos ayudarte hoy?
            </span>
          </p>
        </div>
      </header>
      <div className="mt-5 flex w-full">
        <ServicesCards />
      </div>
    </Section>
  );
}
