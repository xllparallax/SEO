import React from "react";
import { TrendingUp, Eye, MousePointer } from "lucide-react";

interface TopPost {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  views: number;
  clicks: number;
  ctr: number;
  status: "published" | "draft";
  type: "home_post" | "post_category" | "post";
}

interface TopPostsSectionProps {
  posts: TopPost[];
}

export function TopPostsSection({ posts }: TopPostsSectionProps) {
  if (posts.length === 0) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <TrendingUp size={20} className="mr-2 text-green-600" />
          Top 3 Posts con Mejor Performance
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map((post, index) => (
          <div
            key={post.id}
            className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm mr-3">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 text-sm line-clamp-2">
                    {post.title}
                  </h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      post.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {post.status === "published" ? "Publicado" : "Borrador"}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-600 line-clamp-2 mb-3">
              {post.description}
            </p>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  {post.views >= 1000
                    ? (post.views / 1000).toFixed(1) + "K"
                    : post.views.toString()}
                </div>
                <div className="text-xs text-gray-500 flex items-center justify-center">
                  <Eye size={10} className="mr-1" />
                  Views
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">
                  {post.clicks >= 1000
                    ? (post.clicks / 1000).toFixed(1) + "K"
                    : post.clicks.toString()}
                </div>
                <div className="text-xs text-gray-500 flex items-center justify-center">
                  <MousePointer size={10} className="mr-1" />
                  Clicks
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold text-green-600">
                  {post.ctr}%
                </div>
                <div className="text-xs text-gray-500">CTR</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
