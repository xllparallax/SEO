import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AnalyticsFilters } from "../types/analytics";
import { analyticsKeys } from "./useAnalyticsQuery";

interface ExportParams {
  filters: AnalyticsFilters;
  exportType?: "all" | "pages" | "queries";
}

const exportAnalytics = async ({ filters, exportType }: ExportParams) => {
  const params = new URLSearchParams({
    dateRange: filters.dateRange,
    sortBy: filters.sortBy || "clicks",
    sortOrder: filters.sortOrder || "desc",
    page: "1",
    pageSize: "100",
    ...(exportType && { exportType }),
  });

  const response = await fetch(`/api/analytics/export?${params}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Error al exportar datos");
  }

  return response.blob();
};

export const useAnalyticsExport = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: exportAnalytics,
    onSuccess: (blob, variables) => {
      // Crear y descargar el archivo
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      const exportTypeSuffix = variables.exportType
        ? `-${variables.exportType}`
        : "";
      link.download = `analytics-seo${exportTypeSuffix}-${
        new Date().toISOString().split("T")[0]
      }.xlsx`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // Invalidar las queries relacionadas para asegurar datos frescos
      queryClient.invalidateQueries({
        queryKey: analyticsKeys.overview(variables.filters),
      });
    },
    onError: (error) => {
      console.error("Error al exportar:", error);
    },
  });
};
