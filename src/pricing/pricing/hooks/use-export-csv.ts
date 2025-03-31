import { useMutation } from "@tanstack/react-query";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../components/alerts";

export function useExportCsvPricing({
  selectedProductIds,
}: {
  selectedProductIds: number[];
}) {
  const handleExportCSV = useMutation({
    mutationKey: ["export-csv", selectedProductIds],
    mutationFn: async () => {
      const response = await fetch("http://localhost:3000/pricing/export/csv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selectedProductIds }),
      });

      if (!response.ok) throw new Error("Error al exportar CSV.");

      return response.blob();
    },
    onSuccess: () => {
      SuccessNotification({ message: "CSV exportado correctamente." });
    },
    onError: () => {
      AlertNotification({ message: "Error al exportar CSV." });
    },
  });

  return handleExportCSV;
}
