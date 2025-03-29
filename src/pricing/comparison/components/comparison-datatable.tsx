import { Column, ProductBase } from "../../../components/pricing/types";
import DataTable from "../../../components/pricing/datatable";
import { ShoppingBag } from "lucide-react";

interface Props {
  data: ProductBase[];
  title: string;
  selectedProductIds: number[];
  setSelectedProductIds: React.Dispatch<React.SetStateAction<number[]>>;
}

export function ComparisonDataTablePricing({
  data,
  title,
  selectedProductIds,
  setSelectedProductIds,
}: Props) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const toggleProductSelection = (productId: number) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const productColumns: Column[] = [
    {
      header: "Producto",
      accessor: "nombre",
      cell: (value: string, row: ProductBase) => (
        <div className="flex items-center">
          {row.imagen ? (
            <img
              src={row.imagen}
              alt={value}
              className="w-10 h-10 object-cover rounded mr-3"
            />
          ) : (
            <div className="w-10 h-10 bg-gray-200 rounded mr-3 flex items-center justify-center">
              <ShoppingBag className="h-6 w-6 text-gray-400" />
            </div>
          )}
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-gray-500 text-xs">
              {row.marca} {row.modelo && `- ${row.modelo}`}
            </div>
          </div>
        </div>
      ),
    },
    {
      header: "Precio más bajo",
      accessor: "variantes",
      cell: (variantes: any) => {
        if (!variantes || variantes.length === 0) return "No disponible";

        // Encontrar el precio más bajo entre todas las variantes
        const precioMasBajo = Math.min(...variantes.map((v: any) => v.precio));

        return (
          <div className="font-medium">{formatCurrency(precioMasBajo)}</div>
        );
      },
    },
    {
      header: "Categoría",
      accessor: "categoria",
    },
    {
      header: "Marketplaces disponibles",
      accessor: "variantes",
      cell: (variantes: any) => {
        if (!variantes || variantes.length === 0) return "Ninguno";

        const marketplaces = [
          ...new Set(variantes.map((v: any) => v.marketplace)),
        ];

        return (
          <div className="flex flex-wrap gap-1">
            {marketplaces.map((mp: string, idx: number) => (
              <span
                key={idx}
                className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-800"
              >
                {mp}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      header: "Características",
      accessor: "caracteristicas",
      cell: (caracteristicas: any) => {
        if (!caracteristicas || caracteristicas.length === 0)
          return "No disponible";

        // Mostrar solo las primeras 2 características para no sobrecargar la UI
        const caracteristicasMostradas = caracteristicas.slice(0, 2);

        return (
          <div className="text-sm">
            {caracteristicasMostradas.map((c: any, idx: number) => (
              <div key={idx}>
                <span className="font-medium">{c.nombre}:</span> {c.valor}
              </div>
            ))}
            {caracteristicas.length > 2 && (
              <span className="text-xs text-gray-500">
                + {caracteristicas.length - 2} más
              </span>
            )}
          </div>
        );
      },
    },
    {
      header: "Comparar",
      accessor: "id",
      cell: (value: number) => (
        <button
          onClick={() => toggleProductSelection(value)}
          className={`px-3 py-1 rounded-md text-sm font-medium ${
            selectedProductIds.includes(value)
              ? "bg-indigo-100 text-indigo-800"
              : "bg-gray-100 text-gray-800 hover:bg-gray-200"
          }`}
        >
          {selectedProductIds.includes(value) ? "Seleccionado" : "Seleccionar"}
        </button>
      ),
    },
  ];

  return <DataTable columns={productColumns} data={data} title={title} />;
}
