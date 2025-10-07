import { useState } from "react";
import type { AnalyticsFilters } from "../types/analytics";
import {
  useAnalyticsOverview,
  useInvalidateAnalytics,
} from "./useAnalyticsQuery";

export const useAnalytics = () => {
  const [filters, setFilters] = useState<AnalyticsFilters>({
    dateRange: "30",
    sortBy: "clicks",
    sortOrder: "desc",
  });

  // Usar React Query para obtener los datos
  const {
    data: analyticsData,
    isLoading: loading,
    error: queryError,
    refetch,
  } = useAnalyticsOverview(filters);

  const { invalidateOverview } = useInvalidateAnalytics();

  const updateFilters = (newFilters: Partial<AnalyticsFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const refreshData = async () => {
    // Invalidar la query actual y refetch
    await invalidateOverview(filters);
    await refetch();
  };

  // Convertir el error de React Query a string
  const error = queryError
    ? queryError instanceof Error
      ? queryError.message
      : "Error al cargar las analíticas"
    : null;

  return {
    analyticsData,
    loading,
    error,
    filters,
    updateFilters,
    refreshData,
  };
};
