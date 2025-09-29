import { X } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  slug: string;
}

interface BlogPostPreviewProps {
  postId: string;
  onRemove: () => void;
}

export default function BlogPostPreview({
  postId,
  onRemove,
}: BlogPostPreviewProps) {
  // Mock data - reemplazar con llamada real a API
  const mockPost: BlogPost = {
    id: postId,
    title: "Top 5 looks para celebrar con la familia",
    excerpt:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    author: "Admin",
    date: "2024-01-15",
    image:
      "https://images.unsplash.com/photo-1512389055488-8d82cb26ba6c?w=300&h=200&fit=crop",
    slug: "top-5-looks-familia",
  };

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 text-sm line-clamp-2">
            {mockPost.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {mockPost.excerpt}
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
        <span>{mockPost.author}</span>
        <span>{new Date(mockPost.date).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
