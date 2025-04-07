import { Button } from "../../../components/ui/button";
import { Download } from "lucide-react";
import { useExportCsvPricing } from "../hooks/use-export-csv";

export function ExportCSVPricing({ file }: { file?: File }) {
  const { exportCsv, isPending } = useExportCsvPricing();

  const handleDownloadCSV = async () => {
    try {
      if (file) {
        const blob = await exportCsv({ file });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "products.csv";

        link.click();
        link.remove();

        URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Error downloading CSV:", error);
    }
  };

  return (
    <Button
      isLoading={isPending}
      icon={<Download size={14} />}
      onClick={handleDownloadCSV}
      className="text-xs px-3 py-2 bg-green-500 hover:bg-green-600"
    >
      Exportar a CSV
    </Button>
  );
}
