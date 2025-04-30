import { CircleDollarSign } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
import { Chart } from "chart.js/auto";

ChartJS.register(
  Title,
  Legend,
  Tooltip,
  LineElement,
  LinearScale,
  PointElement,
  CategoryScale
);

interface Offer {
  marketplace: string;
  seller: string;
  price: number;
  currency: string;
  productUrl: string;
  extractionDate: string;
  isOfficialSeller: boolean;
}

interface PriceHistoryItem {
  date: string;
  price: number;
  seller: string;
  marketplace: string;
}

interface ProductPriceHistoryProps {
  data: {
    offers?: Offer[];
  };
  isLoading: boolean;
}

export function ProductPriceHistory({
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
        ...new Set(data.offers.map((offer) => offer.marketplace)),
      ];
      const initialVisibility: Record<string, boolean> = {};
      marketplaces.forEach((marketplace) => {
        initialVisibility[marketplace] = true;
      });
      setVisibleMarketplaces(initialVisibility);
    }
  }, [data]);

  const getMarketplaceColor = (marketplace: string): string => {
    const marketplaceColors: Record<string, string> = {
      olimpica: "#F60409",
      falabella: "#AAD500",
      jumbo: "#91C74F",
      exito: "#FFE701",
      alkosto: "#EB5B05",
    };

    return (
      marketplaceColors[marketplace?.toLowerCase()] || marketplaceColors.default
    );
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const toggleMarketplaceVisibility = (marketplace: string) => {
    setVisibleMarketplaces((prev) => ({
      ...prev,
      [marketplace]: !prev[marketplace],
    }));
  };

  useEffect(() => {
    if (chartRef.current && data?.offers?.length) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const priceHistory = generatePriceHistory(data.offers);

      const labels = [...new Set(priceHistory.map((item) => item.date))].sort();

      const datasets: ChartDataset[] = [];
      const sellers = [...new Set(priceHistory.map((item) => item.seller))];

      sellers.forEach((seller) => {
        const sellerData = priceHistory.filter(
          (item) => item.seller === seller
        );
        const sellerMarketplace = sellerData[0]?.marketplace || "default";

        if (visibleMarketplaces[sellerMarketplace]) {
          const dataPoints = labels.map((date) => {
            const point = sellerData.find((item) => item.date === date);
            return point ? point.price : null;
          });

          datasets.push({
            label: seller,
            data: dataPoints,
            borderColor: getMarketplaceColor(sellerMarketplace),
            backgroundColor: "transparent",
            tension: 0,
            pointRadius: 3,
            pointBackgroundColor: getMarketplaceColor(sellerMarketplace),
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
                backgroundColor: "rgba(255, 255, 255, 2)",
                titleColor: "#374151",
                bodyColor: "#374151",
                titleFont: {
                  size: 12,
                  weight: "bold",
                  family: "'Inter', sans-serif",
                },
                bodyFont: {
                  size: 11,
                  family: "'Inter', sans-serif",
                },
                padding: 10,
                cornerRadius: 4,
                boxPadding: 3,
                borderColor: "rgba(0, 0, 0, 0.05)",
                borderWidth: 1,
                callbacks: {
                  title: function (tooltipItems) {
                    const date = new Date(tooltipItems[0].label);
                    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
                  },
                  label: function (context) {
                    return `${context.dataset.label}: ${formatPrice(context.parsed.y)}`;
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
                    size: 10,
                    family: "'Inter', sans-serif",
                  },
                  color: "#95979a",
                  maxRotation: 0,
                  callback: function (value, index) {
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
                  color: "rgba(226, 232, 240, 0.5)",
                  drawBorder: false,
                  lineWidth: 0.5,
                },
                border: {
                  display: false,
                },
                ticks: {
                  font: {
                    size: 10,
                    family: "'Inter', sans-serif",
                  },
                  color: "#95979a",
                  padding: 8,
                  callback: function (value) {
                    return `$${(value / 1000000).toFixed(1)}M`;
                  },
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

  const generatePriceHistory = (offers: Offer[]): PriceHistoryItem[] => {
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

  const LegendIndicator = ({
    marketplace,
    shopName,
  }: {
    marketplace: string;
    shopName: string;
  }) => {
    const isActive = visibleMarketplaces[marketplace];

    return (
      <button
        onClick={() => toggleMarketplaceVisibility(marketplace)}
        className={`flex items-center px-3 py-1 rounded-full transition-all duration-200 ${
          isActive
            ? `bg-opacity-15 hover:bg-opacity-25`
            : "bg-gray-100 hover:bg-gray-200"
        }`}
        style={{
          backgroundColor: isActive
            ? `${getMarketplaceColor(marketplace)}15`
            : undefined,
          cursor: "pointer",
        }}
      >
        <div
          className={`w-2 h-2 rounded-full mr-1.5 transition-all duration-200 ${!isActive && "opacity-40"}`}
          style={{
            backgroundColor: isActive
              ? getMarketplaceColor(marketplace)
              : "#9CA3AF",
          }}
        ></div>
        <span
          className={`text-xs font-medium transition-all duration-200 ${
            isActive ? "text-gray-700" : "text-gray-400"
          }`}
        >
          {shopName}
        </span>
      </button>
    );
  };

  return (
    <div className="flex flex-col items-center justify-start w-[75%] h-full bg-white rounded-lg gap-4 p-4 overflow-hidden">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center p-1.5 rounded-lg bg-green-100">
            <CircleDollarSign size={14} className="text-green-500" />
          </div>
          <span className="text-xs text-gray-700">Historial de Precios</span>
        </div>
      </div>
      <div className="w-full flex flex-wrap gap-2 justify-end">
        {data?.offers &&
          [...new Set(data.offers.map((offer) => offer.marketplace))].map(
            (marketplace) => {
              const representativeSeller =
                data.offers?.find((o) => o.marketplace === marketplace)
                  ?.seller || marketplace;

              return (
                <LegendIndicator
                  key={marketplace}
                  marketplace={marketplace}
                  shopName={
                    representativeSeller.length > 15
                      ? representativeSeller.substring(0, 15) + "..."
                      : representativeSeller
                  }
                />
              );
            }
          )}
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
            <div className="relative h-64 w-full">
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
