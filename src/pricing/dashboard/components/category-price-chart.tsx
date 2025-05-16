/* eslint-disable @typescript-eslint/no-explicit-any */
import { Bar } from "react-chartjs-2";
import { http } from "../../../http";
import { Card } from "../../../components/collections";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { RiBarChartHorizontalLine } from "react-icons/ri";
import {
  Title,
  Legend,
  Tooltip,
  BarElement,
  LinearScale,
  CategoryScale,
  Chart as ChartJS,
  ChartOptions,
  ScriptableContext,
  TooltipItem,
} from "chart.js";

ChartJS.register(
  Title,
  Legend,
  Tooltip,
  BarElement,
  LinearScale,
  CategoryScale
);

interface CategoryPriceData {
  id: string;
  name: string;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  productCount: string;
  offerCount: string;
  priceRange: string;
}

interface ApiResponse {
  data: CategoryPriceData[];
}

interface ExtendedTooltipContext {
  chart: any;
  tooltip: any;
  dataIndex: number;
  dataset: {
    data: number[];
    backgroundColor: string | string[];
    hoverBackgroundColor: string | string[];
    borderRadius: number;
    borderSkipped: boolean;
  };
  datasetIndex: number;
  element: any;
  formattedValue: string;
  label: string;
  parsed: {
    x: number;
    y: number;
  };
  raw: number;
}

export function CategoryPriceLineChart(): JSX.Element {
  const getGradientColor = (ctx: ScriptableContext<"bar">, index: number) => {
    if (!ctx?.chart?.ctx) return "rgba(59, 130, 246, 0.85)";

    const totalItems = ctx.chart.data.labels?.length || 1;
    const position = index / totalItems;

    const colors = [
      { pos: 0, color: "rgba(59, 130, 246, 0.85)" },
      { pos: 0.25, color: "rgba(66, 138, 245, 0.85)" },
      { pos: 0.5, color: "rgba(74, 145, 243, 0.85)" },
      { pos: 0.75, color: "rgba(81, 153, 242, 0.85)" },
      { pos: 1, color: "rgba(88, 160, 240, 0.85)" },
    ];

    const lowerColorObj =
      colors.filter((c) => c.pos <= position).pop() || colors[0];
    const upperColorObj =
      colors.find((c) => c.pos > position) || colors[colors.length - 1];

    const lowerColor = lowerColorObj.color;
    const upperColor = upperColorObj.color;

    const ctx2d = ctx.chart.ctx;
    const gradient = ctx2d.createLinearGradient(0, 0, ctx.chart.width, 0);
    gradient.addColorStop(0, lowerColor);
    gradient.addColorStop(1, upperColor);

    return gradient;
  };

  const hoverColor = "rgba(37, 99, 235, 0.9)";
  const gridColor = "rgba(0, 0, 0, 0.03)";
  const textColor = "rgba(0, 0, 0, 0.65)";

  const { data: apiResponse, isLoading } = useQuery<ApiResponse>({
    queryKey: ["get-average-price-categories"],
    queryFn: async () => {
      const response = await http(
        "/pricing/dashboard/avarage-price-categories",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      return response;
    },
  });

  const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(value);
  };

  const categoryNameMap: Record<string, string> = {
    AIRES_ACONDICIONADOS: "Aires Acondicionados",
    NEVERAS: "Neveras",
    TELEVISORES: "Televisores",
  };

  const { chartData, sortedCategoryData } = useMemo(() => {
    if (!apiResponse?.data) {
      return { chartData: null, sortedCategoryData: [] };
    }

    const sortedData = [...apiResponse.data].sort(
      (a, b) => b.avgPrice - a.avgPrice
    );

    return {
      sortedCategoryData: sortedData,
      chartData: {
        labels: sortedData.map(
          (item) => categoryNameMap[item.name] || item.name
        ),
        datasets: [
          {
            data: sortedData.map((item) => item.avgPrice),
            backgroundColor: (ctx: ScriptableContext<"bar">) =>
              getGradientColor(ctx, ctx.dataIndex),
            hoverBackgroundColor: hoverColor,
            borderRadius: 4,
            borderSkipped: false,
            barThickness: 16,
            maxBarThickness: 16,
          },
        ],
      },
    };
  }, [apiResponse]);

  // Chart configuration options
  const options: ChartOptions<"bar"> = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "white",
        titleColor: "#111827",
        bodyColor: "#374151",
        borderColor: "rgba(0, 0, 0, 0.06)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        boxPadding: 6,
        titleFont: {
          size: 12,
          weight: "normal",
          family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
        },
        bodyFont: {
          size: 12,
          family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
        },
        bodySpacing: 6,
        callbacks: {
          title(tooltipItems: TooltipItem<"bar">[]): string {
            return tooltipItems[0].label;
          },
          label(context: ExtendedTooltipContext): string {
            const value = context.parsed.x;
            return `Precio: ${formatCurrency(value)}`;
          },
          afterLabel(tooltipItem: ExtendedTooltipContext): string[] | string {
            const index = tooltipItem.dataIndex;
            const categoryData = sortedCategoryData[index];
            if (categoryData) {
              return [
                `Productos: ${categoryData.productCount}`,
                `Ofertas: ${categoryData.offerCount}`,
              ];
            }
            return "";
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: gridColor,
          tickLength: 10,
          tickWidth: 1,
        },
        ticks: {
          color: textColor,
          font: {
            size: 11,
            family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
          },
          padding: 8,
          callback(value) {
            return `$${(Number(value) / 1000000).toFixed(1)}M`;
          },
        },
        border: {
          display: false,
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: textColor,
          font: {
            size: 12,
            weight: "normal",
            family: "'Inter', 'SF Pro Display', system-ui, sans-serif",
          },
          padding: 12,
          callback(label) {
            const maxLength = 25;
            return typeof label === "string" && label.length > maxLength
              ? label.substring(0, maxLength) + "..."
              : label;
          },
        },
        border: {
          display: false,
        },
      },
    },
    layout: {
      padding: {
        top: 10,
        right: 10,
        bottom: 10,
        left: 10,
      },
    },
    animation: {
      duration: 800,
      easing: "easeOutQuart",
    },
  };

  if (isLoading || !apiResponse || !apiResponse.data) {
    return (
      <Card>
        <div className="w-full flex items-center justify-between pb-3 border-b border-gray-50">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center p-1.5 rounded-lg bg-blue-100">
              <RiBarChartHorizontalLine className="text-blue-500" size={14} />
            </div>
            <h3 className="text-xs text-gray-700">Precios por Categoría</h3>
          </div>
        </div>
        <div className="h-56 flex flex-col items-center justify-center">
          <div className="animate-pulse h-2 w-32 bg-gray-100 rounded mb-3"></div>
          <div className="animate-pulse h-2 w-24 bg-gray-100 rounded"></div>
        </div>
      </Card>
    );
  }

  if (apiResponse.data.length === 0) {
    return (
      <Card>
        <div className="w-full flex items-center justify-between pb-3 border-b border-gray-50">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center p-1.5 rounded-lg bg-blue-100">
              <RiBarChartHorizontalLine className="text-blue-500" size={14} />
            </div>
            <h3 className="text-xs text-gray-700">Precios por categoría</h3>
          </div>
        </div>
        <div className="h-56 flex flex-col items-center justify-center">
          <p className="text-xs font-medium text-gray-400 mb-1">
            No hay datos disponibles
          </p>
          <p className="text-xs text-gray-300">
            Verifica los filtros seleccionados
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="w-full flex items-center justify-between pb-3 border-b border-gray-50">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center p-1.5 rounded-lg bg-indigo-100">
            <RiBarChartHorizontalLine className="text-indigo-500" size={14} />
          </div>
          <h3 className="text-xs text-gray-700">Precios por categoría</h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-md">
            Millones (COP)
          </span>
        </div>
      </div>

      <div className="w-full h-56">
        {chartData && <Bar options={options} data={chartData} />}
      </div>
    </Card>
  );
}
