import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronLeft,
  Grid,
  List,
  MessageCircle,
  Store,
} from "lucide-react";
import { cloneElement, useState } from "react";
import { Button } from "../../../components/ui/button";
import { useAuth } from "../../../context/auth";
import { ServiceCardProps } from "../../../types";

type ViewMode = "grid" | "list";

export const Route = createFileRoute("/_authenticated/(root)/agents/")({
  component: Restaurant,
});

// merge development

function Restaurant() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const categoryContent = {
    agents: {
      title: "Agentes Virtuales",
      description:
        "Implementa asistentes virtuales inteligentes para mejorar la atención al cliente y automatizar procesos.",
      icon: <MessageCircle className="w-6 h-6" />,
      color: "from-blue-600 to-cyan-600",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
      services: [
        // {
        //   id: "returns",
        //   path: `/returns`,
        //   title: "Gestión de Reversas",
        //   description:
        //     "Automatiza el proceso de devoluciones y cambios con asistentes virtuales inteligentes.",
        //   icon: <RotateCcw />,
        // },
        {
          id: "restaurants",
          // path: isSuperAdmin ? `/restaurants` : `/restaurants/agents/${agentId}/config`,
          title: "Restaurantes",
          description:
            "Optimiza la atención al cliente, gestión de reservas y toma de pedidos con agentes virtuales inteligentes.",
          icon: <Store />,
        },
      ],
      recommended: "support",
      gradient: "from-blue-600 to-cyan-600",
    },
  };

  const content = categoryContent["agents"];

  if (!content) {
    return <div>Categoría no encontrada</div>;
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center gap-2 mb-6">
        <Button
          as="link"
          to="/"
          variant="ghost"
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg  hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group mb-4`}
          icon={<ChevronLeft size={16} />}
        >
          <span>Volver</span>
        </Button>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div className="flex items-center mb-4 md:mb-0">
          <span
            className={`p-3 mr-4 rounded-xl ${content.bgColor} ${content.textColor} transform transition-all duration-300 hover:scale-110`}
          >
            {content.icon}
          </span>
          <div>
            <h1
              className="text-2xl md:text-3xl font-bold transition-all duration-300 dark:text-white"
              style={{
                backgroundImage: `linear-gradient(to right, ${content.color})`,
              }}
            >
              {content.title}
            </h1>
            <p className="text-gray-600 mt-1 max-w-2xl dark:text-gray-400">
              {content.description}
            </p>
          </div>
        </div>

        <div className="flex space-x-2 p-1 bg-gray-200 rounded-lg">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-white shadow-sm" : "hover:bg-gray-200"}`}
            aria-label="Grid view"
          >
            <Grid size={18} className="text-gray-600" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-white shadow-sm" : "hover:bg-gray-200"}`}
            aria-label="List view"
          >
            <List size={18} className="text-gray-600" />
          </button>
        </div>
      </div>

      <div
        className={`
        ${viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
          }
      `}
      >
        {content.services.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
            // isRecommended={service.id === content.recommended}
            viewMode={viewMode}
            gradient={content.gradient}
            bgColor={content.bgColor}
            // textColor={content.textColor}
            id={service.id}
          />
        ))}
      </div>
    </div>
  );
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  icon,
  // isRecommended = false,
  viewMode = "grid",
  gradient = "",
  bgColor = "",
  // textColor = "",
  // id,
}) => {
  const { data } = useAuth(); 
  const navigate = useNavigate(); 

  const agentId = data?.session?.activeAgentId || undefined;
  const organizationId = data?.session?.activeOrganizationId || undefined;
  // const agentId = "ee3c08f8-50e3-4c9d-bac7-64014ac65bda"

  if (viewMode === "list") {
    return (
      <>
        <button
          onClick={() => {
            if (data?.user?.role !== "super_admin") {
              navigate({
                //@ts-ignore
                to: `/restaurants/dashboard/${organizationId}/restaurant`,
              });
            }
          }}
          className={`
        rounded-xl overflow-hidden cursor-pointer
        transition-all duration-300 hover:shadow-md bg-white dark:bg-gray-800
      `}
        // onClick={navigate}
        >
          <div className="p-6 flex items-center">
            <div className={`shrink-0 ${bgColor} p-3 rounded-lg mr-4`}>
              {/* {cloneElement(icon as React.ReactElement, {
              className: `w-6 h-6 ${textColor}`,
            })} */}
              {cloneElement(icon as React.ReactElement, {
                className: `w-6 h-6`,
              })}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center mb-1">
                <h3 className="text-lg font-bold truncate dark:text-white">{title}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-1">{description}</p>
            </div>

            <button className="shrink-0 ml-4 px-4 py-2 rounded-lg bg-white dark:bg-gray-800 dark:text-gray-400 border border-indigo-200  text-indigo-600 transition-all duration-300 flex items-center">
              <span>Usar</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </button>
      </>
    );
  }

  return (
    <button
      onClick={() => {
        if (data?.user?.role !== "super_admin") {
          navigate({
            //@ts-ignore
            to: `/restaurants/dashboard/${organizationId}/restaurant`,
          });
        }

        if (data?.user?.role === "super_admin") {
          navigate({
            to: `/restaurants`,
          });
        }
      }}
      className={`hover:bg-transparent
      group relative rounded-xl overflow-hidden 
      transition-all duration-300 hover:shadow-lg bg-white border border-gray-200 dark:border-gray-700 dark:bg-gray-800
    `}
    // onClick={handleNavigate}
    >
      <div className="absolute inset-0"></div>

      <div className="relative z-10 p-6">
        <div className="flex justify-between items-start mb-5">
          <div
            className={`p-3 bg-indigo-100 rounded-lg transform transition-transform duration-300 group-hover:scale-110`}
          >
            {cloneElement(icon as React.ReactElement, {
              className: `w-6 h-6 text-indigo-600`,
            })}
          </div>
        </div>

        <h3
          className="text-lg font-bold mb-2 text-black dark:text-white"
          style={{ backgroundImage: `linear-gradient(to right, ${gradient})` }}
        >
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">{description}</p>

        <div className="w-full text-black border border-gray-200 dark:text-gray-400 flex items-center justify-center space-x-2 px-5 py-2.5 ">
          <span>Usar ahora</span>
          <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </button>
  );
};
