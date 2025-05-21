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

      const response = await apiClient.post("/pricing/upload-csv", {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      return response;
    },
    onSuccess: (data) => {
      navigate({
        to: "/pricing/comparison",
        search: { urls: data.data.join(",") as string[] },
      });
    },
    onError: (err) => {
      console.log(err);
      AlertNotification({ message: "Error al exportar CSV." });
    },
  });

  return {
    exportCsv: handleExportCSV.mutateAsync,
    isPending: handleExportCSV.isPending,
  };
}
