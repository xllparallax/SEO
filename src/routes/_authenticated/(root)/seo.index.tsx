/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Book,
  Code,
  FileText,
  Grid,
  Layers,
  Layout,
  List,
  Search,
} from "lucide-react";
import { http } from "../../../http";
import { cloneElement, useState } from "react";
import { GoBackButton } from "../../../components/ui/button-go-back";
import { Title } from "../../../components/ui/title";

type ViewMode = "grid" | "list";

export const Route = createFileRoute("/_authenticated/(root)/seo/")({
  component: SEOPage,
  loader: async () => {
    const response = await http("/automations/seo");

    return response[0];
  },
});

function SEOPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const navigate = useNavigate();

  const categoryContent = {
    seo: {
      title: "Automatizaciones SEO",
      description:
        "Automatiza tareas clave de SEO en tu tienda con nuestras herramientas impulsadas por IA.",
      icon: <Search className="w-6 h-6" />,
      color: "",
      textColor: "bg-indigo-100",
      bgColor: "text-indigo-600",
      services: [
        {
          id: "collections",
          title: "Creación de Colecciones",
          description:
            "Genera colecciones optimizadas para SEO de forma automática basadas en tus productos.",
          icon: <Layers />,
        },
        {
          id: "recipes",
          title: "Creación de Recetas",
          description:
            "Crea contenido de recetas estructurado y optimizado para motores de búsqueda.",
          icon: <Book />,
        },
        {
          id: "blogs",
          title: "Generación de Blogs",
          description:
            "Produce artículos de blog relevantes y optimizados para SEO de forma automática.",
          icon: <FileText />,
        },
        {
          id: "onpage",
          title: "SEO On Page",
          description:
            "Optimiza meta títulos, descripciones y contenido para mejorar tu posicionamiento.",
          icon: <Layout />,
        },
        {
          id: "schema",
          title: "Contenido Enriquecido",
          description:
            "Implementa esquemas de datos estructurados para destacar en los resultados de búsqueda.",
          icon: <Code />,
        },
      ],
      recommended: "onpage",
      gradient: "from-indigo-600 to-blue-600",
    },
  };

  // Obtener el contenido según la categoría seleccionada
  const content = categoryContent["seo"];

  if (!content) {
    return <div>Categoría no encontrada</div>;
  }

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center gap-2 mb-6">
        <GoBackButton
          onClick={() => {
            navigate({ to: "/" });
          }}
        />
        <Title level="h1">Volver al inicio</Title>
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
              className="text-2xl md:text-3xl font-bold transition-all duration-300"
              style={{
                backgroundImage: `linear-gradient(to right, ${content.color})`,
              }}
            >
              {content.title}
            </h1>
            <p className="text-gray-600 mt-1 max-w-2xl">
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
        ${
          viewMode === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }
      `}
      >
        {content.services.map((service) => (
          <ServiceCard
            id={service.id}
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
            isRecommended={service.id === content.recommended}
            viewMode={viewMode}
            gradient={content.gradient}
            bgColor={content.bgColor}
            textColor={content.textColor}
          />
        ))}
      </div>
    </div>
  );
}

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  isRecommended?: boolean;
  viewMode?: "grid" | "list";
  gradient?: string;
  bgColor?: string;
  textColor?: string;
  id: string;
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
  if (viewMode === "list") {
    return (
      <div
        // as="link"
        // to={`/${id}`}
        className={`
        rounded-xl overflow-hidden 
        transition-all duration-300 hover:shadow-md bg-white
      `}
      >
        <div className="p-6 flex items-center">
          <div className={`shrink-0 ${bgColor} rounded-lg mr-4`}>
            {cloneElement(icon as React.ReactElement, {
              className: `w-6 h-6`,
            })}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center mb-1">
              <h3 className="text-lg font-bold truncate dark:text-white">
                {title}
              </h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-1">
              {description}
            </p>
          </div>

          <button className="shrink-0 ml-4 px-4 py-2 rounded-lg bg-white border border-indigo-200 dark:border-gray-600  text-indigo-600 dark:text-indigo-400 transition-all duration-300 flex items-center">
            <span>Usar</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      // as="link"
      // to={`/${id}`}
      className={`hover:bg-transparent
      group relative rounded-xl overflow-hidden 
      transition-all duration-300 hover:shadow-lg bg-white border border-gray-200
    `}
    >
      <div className="absolute inset-0 "></div>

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
          className="text-lg font-bold mb-2 text-black"
          style={{ backgroundImage: `linear-gradient(to right, ${gradient})` }}
        >
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-6">
          {description}
        </p>

        <div className="w-full text-black border border-gray-200 flex items-center justify-center space-x-2 px-5 py-2.5 ">
          <span>Usar ahora</span>
          <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
};
