import { Link } from "react-router-dom";
import { Edit3, Eye } from "lucide-react";

interface ContentEditorLinkProps {
  pageId: string;
  pageType: "product" | "category" | "post" | "business_category";
  templateId?: string;
  variant?: "button" | "link" | "icon";
  showPreview?: boolean;
}

export default function ContentEditorLink({
  pageId,
  pageType,
  templateId,
  variant = "button",
  showPreview = true,
}: ContentEditorLinkProps) {
  const getPageTypePath = (type: string) => {
    switch (type) {
      case "product":
        return "products";
      case "category":
        return "categories";
      case "post":
        return "posts";
      case "business_category":
        return "business-categories";
      default:
        return "products";
    }
  };

  const buildUrl = () => {
    const basePath = `/content/${getPageTypePath(pageType)}/${pageId}`;
    const params = new URLSearchParams();
    if (templateId) params.set("templateId", templateId);
    params.set("pageType", pageType);
    return `${basePath}?${params.toString()}`;
  };

  if (variant === "icon") {
    return (
      <Link
        to={buildUrl()}
        className="p-2 text-gray-400 hover:text-blue-600 transition-colors"
        title="Editar contenido"
      >
        <Edit3 className="h-4 w-4" />
      </Link>
    );
  }

  if (variant === "link") {
    return (
      <Link
        to={buildUrl()}
        className="text-blue-600 hover:text-blue-800 transition-colors"
      >
        Editar Contenido
      </Link>
    );
  }

  return (
    <div className="flex items-center space-x-2">
      <Link
        to={buildUrl()}
        className="flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
      >
        <Edit3 className="h-4 w-4 mr-2" />
        Editar Contenido
      </Link>

      {showPreview && (
        <Link
          to={`${buildUrl()}&preview=true`}
          className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <Eye className="h-4 w-4 mr-2" />
          Vista Previa
        </Link>
      )}
    </div>
  );
}
