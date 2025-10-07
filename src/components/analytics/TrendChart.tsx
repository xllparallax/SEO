import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Skeleton from "./Skeleton";

interface TrendChartProps {
  data: Array<{
    date: string;
    clicks: number;
    impressions: number;
    ctr?: number;
    position?: number;
  }>;
  title: string;
  subtitle?: string;
  loading?: boolean;
}

export default function TrendChart({
  data,
  title,
  subtitle,
  loading = false,
}: TrendChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Clicks</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm text-gray-600">Impresiones</span>
          </div>
        </div>
      </div>
      <div className="h-72">
        {loading || !data || data.length === 0 ? (
          <div className="relative h-full flex flex-col">
            {/* Grid lines skeleton */}
            <div className="absolute inset-0 opacity-20">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute w-full border-t border-gray-200"
                  style={{ top: `${(i + 1) * 20}%` }}
                />
              ))}
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute h-full border-l border-gray-200"
                  style={{ left: `${(i + 1) * 12.5}%` }}
                />
              ))}
            </div>

            {/* Y-axis labels skeleton */}
            <div className="absolute left-0 top-0 h-full flex flex-col justify-between py-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton
                  key={i}
                  width={Math.random() * 10 + 45}
                  height={12}
                  className="ml-2"
                />
              ))}
            </div>

            {/* Stacked area chart skeleton */}
            <div className="flex-1 flex items-end justify-between px-12 pb-8">
              {Array.from({ length: 8 }).map((_, index) => {
                const totalHeight = Math.random() * 50 + 40; // 40-90%
                const bottomHeight = Math.random() * 20 + 10; // 10-30%
                const topHeight = totalHeight - bottomHeight;

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center space-y-2 relative"
                  >
                    {/* Stacked areas to simulate the stacked area chart */}
                    <div className="relative w-6 h-full flex flex-col justify-end">
                      {/* Bottom area (lighter blue simulation) */}
                      <div
                        className="w-full bg-gradient-to-t from-blue-200 to-blue-100 rounded-t-sm animate-pulse"
                        style={{ height: `${bottomHeight}%` }}
                      />
                      {/* Top area (darker blue simulation) */}
                      <div
                        className="w-full bg-gradient-to-t from-blue-400 to-blue-300 rounded-t-sm animate-pulse"
                        style={{ height: `${topHeight}%` }}
                      />
                    </div>
                    {/* X-axis label skeleton */}
                    <Skeleton width={28} height={10} />
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="date"
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#6b7280"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Area
                type="monotone"
                dataKey="clicks"
                stackId="1"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.7}
                strokeWidth={3}
                name="Clicks"
              />
              <Area
                type="monotone"
                dataKey="impressions"
                stackId="2"
                stroke="#3B82F6"
                fill="#3B82F6"
                fillOpacity={0.7}
                strokeWidth={3}
                name="Impresiones"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
