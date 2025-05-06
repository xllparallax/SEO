/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Book,
  ChevronLeft,
  Code,
  FileText,
  Grid,
  Layers,
  Layout,
  List,
  Search,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { AutomatationCard } from "../../../components/ui/automatation-card";

type ViewMode = "grid" | "list";

export const Route = createFileRoute("/_authenticated/(root)/seo/")({
  component: SEOPage,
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
          title: "Colecciones",
          description:
            "Genera colecciones optimizadas para SEO de forma automática basadas en tus productos.",
          icon: <Layers />,
        },
        {
          id: "recipes",
          title: "Recetas",
          description:
            "Crea contenido de recetas estructurado y optimizado para motores de búsqueda.",
          icon: <Book />,
        },
        {
          id: "blogs",
          title: "Blogs",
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

  const content = categoryContent["seo"];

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
          className={`font-light bg-transparent flex items-center text-gray-600 py-2.5 px-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all text-sm group mb-4`}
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
            className={`p-2 rounded-lg transition-all ${
              viewMode === "grid" ? "bg-white shadow-sm" : "hover:bg-gray-200"
            }`}
            aria-label="Grid view"
          >
            <Grid size={18} className="text-gray-600" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-all ${
              viewMode === "list" ? "bg-white shadow-sm" : "hover:bg-gray-200"
            }`}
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
          <AutomatationCard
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
