import { Bar } from "react-chartjs-2";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { RiBarChartGroupedLine } from "react-icons/ri";
import {
  Title,
  Legend,
  Tooltip,
  BarElement,
  LinearScale,
  CategoryScale,
  Chart as ChartJS,
} from "chart.js";
import { apiClient } from "../../../../../../http";
import { Card } from "../../../../../../components/ui/card";

ChartJS.register(
  Title,
  Legend,
  Tooltip,
  BarElement,
  LinearScale,
  CategoryScale
);

interface DistributionData {
  marketplace: string;
  category: string;
  count: string;
}

interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor: string;
  borderWidth: number;
}

interface FormattedChartData {
  labels: string[];
  datasets: ChartDataset[];
}

interface DistributionMarketplaceChartProps {
  data: DistributionData[];
}

export function DistributionMarketplaceChart({
  data,
}: DistributionMarketplaceChartProps) {
  const categoryNameMap: Record<string, string> = {
    AIRES_ACONDICIONADOS: "Aires Acondicionados",
    NEVERAS: "Neveras",
    TELEVISORES: "Televisores",
  };

  const chartData: FormattedChartData = useMemo(() => {
    const marketplaces = Array.from(
      new Set(data.map((item) => item.marketplace))
    );
    const categories = Array.from(new Set(data.map((item) => item.category)));

    const colorPalette = [
      "rgba(88, 156, 1734, 0.8)",
      "rgba(133, 180, 1495, 0.8)",
      "rgba(192, 154, 1584, 0.8)",
      "rgba(175, 145, 1836, 0.8)",
    ];

    const datasets: ChartDataset[] = categories.map((cat, index) => {
      const dataPoints = marketplaces.map((mp) => {
        const entry = data.find(
          (d) => d.marketplace === mp && d.category === cat
        );
        return entry ? Number(entry.count) : 0;
      });

      return {
        label: categoryNameMap[cat] || cat,
        data: dataPoints,
        backgroundColor: colorPalette[index % colorPalette.length],
        borderWidth: 0,
      };
    });

    return {
      labels: marketplaces,
      datasets,
    };
  }, [data]);

  const options: any = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 800,
      easing: "easeOutQuart",
    },
    plugins: {
      legend: {
        position: "top" as const,
        align: "end" as const,
        labels: {
          boxWidth: 8,
          padding: 12,
          font: {
            size: 9,
            family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
            weight: "500",
          },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.98)",
        titleColor: "#333",
        bodyColor: "#555",
        borderColor: "rgba(0, 0, 0, 0.05)",
        borderWidth: 1,
        cornerRadius: 6,
        padding: 12,
        boxPadding: 6,
        bodyFont: {
          size: 11,
        },
        titleFont: {
          size: 12,
          weight: "600",
          lineHeight: 1.5,
        },
        displayColors: true,
        boxWidth: 8,
        boxHeight: 8,
        usePointStyle: true,
        callbacks: {
          title: (items: { label: string }[]) => items[0].label,
          label: (context: { dataset: { label: string }; raw: number }) => {
            return `${context.dataset.label}: ${context.raw.toLocaleString()}`;
          },
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 9,
            family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
          },
          color: "#666",
          maxRotation: 0,
        },
        border: {
          display: false,
        },
      },
      y: {
        stacked: true,
        grid: {
          color: "rgba(0, 0, 0, 0.03)",
          drawBorder: false,
          tickLength: 8,
        },
        ticks: {
          font: {
            size: 9,
            family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
          },
          color: "#666",
          padding: 8,
          maxTicksLimit: 5,
          beginAtZero: true,
          callback: (value: number) => value.toLocaleString(),
        },
        border: {
          display: false,
        },
      },
    },
    barPercentage: 0.82,
    categoryPercentage: 0.75,
  };

  return (
    <div className="flex items-center justify-center w-full h-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export function DistributionMarketplacePricing(): JSX.Element {
  const { data, isLoading } = useQuery<DistributionData[]>({
    queryKey: ["get-distribution-marketplace"],
    queryFn: async () => {
      const response = await apiClient.get(
        "/pricing/dashboard/category-marketplace-distribution"
      );

      return response.data.data;
    },
  });

  console.log({ data });

  return (
    <Card>
      <div className="w-full flex items-center justify-between pb-3 border-b border-gray-50">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center p-1.5 rounded-lg bg-purple-100">
            <RiBarChartGroupedLine className="text-purple-500" size={14} />
          </div>
          <h3 className="text-xs text-gray-700">
            Distribución por Marketplace
          </h3>
        </div>
      </div>

      <div className="h-56 p-4">
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center">
            <div className="animate-pulse h-2 w-24 bg-gray-100 rounded mb-2"></div>
            <div className="animate-pulse h-2 w-16 bg-gray-100 rounded"></div>
          </div>
        ) : !data || data.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center">
            <p className="text-xs font-medium text-gray-400 mb-1">
              No hay datos disponibles
            </p>
            <p className="text-xs text-gray-300">
              Verifica los filtros seleccionados
            </p>
          </div>
        ) : (
          <div className="h-full w-full">
            <DistributionMarketplaceChart data={data} />
          </div>
        )}
      </div>
    </Card>
  );
}
