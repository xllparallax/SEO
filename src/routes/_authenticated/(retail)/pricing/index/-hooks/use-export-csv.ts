import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { AlertNotification } from "../../../../../../components/ui/alerts";
import { apiClient } from "../../../../../../http";

export function useExportCsvPricing() {
  const navigate = useNavigate();

  const handleExportCSV = useMutation({
    mutationKey: ["export-csv"],
    mutationFn: async ({ file }: { file: File }) => {
      if (!file) {
        AlertNotification({ message: "No se ha seleccionado un archivo." });
      }

      const formData = new FormData();
      formData.append("file", file);

      console.log({ formData });

      const response = await apiClient.post("/pricing/upload-csv", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response;
    },
    onSuccess: (data) => {
      console.log({ data });
      navigate({
        to: "/pricing/comparison",
        search: { urls: data.data.data.join(",") as string[] },
      });
    },
    onError: (err) => {
      console.log("error", err);
      AlertNotification({ message: "Error al exportar CSV." });
    },
  });

  return {
    exportCsv: handleExportCSV.mutateAsync,
    isPending: handleExportCSV.isPending,
  };
}
