import { motion } from "framer-motion";
import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Skeleton } from "./skeleton";

interface StatsCardProps {
  title: string;
  isLoading: boolean;
  value: string | number | ReactNode;
  change?: string;
  trend?: "up" | "down" | "down_green" | "up_red";
  icon: ReactNode;
  bgColor?: string;
  description?: string;
}

export function StatsCard({
  title,
  value,
  change,
  trend,
  icon,
  bgColor,
  description,
  isLoading,
}: StatsCardProps) {
  return (
    <div className="flex items-center justify-between min-h-32 h-auto w-full rounded-lg overflow-hidden bg-white p-4">
      <div className="flex flex-col h-full gap-3 justify-between">
        <p className="text-xs text-gray-500">{title}</p>
        <div>
          <p className="stat-value">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-2xl font-bold text-gray-600"
            >
              {isLoading && <Skeleton w="3rem" h="3rem" />}
              {!isLoading && value}
            </motion.span>
          </p>

          {change && (
            <div className="mt-2 flex items-center text-sm gap-2">
              {trend === "up" ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-green-100">
                    <TrendingUp size={10} className="text-green-500" />
                  </div>
                  <span className="font-medium text-green-700 text-xs">
                    {change}
                  </span>
                </div>
              ) : trend === "down_green" ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-green-100">
                    <TrendingDown size={10} className="text-green-500" />
                  </div>
                  <span className="font-medium text-error-700 text-xs">
                    {change}
                  </span>
                </div>
              ) : trend === "up_red" ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-red-100">
                    <TrendingUp size={10} className="text-red-500" />
                  </div>
                  <span className="font-medium text-red-700 text-xs">
                    {change}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-4 h-4 rounded-full bg-red-100">
                    <TrendingDown size={10} className="text-red-500" />
                  </div>
                  <span className="font-medium text-error-700 text-xs">
                    {change}
                  </span>
                </div>
              )}
              {description && (
                <span className="ml-1 text-neutral-500 text-xs capitalize">
                  {description}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
      <div className={`rounded-lg ${bgColor} p-2`}>{icon}</div>
    </div>
  );
}
