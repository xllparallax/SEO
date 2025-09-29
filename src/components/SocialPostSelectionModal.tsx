import { useState } from "react";
import { X, Check, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

interface SocialPost {
  id: string;
  caption: string;
  image: string;
  likes: number;
  comments: number;
  date: string;
  platform: string;
}

interface SocialPostSelectionModalProps {
  platform: string;
  selectedPostId: string;
  onSelect: (postId: string) => void;
  onClose: () => void;
}

export default function SocialPostSelectionModal({
  platform,
  selectedPostId,
  onSelect,
  onClose,
}: SocialPostSelectionModalProps) {
  const [localSelectedId, setLocalSelectedId] =
    useState<string>(selectedPostId);

  // Mock de posts de redes sociales (reemplazar con llamada real a API)
  const socialPosts: SocialPost[] = [
    {
      id: "instagram-1",
      caption:
        "¡Mira este increíble outfit navideño! 🎄✨ #navidad #moda #outfit",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
      likes: 1250,
      comments: 89,
      date: "2024-01-15",
      platform: "instagram",
    },
    {
      id: "instagram-2",
      caption:
        "Decorando el hogar para navidad 🏠🎄 #decoracion #navidad #hogar",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
      likes: 980,
      comments: 45,
      date: "2024-01-14",
      platform: "instagram",
    },
    {
      id: "instagram-3",
      caption: "Tendencias de moda para el 2024 👗✨ #tendencias #moda #2024",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
      likes: 2100,
      comments: 156,
      date: "2024-01-13",
      platform: "instagram",
    },
    {
      id: "instagram-4",
      caption:
        "Tips para organizar tu armario 🗂️👔 #organizacion #armario #tips",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
      likes: 750,
      comments: 32,
      date: "2024-01-12",
      platform: "instagram",
    },
    {
      id: "instagram-5",
      caption: "Regalos perfectos para navidad 🎁💝 #regalos #navidad #ideas",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
      likes: 1890,
      comments: 78,
      date: "2024-01-11",
      platform: "instagram",
    },
    {
      id: "instagram-6",
      caption:
        "Outfits para la oficina que no pasan desapercibidos 👔💼 #oficina #moda #profesional",
      image:
        "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
      likes: 1100,
      comments: 67,
      date: "2024-01-10",
      platform: "instagram",
    },
  ];

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "instagram":
        return <Instagram className="h-5 w-5 text-pink-500" />;
      case "facebook":
        return <Facebook className="h-5 w-5 text-blue-600" />;
      case "twitter":
        return <Twitter className="h-5 w-5 text-blue-400" />;
      case "youtube":
        return <Youtube className="h-5 w-5 text-red-500" />;
      default:
        return <div className="h-5 w-5 bg-gray-400 rounded" />;
    }
  };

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
          <div className="flex items-center space-x-3">
            {getPlatformIcon(platform)}
            <h3 className="text-lg font-semibold text-gray-900">
              Seleccionar Posts de{" "}
              {platform.charAt(0).toUpperCase() + platform.slice(1)}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {socialPosts.map((post) => (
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
                  alt={post.caption}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                {localSelectedId === post.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                {post.caption}
              </p>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-2">
                  <span>❤️ {post.likes}</span>
                  <span>💬 {post.comments}</span>
                </div>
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
