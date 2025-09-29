import { useState } from "react";
import { X, Check } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  slug: string;
}

interface BlogPostSelectionModalProps {
  selectedPostId: string;
  onSelect: (postId: string) => void;
  onClose: () => void;
}

export default function BlogPostSelectionModal({
  selectedPostId,
  onSelect,
  onClose,
}: BlogPostSelectionModalProps) {
  const [localSelectedId, setLocalSelectedId] =
    useState<string>(selectedPostId);

  // Mock de posts (reemplazar con llamada real a API)
  const blogPosts: BlogPost[] = [
    {
      id: "blog-1",
      title: "Top 5 looks para celebrar con la familia",
      excerpt:
        "Descubre los mejores outfits para celebrar en familia esta navidad",
      author: "Admin",
      date: "2024-01-15",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=200&h=200&fit=crop",
      slug: "top-5-looks-familia",
    },
    {
      id: "blog-2",
      title: "¿Pinta Navideña o pijamada navideña?",
      excerpt: "Todo lo que necesitas saber sobre la moda navideña",
      author: "Admin",
      date: "2024-01-14",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=200&h=200&fit=crop",
      slug: "pinta-navideña-pijamada",
    },
    {
      id: "blog-3",
      title: "Navidad Para él",
      excerpt: "Guía completa de regalos y outfits para hombres",
      author: "Admin",
      date: "2024-01-13",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=200&h=200&fit=crop",
      slug: "navidad-para-el",
    },
    {
      id: "blog-4",
      title: "Tu hogar también estrena pinta navideña",
      excerpt: "Ideas de decoración para tu hogar esta navidad",
      author: "Admin",
      date: "2024-01-12",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=200&h=200&fit=crop",
      slug: "hogar-pinta-navideña",
    },
    {
      id: "blog-5",
      title: "Tendencias de moda para el 2024",
      excerpt: "Las últimas tendencias que marcarán el año",
      author: "Admin",
      date: "2024-01-11",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=200&h=200&fit=crop",
      slug: "tendencias-moda-2024",
    },
    {
      id: "blog-6",
      title: "Cómo organizar tu armario",
      excerpt: "Tips prácticos para mantener tu closet organizado",
      author: "Admin",
      date: "2024-01-10",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=200&h=200&fit=crop",
      slug: "organizar-armario",
    },
  ];

  const selectPost = (postId: string) => {
    setLocalSelectedId(postId);
  };

  const handleSave = () => {
    onSelect(localSelectedId);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
      <div className="bg-white rounded-lg p-6 w-full max-w-5xl max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Seleccionar Post del Blog
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              onClick={() => selectPost(post.id)}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                localSelectedId === post.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                {localSelectedId === post.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>
              <h4 className="font-medium text-sm text-gray-900 mb-1 line-clamp-2">
                {post.title}
              </h4>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>{post.author}</span>
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end space-x-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Guardar Selección
          </button>
        </div>
      </div>
    </div>
  );
}
