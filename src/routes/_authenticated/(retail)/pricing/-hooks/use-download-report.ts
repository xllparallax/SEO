import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../../../../../http";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../../../components/ui/alerts";

export function useDownloadReport() {
  const dowloadReport = useMutation({
    mutationKey: ["download-report"],
    mutationFn: async ({
      ids,
      sale_direct,
    }: {
      ids: string[];
      sale_direct?: boolean;
    }) => {
      try {
        const params = new URLSearchParams();
        ids.forEach((id) => params.append("ids", id));

        if (sale_direct === true) {
          params.append("sale_direct", "true");
        }

        const response = await apiClient.get<Blob>(
          `/pricing/download-report?${params.toString()}`,
          {
            method: "GET",
            responseType: "blob",
          }
        );

        if (!(response.data instanceof Blob) || response.data.size === 0) {
          throw new Error(
            "La respuesta recibida no es un Blob válido o está vacío."
          );
        }

        const downloadUrl = window.URL.createObjectURL(response.data);

        const link = document.createElement("a");
        link.href = downloadUrl;

        const filename = `comparacion_precios_${
          new Date().toISOString().split("T")[0]
        }.xlsx`;

        link.download = filename;

        document.body.appendChild(link);
        link.click();

        setTimeout(() => {
          if (link.parentNode) {
            link.parentNode.removeChild(link);
          }

          window.URL.revokeObjectURL(downloadUrl);
        }, 100);

        return { success: true };
      } catch (error) {
        console.log({ error });
        AlertNotification({
          message: "Error al descargar el reporte.",
        });
        throw error;
      }
    },
  });

  const saveReport = useMutation({
    mutationKey: ["save-report"],
    mutationFn: async ({
      name,
      ids,
      sale_direct,
    }: {
      name: string;
      ids: string[];
      sale_direct?: boolean;
    }) => {
      try {
        const response = await apiClient.post("/pricing/save-report", {
          name,
          ids,
          sale_direct,
        });
        return response;
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
    onSuccess: () => {
      SuccessNotification({ message: "Reporte guardado correctamente." });
    },
    onError: (e) => {
      console.log({ e });
      AlertNotification({ message: "Error al guardar el reporte." });
    },
  });

  return { dowloadReport, saveReport };
}
