import React from "react";
import { MetricsCardSkeleton, TableSkeleton, ChartSkeleton } from "./Skeleton";

const AnalyticsSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricsCardSkeleton />
          <MetricsCardSkeleton />
          <MetricsCardSkeleton />
          <MetricsCardSkeleton />
        </div>

        <div className="mb-8">
          <ChartSkeleton />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TableSkeleton rows={6} columns={4} />
          <TableSkeleton rows={6} columns={3} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsSkeleton;
