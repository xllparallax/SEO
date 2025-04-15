import { useEffect, useRef } from "react";
import {
  Title,
  Chart as ChartJS,
  Legend,
  Tooltip,
  ChartData,
  BarElement,
  LinearScale,
  TooltipItem,
  ChartOptions,
  CategoryScale,
  BarController,
} from "chart.js";
import { LineChartIcon } from "lucide-react";

ChartJS.register(
  Title,
  Legend,
  Tooltip,
  BarElement,
  LinearScale,
  BarController,
  CategoryScale
);

export function LineChart() {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<ChartJS | null>(null);

  const data: ChartData<"bar"> = {
    labels: ["Tecnología", "Viajes", "Cocina", "Moda", "Deportes"],
    datasets: [
      {
        label: "Número de blogs",
        data: [420, 350, 275, 230, 185],
        backgroundColor: [
          "rgba(136, 132, 216, 0.8)",
          "rgba(130, 202, 157, 0.8)",
          "rgba(255, 198, 88, 0.8)",
          "rgba(255, 128, 66, 0.8)",
          "rgba(0, 136, 254, 0.8)",
        ],
        borderColor: ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#0088fe"],
        borderWidth: 1,
        borderRadius: 6,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  const options: ChartOptions<"bar"> = {
    indexAxis: "y" as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: "white",
        titleColor: "#555",
        bodyColor: "#555",
        borderColor: "#e0e0e0",
        borderWidth: 1,
        cornerRadius: 4,
        boxPadding: 6,
        callbacks: {
          label: function (context: TooltipItem<"bar">) {
            return `Cantidad: ${context.raw}`;
          },
        },
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          color: "#f5f5f5",
        },
        ticks: {
          color: "#666",
          padding: 10,
          font: {
            size: 12,
          },
        },
      },
      y: {
        grid: {
          display: false,
        },
      },
    },
  };

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (chartRef.current) {
      chartInstance.current = new ChartJS(chartRef.current, {
        type: "bar",
        data: data,
        options: options,
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  });

  return (
    <div className="col-span-2 flex flex-col items-center justify-center w-full p-4 bg-white rounded-lg">
      <div className="flex w-full items-center justify-between mb-5">
        <p className="text-xs text-gray-500 font-semibold">
          Tops de categorías
        </p>
        <div className="rounded-lg p-2 bg-cyan-100">
          <LineChartIcon size={18} className="text-cyan-600" />
        </div>
      </div>
      <div className="w-full h-52">
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  );
}
