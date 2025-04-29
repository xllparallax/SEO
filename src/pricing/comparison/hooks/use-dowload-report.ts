import { http } from "../../../http";
import { useMutation } from "@tanstack/react-query";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../components/alerts";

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

        const response = await http<Blob>(
          `/pricing/download-report?${params.toString()}`,
          {
            method: "GET",
            responseType: "blob",
          }
        );

        if (!(response instanceof Blob) || response.size === 0) {
          throw new Error(
            "La respuesta recibida no es un Blob válido o está vacío."
          );
        }

        const downloadUrl = window.URL.createObjectURL(response);

        const link = document.createElement("a");
        link.href = downloadUrl;

        const filename = `comparacion_precios_${new Date().toISOString().split("T")[0]}.xlsx`;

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
        console.error("Error durante la descarga:", error);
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
        const response = await http("/pricing/save-report", {
          method: "POST",
          body: JSON.stringify({ name, ids, sale_direct }),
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
    onError: () => {
      AlertNotification({ message: "Error al guardar el reporte." });
    },
  });

  return { dowloadReport, saveReport };
}
