import { Card } from "../../../components/collections";
import { Bar } from "react-chartjs-2";
import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { MdVerticalDistribute } from "react-icons/md";
import { useQuery } from "@tanstack/react-query";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface DistributionData {
  marketplace: string;
  category: string;
  count: string;
}

interface DistributionMarketplaceChartProps {
  data: DistributionData[];
}

export function DistributionMarketplaceChart({
  data,
}: DistributionMarketplaceChartProps) {
  const chartData = useMemo(() => {
    const marketplaces = Array.from(
      new Set(data.map((item) => item.marketplace))
    );
    const categories = Array.from(new Set(data.map((item) => item.category)));

    const datasets = categories.map((cat) => {
      const dataPoints = marketplaces.map((mp) => {
        const entry = data.find(
          (d) => d.marketplace === mp && d.category === cat
        );
        return entry ? Number(entry.count) : 0;
      });
      const backgroundColor =
        cat.toLowerCase() === "neveras"
          ? "rgba(75, 192, 192, 0.6)"
          : "rgba(255, 99, 132, 0.6)";
      return {
        label: cat,
        data: dataPoints,
        backgroundColor,
      };
    });

    return {
      labels: marketplaces,
      datasets,
    };
  }, [data]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          font: {
            size: 10,
          },
        },
      },
      tooltip: {
        bodyFont: {
          size: 12,
        },
        titleFont: {
          size: 13,
        },
      },
    },
    scales: {
      x: {
        ticks: {
          font: {
            size: 10,
          },
        },
      },
      y: {
        ticks: {
          font: {
            size: 7,
          },
          beginAtZero: true,
        },
      },
    },
  };

  return (
    <div className="flex items-center justify-center w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export function DistributionMarketplacePricing() {
  const { data, isLoading } = useQuery({
    queryKey: ["get-distribution-marketplace"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/pricing/dashboard/category-marketplace-distribution",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      const json = await response.json();
      return json.data;
    },
  });

  return (
    <Card className="flex-1 bg-white h-72 p-4">
      <div className="w-full flex items-center justify-between mb-4">
        <div className="w-full flex justify-between text-gray-500">
          <p className="text-xs font-semibold">Distribución por Marketplace</p>
          <MdVerticalDistribute size={17} />
        </div>
      </div>
      <div className="h-full">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <p className="text-sm text-gray-500">Cargando...</p>
          </div>
        ) : (
          <DistributionMarketplaceChart data={data || []} />
        )}
      </div>
    </Card>
  );
}
