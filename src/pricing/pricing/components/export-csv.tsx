import { Button } from "../../../components/ui/button";
import { Download } from "lucide-react";
import { useExportCsvPricing } from "../hooks/use-export-csv";

export function ExportCSVPricing({
  selectedProductIds,
}: {
  selectedProductIds: number[];
}) {
  const { mutateAsync: handleExportCSV, isPending } = useExportCsvPricing({
    selectedProductIds,
  });

  const handleDownloadCSV = async () => {
    try {
      const blob = await handleExportCSV();
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "products.csv";

      link.click();
      link.remove();

      URL.revokeObjectURL(url);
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
