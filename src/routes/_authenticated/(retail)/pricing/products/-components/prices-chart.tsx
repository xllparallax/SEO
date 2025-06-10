import { Chart } from "chart.js/auto";
import {
  Title,
  Legend,
  Tooltip,
  LineElement,
  LinearScale,
  PointElement,
  ChartDataset,
  CategoryScale,
  Chart as ChartJS,
} from "chart.js";
import { useEffect, useRef, useState } from "react";

ChartJS.register(
  Title,
  Legend,
  Tooltip,
  LineElement,
  LinearScale,
  PointElement,
  CategoryScale
);

// Interfaz removida - ya no se usa

const getMarketplaceColor = (marketplace: string): string => {
  const marketplaceColors: Record<string, string> = {
    olimpica: "#F60409",
    falabella: "#AAD500",
    jumbo: "#91C74F",
    exito: "#FFE701",
    alkosto: "#EB5B05",
  };

  return marketplaceColors[marketplace?.toLowerCase()] || "#9CA3AF";
};

const formatPrice = (price: number): string => {
  return (
    "$ " +
    new Intl.NumberFormat("es-CO", {
      style: "decimal",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  );
};

type ProductPriceHistoryProps = {
  data: any;
  isLoading: boolean;
};

export function PricesChartPricing({
  data,
  isLoading,
}: ProductPriceHistoryProps) {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  const [visibleMarketplaces, setVisibleMarketplaces] = useState<
    Record<string, boolean>
  >({});

  // Inicializar marketplaces visibles basado en los datos del timeline
  useEffect(() => {
    if (data?.timeline) {
      const marketplaces = new Set<string>();
      data.timeline.forEach((item: any) => {
        Object.keys(item.prices || {}).forEach((mp) => marketplaces.add(mp));
      });

      const initialVisibility: Record<string, boolean> = {};
      marketplaces.forEach((marketplace) => {
        initialVisibility[marketplace] = true;
      });
      setVisibleMarketplaces(initialVisibility);
    }
  }, [data]);

  useEffect(() => {
    if (chartRef.current && data?.timeline?.length) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      // Extraer fechas únicas y ordenarlas
      const labels = data.timeline.map((item: any) => item.date).sort();

      const datasets: ChartDataset[] = [];

      // Obtener todos los marketplaces únicos
      const marketplaces = new Set<string>();
      data.timeline.forEach((item: any) => {
        Object.keys(item.prices || {}).forEach((mp) => marketplaces.add(mp));
      });

      // Crear un dataset por cada marketplace
      marketplaces.forEach((marketplace) => {
        if (visibleMarketplaces[marketplace]) {
          const dataPoints = data.timeline.map((timePoint: any) => {
            return timePoint.prices[marketplace] || null;
          });

          datasets.push({
            label: marketplace,
            data: dataPoints,
            borderColor: getMarketplaceColor(marketplace),
            backgroundColor: "transparent",
            tension: 0.1,
            pointRadius: 4,
            pointBackgroundColor: getMarketplaceColor(marketplace),
            pointHoverRadius: 6,
            borderWidth: 2,
            spanGaps: true, // Conectar líneas aunque haya valores null
          });
        }
      });

      const ctx = chartRef.current.getContext("2d");

      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: "line",
          data: {
            labels,
            datasets,
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
              duration: 750,
            },
            interaction: {
              mode: "index",
              intersect: false,
            },
            plugins: {
              title: {
                display: false,
              },
              legend: {
                display: false,
              },
              tooltip: {
                enabled: true,
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                titleColor: "#111827",
                bodyColor: "#374151",
                titleFont: {
                  size: 12,
                  family: "'Inter', sans-serif",
                  weight: 600,
                },
                bodyFont: {
                  size: 11,
                  family: "'Inter', sans-serif",
                },
                padding: 12,
                cornerRadius: 8,
                boxPadding: 4,
                borderColor: "rgba(0, 0, 0, 0.1)",
                borderWidth: 1,
                displayColors: true,
                boxWidth: 10,
                boxHeight: 10,
                usePointStyle: true,
                callbacks: {
                  title: function (tooltipItems) {
                    const date = new Date(tooltipItems[0].label);
                    const monthNames = [
                      "Enero",
                      "Febrero",
                      "Marzo",
                      "Abril",
                      "Mayo",
                      "Junio",
                      "Julio",
                      "Agosto",
                      "Septiembre",
                      "Octubre",
                      "Noviembre",
                      "Diciembre",
                    ];
                    return `${date.getDate()} de ${
                      monthNames[date.getMonth()]
                    } de ${date.getFullYear()}`;
                  },
                  label: function (context: any) {
                    if (context.parsed.y !== null) {
                      const marketplace =
                        context.dataset.label.charAt(0).toUpperCase() +
                        context.dataset.label.slice(1);
                      return `${marketplace}: ${formatPrice(context.parsed.y)}`;
                    }
                    return "";
                  },
                },
              },
            },
            scales: {
              x: {
                grid: {
                  display: false,
                },
                border: {
                  display: false,
                },
                ticks: {
                  font: {
                    size: 11,
                    family: "'Inter', sans-serif",
                  },
                  color: "#6B7280",
                  maxRotation: 45,
                  minRotation: 0,
                  autoSkip: true,
                  maxTicksLimit: 8,
                  padding: 8,
                  callback: function (_value, index) {
                    const date = new Date(labels[index]);
                    const monthNames = [
                      "Ene",
                      "Feb",
                      "Mar",
                      "Abr",
                      "May",
                      "Jun",
                      "Jul",
                      "Ago",
                      "Sep",
                      "Oct",
                      "Nov",
                      "Dic",
                    ];
                    return `${date.getDate()} ${monthNames[date.getMonth()]}`;
                  },
                },
              },
              y: {
                grid: {
                  color: "rgba(226, 232, 240, 1)",
                  lineWidth: 0.5,
                  drawTicks: false,
                },
                border: {
                  display: false,
                },
                ticks: {
                  font: {
                    size: 10,
                    family: "'Inter', sans-serif",
                  },
                  color: "#6B7280",
                  padding: 10,
                  callback: function (value) {
                    const numValue = Number(value);
                    if (numValue >= 1000000) {
                      return `${(numValue / 1000000).toFixed(1)}M`;
                    } else if (numValue >= 1000) {
                      return `${(numValue / 1000).toFixed(0)}K`;
                    }
                    return numValue.toString();
                  },
                  count: 6,
                },
              },
            },
            layout: {
              padding: {
                top: 20,
                right: 20,
                left: 10,
                bottom: 10,
              },
            },
          },
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data, visibleMarketplaces]);

  // Obtener marketplaces únicos del timeline
  const getUniqueMarketplaces = () => {
    if (!data?.timeline) return [];

    const marketplaces = new Set<string>();
    data.timeline.forEach((item: any) => {
      Object.keys(item.prices || {}).forEach((mp) => marketplaces.add(mp));
    });

    return Array.from(marketplaces);
  };

  return (
    <div className="w-full flex flex-col items-center justify-start h-full bg-white gap-5 p-4 overflow-hidden">
      <div className="w-full flex flex-wrap gap-2 justify-end">
        <div className="w-full flex items-center justify-between gap-2">
          <div className="flex gap-4">
            {getUniqueMarketplaces().map((marketplace: string) => (
              <LegendIndicator
                key={marketplace}
                marketplace={marketplace}
                setVisibleMarketplaces={setVisibleMarketplaces}
                visibleMarketplaces={visibleMarketplaces}
              />
            ))}
          </div>
        </div>
        <div className="w-full h-full flex items-center justify-center">
          {isLoading ? (
            <div className="h-56 flex flex-col items-center justify-center">
              <div className="animate-pulse h-2 w-32 bg-gray-100 rounded mb-3"></div>
              <div className="animate-pulse h-2 w-24 bg-gray-100 rounded"></div>
              <div className="flex flex-col items-center justify-center h-64 w-full text-gray-400 text-sm">
                <p>Cargando datos...</p>
              </div>
            </div>
          ) : data?.timeline?.length ? (
            <div className="relative h-72 w-full">
              <canvas ref={chartRef}></canvas>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 w-full text-gray-400 text-sm">
              <p>No hay datos de historial disponibles</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const LegendIndicator = ({
  marketplace,
  visibleMarketplaces,
  setVisibleMarketplaces,
}: {
  marketplace: string;
  visibleMarketplaces: Record<string, boolean>;
  setVisibleMarketplaces: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
}) => {
  const isActive = visibleMarketplaces[marketplace];
  const displayName =
    marketplace.charAt(0).toUpperCase() + marketplace.slice(1);

  const toggleMarketplaceVisibility = (marketplace: string) => {
    setVisibleMarketplaces((prev) => ({
      ...prev,
      [marketplace]: !prev[marketplace],
    }));
  };

  return (
    <button
      onClick={() => toggleMarketplaceVisibility(marketplace)}
      className={`flex items-center px-3 py-1.5 rounded-full transition-all duration-200 ${
        isActive
          ? `bg-opacity-10 hover:bg-opacity-20`
          : "bg-gray-50 hover:bg-gray-100"
      }`}
      style={{
        backgroundColor: isActive
          ? `${getMarketplaceColor(marketplace)}15`
          : undefined,
        cursor: "pointer",
        boxShadow: isActive ? "0 2px 4px rgba(0,0,0,0.05)" : "none",
      }}
    >
      <div
        className={`w-3 h-3 rounded-full mr-2 transition-all duration-200 ${
          !isActive && "opacity-40"
        }`}
        style={{
          backgroundColor: isActive
            ? getMarketplaceColor(marketplace)
            : "#9CA3AF",
          border: isActive ? "2px solid white" : "none",
          boxShadow: isActive
            ? `0 0 0 1px ${getMarketplaceColor(marketplace)}`
            : "none",
        }}
      ></div>
      <span
        className={`text-xs font-medium transition-all duration-200 ${
          isActive ? "text-gray-800" : "text-gray-400"
        }`}
      >
        {displayName}
      </span>
    </button>
  );
};
