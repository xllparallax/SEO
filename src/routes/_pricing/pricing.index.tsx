import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { DataTable } from "../../components/ui/data-table";
import { InputSearch } from "../../components/ui/input-search";

export const Route = createFileRoute("/_pricing/pricing/")({
  component: RouteComponent,
});

export interface ProductCharacteristic {
  nombre: string;
  valor: string;
}

export interface ProductData {
  id: number;
  nombre: string;
  marca: string;
  precio: number;
  precioAnterior: number | null;
  marketplace: string;
  seller: string;
  stock: number;
  imagen: string | null;
  categoria: string;
  fechaExtraccion: string;
  modelo?: string;
  sku?: string;
  caracteristicas?: ProductCharacteristic[];
  productoBaseId?: number;
}

export interface ChartData {
  fecha: string;
  precio: number;
  marketplace?: string;
}

function RouteComponent() {
  const [recentProducts, setRecentProducts] = useState<ProductData[]>([]);
  const [priceHistoryData, setPriceHistoryData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [kpis, setKpis] = useState({
    totalProducts: 0,
    averagePrice: 0,
    totalSellers: 0,
    priceVariation: 0,
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const kpiCards = [
    {
      title: "Total Productos",
      value: kpis.totalProducts.toLocaleString(),
      change: {
        value: "+5.2% vs último período",
        type: "increase" as const,
      },
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>`,
    },
    {
      title: "Precio Promedio",
      value: formatCurrency(kpis.averagePrice),
      change: {
        value: "+2.3% vs último período",
        type: "increase" as const,
      },
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>`,
    },
    {
      title: "Total Sellers",
      value: kpis.totalSellers.toLocaleString(),
      change: {
        value: "+15.4% vs último período",
        type: "increase" as const,
      },
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>`,
    },
    {
      title: "Variación Precios",
      value: `${kpis.priceVariation.toFixed(2)}%`,
      change: {
        value: `${kpis.priceVariation >= 0 ? "+" : ""}${kpis.priceVariation.toFixed(2)}% vs último período`,
        type:
          kpis.priceVariation >= 0
            ? ("increase" as const)
            : ("decrease" as const),
      },
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
            </svg>`,
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* {kpiCards.map((card, index) => (
          <KpiCard key={index} data={card} />
        ))} */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Price History Chart */}
        <div className="lg:col-span-2">
          {/* <PriceChart
            data={priceHistoryData}
            multiSeries={true}
            title="Historial de Precios"
          /> */}
        </div>

        {/* Marketplace Distribution */}
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h2 className="text-lg font-medium mb-4">
            Distribución por Marketplace
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Mercado Libre</span>
                <span className="text-sm font-medium text-gray-700">45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full"
                  style={{ width: "45%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Falabella</span>
                <span className="text-sm font-medium text-gray-700">25%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{ width: "25%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Éxito</span>
                <span className="text-sm font-medium text-gray-700">15%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-600 h-2 rounded-full"
                  style={{ width: "15%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Alkosto</span>
                <span className="text-sm font-medium text-gray-700">10%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: "10%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">Otros</span>
                <span className="text-sm font-medium text-gray-700">5%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gray-500 h-2 rounded-full"
                  style={{ width: "5%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="mb-8">
        <DataTable
          search={
            <InputSearch
              placeholder="Buscar..."
              // searchQuery={searchQuery}
              // onChange={(e) => setSearchQuery(e.target.value)}
              // onClear={() => setSearchQuery("")}
            />
          }
          columns={[
            {
              key: "nombre",
              header: "Producto",
              render: (item) => (
                <div className="flex items-center">
                  {item.imagen ? (
                    <img
                      src={item.imagen}
                      // alt={value}
                      className="w-10 h-10 object-cover rounded mr-3"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-gray-200 rounded mr-3 flex items-center justify-center">
                      <ShoppingBag className="h-6 w-6 text-gray-400" />
                    </div>
                  )}
                  <div>
                    {/* <div className="font-medium text-gray-900">{value}</div> */}
                    <div className="text-gray-500 text-xs">{item.marca}</div>
                  </div>
                </div>
              ),
            },
            {
              key: "precio",
              header: "Precio",
              render: (item) => (
                <div>
                  <div className="font-medium">
                    {/* {formatCurrency(item.)} */}
                  </div>
                  {item && item.precioAnterior && (
                    <div className="text-xs text-gray-500 line-through">
                      {formatCurrency(item.precioAnterior)}
                    </div>
                  )}
                </div>
              ),
            },
            {
              key: "marketplace",
              header: "Marketplace",
            },
            {
              header: "Categoría",
              key: "categoria",
            },
            {
              key: "stock",
              header: "Stock",
              render: (item) => (
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    item.stock > 10
                      ? "bg-green-100 text-green-800"
                      : item.precio > 0
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {item.stock > 0 ? item.stock : "Sin stock"}
                </span>
              ),
            },
          ]}
          data={recentProducts}
        />
      </div>
    </div>
  );
}
