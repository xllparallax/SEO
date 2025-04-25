import { useMutation } from "@tanstack/react-query";

export function useDownloadReport() {
  const dowloadReport = useMutation({
    mutationFn: async (ids: string[]) => {
      return new Promise((resolve, reject) => {
        try {
          const params = new URLSearchParams();
          ids.forEach((id) => params.append("ids", id.toString()));

          const baseUrl =
            import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
          const url = `${baseUrl}/pricing/download-report?${params.toString()}`;

          const xhr = new XMLHttpRequest();
          xhr.open("POST", url, true);
          xhr.responseType = "blob";
          xhr.setRequestHeader(
            "Accept",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          );

          xhr.onload = function () {
            if (this.status === 200) {
              const blob = new Blob([xhr.response], {
                type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              });

              const downloadUrl = window.URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = downloadUrl;
              link.download = `comparacion_precios_${new Date().toISOString().split("T")[0]}.xlsx`;
              document.body.appendChild(link);
              link.click();

              setTimeout(() => {
                document.body.removeChild(link);
                window.URL.revokeObjectURL(downloadUrl);
              }, 200);

              resolve({ success: true });
            } else {
              reject(new Error(`Error HTTP: ${this.status}`));
            }
          };

          xhr.onerror = function () {
            reject(new Error("Error de red"));
          };

          xhr.send();
        } catch (error) {
          console.error("Error en la descarga:", error);
          reject(error);
        }
      });
    },
  });

  return { dowloadReport };
}
