import { useState, useEffect } from "react";
import type { AnalyticsView, AnalyticsFilters } from "../types/analytics";
import { analyticsService } from "../services/analytics";

export const useAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsView | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<AnalyticsFilters>({
    dateRange: "30",
    sortBy: "clicks",
    sortOrder: "desc",
  });

  const loadAnalytics = async (view: AnalyticsView["view"] = "overview") => {
    setLoading(true);
    setError(null);

    try {
      const data = await analyticsService.getAnalyticsData(
        view,
        filters.dateRange
      );
      setAnalyticsData(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Error al cargar las analíticas"
      );
      console.error("Error loading analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: Partial<AnalyticsFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const refreshData = () => {
    if (analyticsData) {
      loadAnalytics(analyticsData.view);
    }
  };

  useEffect(() => {
    loadAnalytics("overview");
  }, [filters.dateRange]);

  return {
    analyticsData,
    loading,
    error,
    filters,
    updateFilters,
    loadAnalytics,
    refreshData,
  };
};
