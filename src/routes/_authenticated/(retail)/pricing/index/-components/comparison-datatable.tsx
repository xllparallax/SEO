/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "@tanstack/react-router";
import logoExito from "../../../../../../../public/imgs/exito-logo.webp";
import logoJumbo from "../../../../../../../public/imgs/jumbo-logo.webp";
import { Column } from "../../-types";
import { useState } from "react";
import { useEffect } from "react";
import { DataTable } from "../../-components/data-table";
import logoAlkosto from "../../../../../../../public/imgs/alksoto-logo.webp";
import logoOlimpica from "../../../../../../../public/imgs/olimpica-logo.webp";
import logoFalabella from "../../../../../../../public/imgs/falabella-logo.webp";
import { ShoppingBag, Eye, Clock } from "lucide-react";

interface Props {
  data: any;
  title?: string;
  selectedProductIds: number[];
  setSelectedProductIds: React.Dispatch<React.SetStateAction<number[]>>;
}

interface Marketplace {
  name: string;
  hasCurrentPrice: boolean;
}

export function ComparisonDataTablePricing({
  data,
  selectedProductIds,
  setSelectedProductIds,
}: Props) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  if (!data || !data.data) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">No hay datos disponibles</p>
      </div>
    );
  }

  const toggleProductSelection = (productId: number) => {
    setSelectedProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Nueva función para seleccionar/deseleccionar todos
  const toggleSelectAll = () => {
    const allProductIds = data.data?.map((row: any) => row.mappingId) || [];
    const areAllSelected = allProductIds.every((id: number) =>
      selectedProductIds.includes(id)
    );

    if (areAllSelected) {
      // Si todos están seleccionados, deseleccionar todos
      setSelectedProductIds((prev) =>
        prev.filter((id) => !allProductIds.includes(id))
      );
    } else {
      // Si no todos están seleccionados, seleccionar todos
      const newSelectedIds = [
        ...new Set([...selectedProductIds, ...allProductIds]),
      ];
      setSelectedProductIds(newSelectedIds);
    }
  };

  // Verificar si todos los productos están seleccionados
  const areAllSelected = () => {
    if (!data.data || data.data.length === 0) return false;
    const allProductIds = data.data.map((row: any) => row.mappingId);
    return allProductIds.every((id: number) => selectedProductIds.includes(id));
  };

  // Función actualizada para verificar si tiene Olimpica con precio actual
  const hasOlimpicaCurrentPrice = (marketplaces: Marketplace[] | undefined) => {
    if (!marketplaces || !Array.isArray(marketplaces)) return false;
    return marketplaces.some(
      (mp) =>
        (mp.name.toLowerCase() === "olimpica" ||
          mp.name.toLowerCase() === "olímpica") &&
        mp.hasCurrentPrice === true
    );
  };

  const getMarketplaceLogo = (marketplace: string) => {
    const mp = marketplace.toLowerCase();
    switch (mp) {
      case "olimpica":
        return logoOlimpica;
      case "falabella":
        return logoFalabella;
      case "jumbo":
        return logoJumbo;
      case "exito":
        return logoExito;
      default:
        return logoAlkosto;
    }
  };

  const getMarketplaceColor = (marketplace: string) => {
    const mp = marketplace.toLowerCase();
    switch (mp) {
      case "olimpica":
        return "bg-red-50 border-red-200 text-red-600";
      case "falabella":
        return "bg-green-50 border-green-200 text-green-600";
      case "jumbo":
        return "bg-green-50 border-green-400 text-green-600";
      case "exito":
        return "bg-yellow-50 border-yellow-200 text-yellow-600";
      case "alkosto":
        return "bg-orange-50 border-orange-200 text-orange-600";
      default:
        return "bg-gray-50 border-gray-200 text-gray-600";
    }
  };

  const MobileProductCard = ({ row }: { row: any }) => {
    const hasOlimpicaCurrent = hasOlimpicaCurrentPrice(row.marketplaces);
    const isSelected = selectedProductIds.includes(row.mappingId);

    return (
      <div className="flex flex-col gap-4 bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
        <div className="flex items-center justify-center gap-6 mb-4">
          <div className="relative">
            {hasOlimpicaCurrent && (
              <img
                src={logoOlimpica}
                alt="Olimpica"
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white z-10"
                draggable={false}
                loading="lazy"
              />
            )}
            {row.imageUrl ? (
              <img
                src={row.imageUrl}
                alt={row.productName}
                className="w-16 h-16 object-contain rounded-lg bg-gray-50"
                draggable={false}
                loading="lazy"
              />
            ) : (
              <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-8 w-8 text-gray-300" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <Link
              // @ts-expect-error All
              to={`/pricing/products/${row?.mappingId}/price-history`}
              className="block"
            >
              <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1 hover:text-indigo-600 transition-colors">
                {row.productName}
              </h3>
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-500">Marca:</span>
              <span className="text-sm font-medium text-gray-700 bg-gray-50 px-2 py-1 rounded-md">
                {row.normalizedBrand}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-sm text-gray-500">Ref:</span>
              <span className="text-sm font-medium text-gray-700 bg-gray-50 px-2 py-1 rounded-md">
                {row.normalizedModel}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-sm text-gray-500 block mb-2">
              Disponible en:
            </span>
            <div className="flex flex-wrap gap-2">
              {row.marketplaces?.map((mp: Marketplace, idx: number) => (
                <div
                  key={idx}
                  className={`inline-flex gap-3 items-center capitalize px-3 py-2 ${getMarketplaceColor(mp.name)} rounded-full text-sm font-medium relative border ${
                    !mp.hasCurrentPrice ? "opacity-50" : ""
                  }`}
                  title={
                    !mp.hasCurrentPrice
                      ? "Sin ofertas actuales"
                      : "Ofertas actuales disponibles"
                  }
                >
                  <img
                    src={getMarketplaceLogo(mp.name)}
                    className="w-5 h-5 rounded-full"
                    loading="lazy"
                    draggable={false}
                  />
                  <span>{mp.name}</span>
                  {!mp.hasCurrentPrice && (
                    <Clock className="w-3 h-3 text-gray-400" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-3 border-t border-gray-100">
          <Link
            // @ts-expect-error All
            to={`/pricing/products/${row?.mappingId}/price-history`}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            <Eye size={14} />
            Ver detalles
          </Link>
          <button
            onClick={() => toggleProductSelection(row.mappingId)}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              isSelected
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-blue-50 text-blue-600 hover:bg-blue-100"
            }`}
          >
            {isSelected ? "Seleccionado" : "Comparar"}
          </button>
        </div>
      </div>
    );
  };

  const productColumns: Column[] = [
    {
      header: "Producto",
      accessor: "name",
      cell: (value: string, row: any) => {
        const hasOlimpicaCurrent = hasOlimpicaCurrentPrice(row.marketplaces);

        return (
          <div className="relative flex items-center gap-4">
            {hasOlimpicaCurrent && (
              <img
                src={logoOlimpica}
                alt="Olimpica"
                className="absolute top-0 w-5 h-5 rounded-full border-2 border-white"
                draggable={false}
                loading="lazy"
              />
            )}
            {row.imageUrl ? (
              <img
                src={row.imageUrl}
                alt={value}
                className="w-10 h-10 object-contain"
                draggable={false}
                loading="lazy"
              />
            ) : (
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-8 w-8 text-gray-200" />
              </div>
            )}
            <div className="flex flex-col gap-1 min-w-0">
              <Link
                // @ts-expect-error All
                to={`/pricing/products/${row?.mappingId}/price-history`}
              >
                <h3 className="text-xs text-gray-600 line-clamp-1 cursor-pointer hover:text-indigo-500 hover:underline">
                  {row.productName}
                </h3>
              </Link>
            </div>
          </div>
        );
      },
    },
    {
      header: "Marca",
      accessor: "normalizedBrand",
      width: "15%",
      cell: (value: string) => {
        return (
          <div className="flex items-center gap-2">
            <span className="capitalize text-xs text-gray-500 bg-white px-2 py-1 rounded-md">
              {value}
            </span>
          </div>
        );
      },
    },
    {
      header: "Referencia",
      accessor: "model",
      width: "15%",
      cell: (_: any, row: any) => {
        return (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded-md">
              {row.normalizedModel ? row.normalizedModel : "Sin Datos"}
            </span>
          </div>
        );
      },
    },
    {
      header: "Marketplace",
      accessor: "marketplaces",
      cell: (_: any, row: any) => {
        return (
          <div className="flex flex-wrap gap-2.5">
            {row.marketplaces?.map((mp: Marketplace, idx: number) => (
              <div
                key={idx}
                className={`inline-flex gap-1.5 items-center capitalize px-2.5 py-1 ${getMarketplaceColor(mp.name)} rounded-full text-xs font-medium relative border ${
                  !mp.hasCurrentPrice ? "opacity-50" : ""
                }`}
                title={
                  !mp.hasCurrentPrice
                    ? "Sin ofertas actuales"
                    : "Ofertas actuales disponibles"
                }
              >
                <img
                  src={getMarketplaceLogo(mp.name)}
                  className="w-3.5 h-3.5 rounded-full"
                  loading="lazy"
                  draggable={false}
                />
                <span className="text-gray-600">{mp.name}</span>
                {!mp.hasCurrentPrice && (
                  <Clock className="w-3 h-3 text-gray-400" />
                )}
              </div>
            ))}
          </div>
        );
      },
    },
    {
      header: "Acciones",
      accessor: "id",
      cell: (_, row) => (
        <button
          onClick={() => toggleProductSelection(row.mappingId)}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            selectedProductIds.includes(row.mappingId)
              ? "bg-blue-50 text-blue-600 hover:bg-blue-200"
              : "bg-gray-50 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {selectedProductIds.includes(row.mappingId)
            ? "Seleccionado"
            : "Comparar"}
        </button>
      ),
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    return (
      <div className="space-y-4">
        {/* Botón seleccionar todos en vista móvil */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleSelectAll}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              areAllSelected()
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "bg-blue-50 text-blue-600 hover:bg-blue-100"
            }`}
          >
            {areAllSelected() ? "Deseleccionar todos" : "Seleccionar todos"}
          </button>
        </div>

        {data.data?.map((row: any, index: number) => (
          <MobileProductCard key={row.mappingId || index} row={row} />
        ))}

        {data.meta && (
          <div className="flex justify-center items-center gap-2 py-4 text-sm text-gray-500">
            <span>
              Mostrando {data.meta.from || 1} -{" "}
              {data.meta.to || data.data?.length} de{" "}
              {data.meta.total || data.data?.length} productos
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full items-center justify-center">
      <div className="flex justify-end w-full">
        <button
          onClick={toggleSelectAll}
          className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            areAllSelected()
              ? "bg-blue-100 text-blue-600 hover:bg-blue-200"
              : "bg-blue-50 text-blue-600 hover:bg-blue-100"
          }`}
        >
          {areAllSelected() ? "Deseleccionar todos" : "Seleccionar todos"}
        </button>
      </div>

      <DataTable
        columns={productColumns}
        data={data.data}
        searchable={false}
        meta={data.meta}
      />
    </div>
  );
}
