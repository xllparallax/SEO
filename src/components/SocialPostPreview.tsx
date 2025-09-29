import { X } from "lucide-react";

interface SocialPost {
  id: string;
  caption: string;
  image: string;
  likes: number;
  comments: number;
  date: string;
  platform: string;
}

interface SocialPostPreviewProps {
  postId: string;
  onRemove: () => void;
}

export default function SocialPostPreview({
  postId,
  onRemove,
}: SocialPostPreviewProps) {
  // Mock data - reemplazar con llamada real a API
  const mockPost: SocialPost = {
    id: postId,
    caption:
      "¡Mira este increíble outfit navideño! 🎄✨ #navidad #moda #outfit",
    image:
      "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=300&fit=crop",
    likes: 1250,
    comments: 89,
    date: "2024-01-15",
    platform: "instagram",
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="w-full h-24 bg-gray-100 rounded-lg mb-2 overflow-hidden">
            <img
              src={mockPost.image}
              alt="Post"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs text-gray-600 line-clamp-2">
            {mockPost.caption}
          </p>
        </div>
        <button
          onClick={onRemove}
          className="ml-2 p-1 text-gray-400 hover:text-red-500 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-3">
          <span>❤️ {mockPost.likes}</span>
          <span>💬 {mockPost.comments}</span>
        </div>
        <span>{new Date(mockPost.date).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
