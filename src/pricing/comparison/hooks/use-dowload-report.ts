import { useMutation, useQuery } from "@tanstack/react-query";
import { http } from "../../../http";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../components/alerts";

export function useDownloadReport() {
  const dowloadReport = useMutation({
    mutationKey: ["download-report"],
    mutationFn: async (ids: string[]) => {
      try {
        const params = new URLSearchParams();
        ids.forEach((id) => params.append("ids", id));

        const baseUrl =
          import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
        const url = `${baseUrl}/pricing/download-report?${params.toString()}`;

        const response = await fetch(url, {
          method: "GET",
        });

        if (!response.ok) {
          let errorBody = "";
          try {
            const errorData = await response.clone().json();
            errorBody = JSON.stringify(errorData);
          } catch (e) {
            try {
              errorBody = await response.text();
            } catch (e2) {
              errorBody = String(e2);
            }
          }
          throw new Error(
            `Error HTTP: ${response.status} ${response.statusText}. ${errorBody}`
          );
        }

        const blob = await response.blob();

        if (!(blob instanceof Blob) || blob.size === 0) {
          throw new Error(
            "La respuesta recibida no es un Blob válido o está vacío."
          );
        }

        const downloadUrl = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = downloadUrl;

        let filename = `comparacion_precios_${new Date().toISOString().split("T")[0]}.xlsx`;
        const disposition = response.headers.get("Content-Disposition");
        if (disposition && disposition.includes("attachment")) {
          const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
          const matches = filenameRegex.exec(disposition);
          if (matches?.[1]) {
            filename = matches[1].replace(/['"]/g, "");
          }
        }
        link.download = filename;

        document.body.appendChild(link);
        link.click();

        setTimeout(() => {
          if (link.parentNode) {
            link.parentNode.removeChild(link);
          }
          window.URL.revokeObjectURL(downloadUrl);
          console.log("Descarga iniciada y recursos limpiados (fetch).");
        }, 100);

        return { success: true };
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
  });

  const saveReport = useMutation({
    mutationKey: ["save-report"],
    mutationFn: async ({ name, ids }: { name: string; ids: string[] }) => {
      try {
        const response = await http("/pricing/save-report", {
          method: "POST",
          body: JSON.stringify({ name, ids }),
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

  const getReport = useQuery({
    queryKey: ["get-report"],
    queryFn: async () => {
      try {
        const response = await http("/pricing/get-report", {
          method: "GET",
        });
        return response;
      } catch (error) {
        console.error("Error durante la descarga (fetch):", error);
        throw error;
      }
    },
  });

  return { dowloadReport, saveReport, getReport };
}
