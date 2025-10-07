import {
  Calendar,
  Copy,
  Edit,
  Eye,
  Trash2,
  Home,
  FileText,
  FolderOpen,
} from "lucide-react";

interface Content {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  status: "published" | "draft";
  type: "home_post" | "post_category" | "post";
  template: {
    name: string;
  };
  productId?: string;
  updatedAt: string;
}

interface ContentCardProps {
  content: Content;
  onEdit: (id: string) => void;
  onPreview: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ContentCard({
  content,
  onEdit,
  onPreview,
  onDuplicate,
  onDelete,
}: ContentCardProps) {
  const formattedDate = new Date(content.updatedAt).toLocaleDateString(
    "es-ES",
    {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }
  );

  // Configuración por tipo de contenido
  const getTypeConfig = (type: string) => {
    switch (type) {
      case "home_post":
        return {
          icon: <Home size={12} />,
          label: "Home Post",
          color: "bg-green-500",
          badgeColor: "bg-green-100 text-green-800",
          hoverColor: "hover:text-green-600",
        };
      case "post_category":
        return {
          icon: <FolderOpen size={12} />,
          label: "Categoría",
          color: "bg-purple-500",
          badgeColor: "bg-purple-100 text-purple-800",
          hoverColor: "hover:text-purple-600",
        };
      case "post":
        return {
          icon: <FileText size={12} />,
          label: "Post",
          color: "bg-blue-500",
          badgeColor: "bg-blue-100 text-blue-800",
          hoverColor: "hover:text-blue-600",
        };
      default:
        return {
          icon: <FileText size={12} />,
          label: "Contenido",
          color: "bg-gray-500",
          badgeColor: "bg-gray-100 text-gray-800",
          hoverColor: "hover:text-gray-600",
        };
    }
  };

  const typeConfig = getTypeConfig(content.type);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden group transition-all hover:shadow-lg">
      <div className="relative overflow-hidden h-36">
        <img
          src={content.thumbnail || "/api/placeholder/300/200"}
          alt={content.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
          <div className="flex-1">
            <p className="text-white text-sm font-medium line-clamp-1">
              {content.title}
            </p>
            <div className="flex items-center text-white/80 text-xs mt-1">
              <Calendar size={10} className="mr-1" />
              {formattedDate}
            </div>
          </div>
        </div>

        {/* Badge de tipo de contenido */}
        <div className="absolute top-2 left-2">
          <span
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${typeConfig.badgeColor}`}
          >
            {typeConfig.icon}
            <span className="ml-1">{typeConfig.label}</span>
          </span>
        </div>
        <div className="absolute top-2 right-2">
          <span
            className={`text-xs px-2 py-0.5 rounded-full ${
              content.status === "published"
                ? "bg-green-500 text-white"
                : "bg-yellow-500 text-white"
            }`}
          >
            {content.status === "published" ? "Publicado" : "Borrador"}
          </span>
        </div>
      </div>
      <div className="p-3">
        <div className="flex items-center text-xs text-gray-600 mb-2 gap-1 flex-wrap">
          <span className="bg-gray-100 px-2 py-0.5 rounded-full text-gray-700 text-xs">
            {content.template.name}
          </span>
          {content.productId && (
            <span className="bg-gray-100 px-2 py-0.5 rounded-full text-gray-600 text-xs">
              ID: {content.productId}
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 line-clamp-2">
          {content.description}
        </p>
      </div>
      <div className="border-t border-gray-200 p-3 flex justify-between items-center">
        <button
          onClick={() => onPreview(content.id)}
          className={`text-gray-600 ${typeConfig.hoverColor} text-xs flex items-center transition-colors`}
        >
          <Eye size={14} className="mr-1" />
          <span className="hidden sm:inline">Vista previa</span>
        </button>
        <div className="flex space-x-3">
          <button
            onClick={() => onEdit(content.id)}
            className={`text-gray-600 ${typeConfig.hoverColor} transition-colors`}
            aria-label="Editar"
          >
            <Edit size={14} />
          </button>
          <button
            onClick={() => onDuplicate(content.id)}
            className={`text-gray-600 ${typeConfig.hoverColor} transition-colors`}
            aria-label="Duplicar"
          >
            <Copy size={14} />
          </button>
          <button
            onClick={() => onDelete(content.id)}
            className="text-gray-600 hover:text-red-600 transition-colors"
            aria-label="Eliminar"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
