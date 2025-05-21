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
import { OfferPricing } from "./product-price-history";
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

interface PriceHistoryItem {
  date: string;
  price: number;
  seller: string;
  marketplace: string;
}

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

  useEffect(() => {
    if (data?.offers) {
      const marketplaces = [
        //@ts-ignore
        ...new Set(data.offers.map((offer) => offer.marketplace)),
      ];
      const initialVisibility: Record<string, boolean> = {};
      marketplaces.forEach((marketplace) => {
        //@ts-ignore
        initialVisibility[marketplace] = true;
      });
      setVisibleMarketplaces(initialVisibility);
    }
  }, [data]);

  useEffect(() => {
    if (chartRef.current && data?.offers?.length) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const priceHistory = generatePriceHistory(data.offers);

      const labels = [...new Set(priceHistory.map((item) => item.date))].sort();

      const datasets: ChartDataset[] = [];

      const marketplaces = [
        ...new Set(priceHistory.map((item) => item.marketplace)),
      ];

      marketplaces.forEach((marketplace) => {
        const marketplaceData = priceHistory.filter(
          (item) => item.marketplace === marketplace
        );

        if (visibleMarketplaces[marketplace]) {
          const dataPoints = labels.map((date) => {
            const points = marketplaceData.filter((item) => item.date === date);
            if (points.length === 0) return null;
            if (points.length > 1) {
              return (
                points.reduce((sum, item) => sum + item.price, 0) /
                points.length
              );
            }
            return points[0].price;
          });

          datasets.push({
            label: marketplace,
            data: dataPoints,
            borderColor: getMarketplaceColor(marketplace),
            backgroundColor: "transparent",
            tension: 0,
            pointRadius: 3,
            pointBackgroundColor: getMarketplaceColor(marketplace),
            pointHoverRadius: 5,
            borderWidth: 1.5,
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
              duration: 500,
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
                },
                bodyFont: {
                  size: 10,
                  family: "'Inter', sans-serif",
                },
                padding: 12,
                cornerRadius: 6,
                boxPadding: 4,
                borderColor: "rgba(0, 0, 0, 0.03)",
                borderWidth: 1,
                displayColors: true,
                boxWidth: 8,
                boxHeight: 8,
                callbacks: {
                  title: function (tooltipItems) {
                    const date = new Date(tooltipItems[0].label);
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
                    return `${monthNames[date.getMonth()]} ${date.getDate()}`;
                  },
                  label: function (context: any) {
                    const marketplace =
                      context.dataset.label.charAt(0).toUpperCase() +
                      context.dataset.label.slice(1);
                    return `${marketplace}: ${formatPrice(context.parsed.y)}`;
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
                  maxRotation: 0,
                  autoSkip: true,
                  maxTicksLimit: 6,
                  padding: 8,
                  callback: function (value) {
                    //@ts-ignore
                    const date = new Date(this.getLabelForValue(value));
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
                    return `${monthNames[date.getMonth()]} ${date.getDate()}`;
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
                    return `${(Number(value) / 1000000).toFixed(1)}M`;
                  },
                  count: 5,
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

  const generatePriceHistory = (offers: OfferPricing[]): PriceHistoryItem[] => {
    const priceHistory: PriceHistoryItem[] = [];

    const months = 12;
    const dates: Date[] = [];

    for (let i = months - 1; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      date.setDate(30);
      dates.push(date);
    }

    offers.forEach((offer) => {
      dates.forEach((date, index) => {
        const basePrice = offer.price;

        let variation = 1;

        if (offer.marketplace.toLowerCase() === "olimpica") {
          variation = 1.15 - index * 0.005 + Math.sin(index) * 0.1;
        } else if (offer.marketplace.toLowerCase() === "falabella") {
          variation = 0.85 + index * 0.05 + Math.sin(index) * 0.05;
        } else if (offer.marketplace.toLowerCase() === "exito") {
          variation = 1.1 - index * 0.008 + Math.cos(index) * 0.08;
        } else {
          variation = 1 + Math.sin(index * 0.8) * 0.1;
        }

        const historicalPrice = Math.round(basePrice * variation);

        priceHistory.push({
          date: date.toISOString().split("T")[0],
          price: historicalPrice,
          seller: offer.seller,
          marketplace: offer.marketplace,
        });
      });
    });

    return priceHistory;
  };

  return (
    <div className="w-full flex flex-col items-center justify-start h-full bg-white gap-5 p-4 overflow-hidden">
      <div className="w-full flex flex-wrap gap-2 justify-end">
        <div className="w-full flex items-center justify-between gap-2">
          <div className="flex gap-4">
            {data?.offers &&
              //@ts-ignore
              [...new Set(data.offers.map((offer) => offer.marketplace))].map(
                //@ts-ignore
                (marketplace: string) => {
                  return (
                    <LegendIndicator
                      marketplace={marketplace}
                      setVisibleMarketplaces={setVisibleMarketplaces}
                      visibleMarketplaces={visibleMarketplaces}
                    />
                  );
                }
              )}
          </div>
        </div>
        <div className="w-full h-full flex items-center justify-center">
          {isLoading ? (
            <div className="h-56 flex flex-col items-center justify-center">
              <div className="animate-pulse h-2 w-32 bg-gray-100 rounded mb-3"></div>
              <div className="animate-pulse h-2 w-24 bg-gray-100 rounded"></div>{" "}
              <div className="flex flex-col items-center justify-center h-64 w-full text-gray-400 text-sm">
                <p>No hay datos disponibles</p>
              </div>
            </div>
          ) : data?.offers?.length ? (
            <div className="relative h-72 w-full">
              <canvas ref={chartRef}></canvas>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 w-full text-gray-400 text-sm">
              <p>No hay datos disponibles</p>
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
      className={`flex items-center px-2.5 py-1 rounded-full transition-all duration-200 ${
        isActive
          ? `bg-opacity-10 hover:bg-opacity-20`
          : "bg-gray-50 hover:bg-gray-100"
      }`}
      style={{
        backgroundColor: isActive
          ? `${getMarketplaceColor(marketplace)}10`
          : undefined,
        cursor: "pointer",
        boxShadow: isActive ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
      }}
    >
      <div
        className={`w-2.5 h-2.5 rounded-full mr-2 transition-all duration-200 ${
          !isActive && "opacity-40"
        }`}
        style={{
          backgroundColor: isActive
            ? getMarketplaceColor(marketplace)
            : "#9CA3AF",
          border: isActive ? "1px solid white" : "none",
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
