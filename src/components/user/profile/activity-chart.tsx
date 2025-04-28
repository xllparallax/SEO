import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export function UserActivityChart() {
  const gridColor = "rgba(0, 0, 0, 0.05)";
  const textColor = "rgba(0, 0, 0, 0.7)";

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: "index" as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: textColor,
          usePointStyle: true,
          pointStyle: "rect",
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        titleColor: "rgba(0, 0, 0, 0.9)",
        bodyColor: "rgba(0, 0, 0, 0.7)",
        borderColor: "rgba(0, 0, 0, 0.1)",
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        boxWidth: 10,
        boxHeight: 10,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: textColor,
        },
      },
      y: {
        grid: {
          color: gridColor,
          drawBorder: false,
        },
        ticks: {
          color: textColor,
        },
        beginAtZero: true,
      },
    },
  };

  const labels = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo",
  ];

  const data = {
    labels,
    datasets: [
      {
        label: "Análisis de Texto",
        data: [8500, 12000, 9500, 7800, 15000, 6200, 4500],
        backgroundColor: "rgba(139, 92, 246, 0.8)",
        borderRadius: 4,
      },
      {
        label: "Generación de Imágenes",
        data: [5200, 6800, 4300, 7200, 9100, 4800, 3200],
        backgroundColor: "rgba(20, 184, 166, 0.8)",
        borderRadius: 4,
      },
      {
        label: "Chat Asistente",
        data: [3800, 5200, 6700, 4900, 8300, 5600, 2900],
        backgroundColor: "rgba(79, 70, 229, 0.8)",
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className="w-full h-full p-4 box-border">
      <Bar options={options} data={data} />
    </div>
  );
}
