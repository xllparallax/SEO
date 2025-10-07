import React from "react";
import { BarChart3, Eye, MousePointer, TrendingUp } from "lucide-react";

interface HomeAnalyticsProps {
  homeName: string;
  totalViews: number;
  totalClicks: number;
  averageCtr: number;
  totalPosts: number;
  totalCategories: number;
}

export function HomeAnalytics({
  homeName,
  totalViews,
  totalClicks,
  averageCtr,
  totalPosts,
  totalCategories,
}: HomeAnalyticsProps) {
  const metrics = [
    {
      label: "Total Views",
      value:
        totalViews >= 1000
          ? (totalViews / 1000).toFixed(1) + "K"
          : totalViews.toString(),
      icon: <Eye size={20} />,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Total Clicks",
      value:
        totalClicks >= 1000
          ? (totalClicks / 1000).toFixed(1) + "K"
          : totalClicks.toString(),
      icon: <MousePointer size={20} />,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      label: "CTR Promedio",
      value: averageCtr.toFixed(1) + "%",
      icon: <TrendingUp size={20} />,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      label: "Total Posts",
      value: totalPosts.toString(),
      icon: <BarChart3 size={20} />,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Analytics de {homeName}
        </h2>
        <div className="text-sm text-gray-500">
          {totalCategories} categorías • {totalPosts} posts
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div
                className={`p-2 rounded-lg ${metric.bgColor} ${metric.color}`}
              >
                {metric.icon}
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {metric.value}
            </div>
            <div className="text-sm text-gray-600">{metric.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
