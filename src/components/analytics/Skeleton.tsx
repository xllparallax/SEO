import React from "react";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "rectangular" | "circular";
  width?: string | number;
  height?: string | number;
  animation?: "pulse" | "wave" | "none";
}

const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  variant = "rectangular",
  width,
  height,
  animation = "pulse",
}) => {
  const baseClasses = "bg-gradient-to-r from-gray-50 via-gray-100 to-gray-100";

  const variantClasses = {
    text: "rounded-sm",
    rectangular: "rounded-md",
    circular: "rounded-full",
  };

  const animationClasses = {
    pulse: "animate-pulse",
    wave: "animate-wave",
    none: "",
  };

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === "number" ? `${width}px` : width;
  if (height)
    style.height = typeof height === "number" ? `${height}px` : height;

  return (
    <div
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${animationClasses[animation]}
        ${className}
      `}
      style={style}
    />
  );
};

// Componente específico para cards de métricas
export const MetricsCardSkeleton: React.FC = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-4">
      <Skeleton variant="circular" width={32} height={32} />
      <Skeleton variant="text" width={60} height={16} />
    </div>
    <div className="space-y-2">
      <Skeleton variant="text" width={120} height={24} />
      <Skeleton variant="text" width={80} height={14} />
    </div>
  </div>
);

// Componente específico para tablas
export const TableSkeleton: React.FC<{ rows?: number; columns?: number }> = ({
  rows = 5,
  columns = 4,
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    {/* Header */}
    <div className="px-6 py-4 border-b border-gray-200">
      <Skeleton variant="text" width={150} height={20} />
    </div>

    {/* Table rows */}
    <div className="divide-y divide-gray-200">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="px-6 py-4">
          <div className="flex space-x-4">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={colIndex} className="flex-1">
                <Skeleton
                  variant="text"
                  width={colIndex === 0 ? "100%" : "80%"}
                  height={16}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Componente específico para gráficos
export const ChartSkeleton: React.FC = () => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="mb-6">
      <Skeleton variant="text" width={200} height={20} className="mb-2" />
      <Skeleton variant="text" width={300} height={14} />
    </div>

    {/* Simulación de gráfico */}
    <div className="h-64 flex items-end space-x-2">
      {Array.from({ length: 12 }).map((_, index) => (
        <div key={index} className="flex-1 flex flex-col items-center">
          <Skeleton
            variant="rectangular"
            width="100%"
            height={`${Math.random() * 60 + 40}%`}
            className="mb-2"
          />
          <Skeleton variant="text" width={20} height={12} />
        </div>
      ))}
    </div>
  </div>
);

export default Skeleton;
