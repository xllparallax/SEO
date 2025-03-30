import { Button } from "../../../components/ui/button";
import { Download } from "lucide-react";

interface Props {
  products: any;
}

export function ExportCSVPricing({ products }: Props) {
  const handleExportCSV = () => {
    if (products.length === 0) return;

    const headers = [
      "ID",
      "Nombre",
      "Marca",
      "Modelo",
      "SKU",
      "Categoría",
      "Características",
    ];

    const csvData = products.map((product) => [
      product.id,
      product.nombre,
      product.marca || "",
      product.modelo || "",
      product.sku || "",
      product.categoria || "",
      product.caracteristicas.map((c) => `${c.nombre}: ${c.valor}`).join("; "),
    ]);

    const csvContent = [
      headers.join(","),
      ...csvData.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "productos_unicos.csv");
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button
      icon={<Download size={14} />}
      onClick={handleExportCSV}
      className="text-xs px-3 py-2 bg-green-500 hover:bg-green-600"
    >
      Exportar a CSV
    </Button>
  );
}
