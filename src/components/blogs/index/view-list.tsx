import { Button } from "../../ui/button";
import { BarChart, Edit, Trash } from "lucide-react";

// interface Props {
//   //   data?: any;
//   isLoading?: boolean;
// }

// Componente Tag para las etiquetas
interface TagProps {
  text: string;
}

const Tag: React.FC<TagProps> = ({ text }) => (
  <span className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded">
    {text}
  </span>
);

// Componente StatusBadge para mostrar el estado
interface StatusBadgeProps {
  status: "published" | "draft" | "pending";
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusConfig = {
    published: {
      color: "bg-green-500",
      text: "Publicado",
    },
    draft: {
      color: "bg-gray-500",
      text: "Borrador",
    },
    pending: {
      color: "bg-yellow-500",
      text: "Pendiente",
    },
  };

  const config = statusConfig[status];

  return (
    <span className="flex items-center justify-center text-xs font-medium text-gray-500 gap-2">
      <div className={`w-2 h-2 rounded-full ${config.color}`} />
      {config.text}
    </span>
  );
};

export function ViewList() {
  const blogPosts = [
    {
      id: 1,
      title: "10 Tendencias de Diseño Web que Dominarán el Mercado Este Año",
      summary:
        "Una guía paso a paso sobre cómo implementar estrategias efectivas de email marketing específicamente diseñadas para aumentar las conversiones en tiendas online.",
      category: "Categoría",
      status: "published" as const,
      date: "5 de abril",
      tags: ["SEO", "Nutrición", "Tráfico Orgánico"],
    },
    {
      id: 2,
      title: "Estrategias de SEO para pequeñas empresas",
      summary:
        "Descubre las mejores prácticas de SEO para aumentar la visibilidad de tu pequeña empresa en los motores de búsqueda sin gastar fortunas.",
      category: "Marketing",
      status: "draft" as const,
      date: "3 de abril",
      tags: ["SEO", "Pequeñas Empresas", "Google"],
    },
    {
      id: 3,
      title: "Guía completa de análisis de datos para e-commerce",
      summary:
        "Aprende a interpretar las métricas clave de tu tienda online para tomar decisiones basadas en datos que incrementen tus ventas y conversiones.",
      category: "E-commerce",
      status: "pending" as const,
      date: "1 de abril",
      tags: ["Analítica", "Ventas", "Datos"],
    },
  ];

  return (
    <div className="w-full bg-white rounded-lg overflow-hidden">
      <div className="grid grid-cols-12 py-3 px-4 bg-gray-50 text-xs font-medium text-gray-600">
        <div className="col-span-7">Contenido</div>
        <div className="col-span-2">Categoría</div>
        <div className="col-span-1 text-center">Estado</div>
        <div className="col-span-1 text-center">Fecha</div>
        <div className="col-span-1 text-center">Acciones</div>
      </div>

      {blogPosts.map((post) => (
        <div
          key={post.id}
          className="grid grid-cols-12 py-4 px-4 border-b border-gray-100 hover:bg-gray-50 transition-colors"
        >
          <div className="flex flex-col items-start justify-center col-span-7 gap-1 pr-4">
            <h3 className="text-base font-medium text-gray-700 mb-1 line-clamp-2">
              {post.title}
            </h3>
            <p className="text-xs text-gray-500 mb-2 line-clamp-2">
              {post.summary}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {post.tags.map((tag, index) => (
                <Tag key={index} text={tag} />
              ))}
              {post.tags.length > 3 && (
                <Tag text={`+${post.tags.length - 3}`} />
              )}
            </div>
          </div>

          <div className="col-span-2 flex jstify-start items-center">
            <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
              {post.category}
            </span>
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <StatusBadge status={post.status} />
          </div>

          <div className="col-span-1 flex items-center justify-center text-xs text-gray-500">
            {post.date}
          </div>

          <div className="col-span-1 flex items-center justify-center space-x-1">
            <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-100 rounded">
              <Edit
                size={14}
                className="text-gray-400 group-hover:text-indigo-500"
              />
            </Button>
            <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-100 rounded">
              <Trash
                size={14}
                className="text-gray-400 group-hover:text-red-400"
              />
            </Button>
            <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-100 rounded">
              <BarChart
                size={14}
                className="text-gray-400 group-hover:text-blue-400"
              />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
export function ViewListBlogs() {
  // export function ViewListBlogs({ data, isLoading }: Props) {
  return (
    <div className="flex flex-col w-full gap-2">
      {/* Commented out l oading state for now */}
      {/* {isLoading ? (
        <Skeleton w="100%" h="10rem" />
      ) : (
        data?.map((blog: any) => <ViewList key={blog.id} />)
      )} */}
      <ViewList />
    </div>
  );
}
