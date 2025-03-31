import { useMutation } from "@tanstack/react-query";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../components/alerts";
import { http } from "../../../http";

export function useExportCsvPricing({
  selectedProductIds,
}: {
  selectedProductIds: number[];
}) {
  const handleExportCSV = useMutation({
    mutationKey: ["export-csv", selectedProductIds],
    mutationFn: async () => {
      return await http<Blob>("/pricing/export/csv", {
        method: "POST",
        body: JSON.stringify({ selectedProductIds }),
        responseType: "blob",
      });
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
