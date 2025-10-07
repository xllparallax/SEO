import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { AnalyticsFilters, AnalyticsView } from "../types/analytics";
import { analyticsService } from "../services/analytics";

// Query keys
export const analyticsKeys = {
  all: ["analytics"] as const,
  overview: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, "overview", filters] as const,
  trends: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, "trends", filters] as const,
  pages: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, "pages", filters] as const,
  queries: (filters: AnalyticsFilters) =>
    [...analyticsKeys.all, "queries", filters] as const,
};

export const useAnalyticsOverview = (filters: AnalyticsFilters) => {
  return useQuery({
    queryKey: analyticsKeys.overview(filters),
    queryFn: () => analyticsService.getAnalyticsWithFilters(filters),
    staleTime: 5 * 60 * 1000, // 5 minutos
    gcTime: 10 * 60 * 1000, // 10 minutos
  });
};

export const useAnalyticsTrends = (filters: AnalyticsFilters) => {
  return useQuery({
    queryKey: analyticsKeys.trends(filters),
    queryFn: () => analyticsService.getTrends(filters),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useAnalyticsPages = (filters: AnalyticsFilters) => {
  return useQuery({
    queryKey: analyticsKeys.pages(filters),
    queryFn: () => analyticsService.getPages(filters),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useAnalyticsQueries = (filters: AnalyticsFilters) => {
  return useQuery({
    queryKey: analyticsKeys.queries(filters),
    queryFn: () => analyticsService.getQueries(filters),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

// Hook para invalidar todas las queries de analytics
export const useInvalidateAnalytics = () => {
  const queryClient = useQueryClient();

  return {
    invalidateAll: () =>
      queryClient.invalidateQueries({ queryKey: analyticsKeys.all }),
    invalidateOverview: (filters: AnalyticsFilters) =>
      queryClient.invalidateQueries({
        queryKey: analyticsKeys.overview(filters),
      }),
    invalidateTrends: (filters: AnalyticsFilters) =>
      queryClient.invalidateQueries({
        queryKey: analyticsKeys.trends(filters),
      }),
    invalidatePages: (filters: AnalyticsFilters) =>
      queryClient.invalidateQueries({ queryKey: analyticsKeys.pages(filters) }),
    invalidateQueries: (filters: AnalyticsFilters) =>
      queryClient.invalidateQueries({
        queryKey: analyticsKeys.queries(filters),
      }),
  };
};
