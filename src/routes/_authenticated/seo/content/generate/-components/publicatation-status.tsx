import { ChartPie } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  Legend,
  Tooltip,
  ChartData,
  ArcElement,
  TooltipItem,
  ChartOptions,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export function PublicationStatus() {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<ChartJS | null>(null);

  const data: ChartData<"doughnut"> = {
    labels: ["Publicados", "Pendientes"],
    datasets: [
      {
        data: [65, 35],
        backgroundColor: [
          "rgba(130, 202, 157, 0.85)",
          "rgba(255, 198, 88, 0.85)",
        ],
        borderColor: "white",
        borderWidth: 2,
        hoverBorderColor: "white",
        hoverBorderWidth: 4,
        hoverOffset: 8,
        borderRadius: 3,
      },
    ],
  };

  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "60%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          padding: 30,
          font: {
            size: 12,
            weight: "normal",
          },
        },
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
          label: (context: TooltipItem<"doughnut">) => {
            const value = context.raw as number;
            const total = (
              context.chart.data.datasets[0].data as number[]
            ).reduce((acc, val) => acc + val, 0);
            const percentage = Math.round((value / total) * 100);
            return `${context.label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
    animation: {
      animateScale: true,
      animateRotate: true,
    },
  };

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (chartRef.current) {
      chartInstance.current = new ChartJS(chartRef.current, {
        type: "doughnut",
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
    <div className="col-span-1 flex flex-col items-center justify-center w-full p-4 bg-white rounded-lg">
      <div className="flex w-full items-center justify-between mb-5">
        <p className="text-xs text-gray-500 font-semibold">
          Estado de publicación
        </p>
        <div className="rounded-lg p-2 bg-blue-100">
          <ChartPie size={18} className="text-blue-400" />
        </div>
      </div>
      <div className="w-full h-52">
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  );
}
