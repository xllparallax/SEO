import { Line } from "react-chartjs-2";
import {
  Title,
  Legend,
  Filler,
  Tooltip,
  BarElement,
  LineElement,
  LinearScale,
  PointElement,
  CategoryScale,
  Chart as ChartJS,
} from "chart.js";

ChartJS.register(
  Title,
  Filler,
  Legend,
  Tooltip,
  BarElement,
  LinearScale,
  LineElement,
  PointElement,
  CategoryScale
);

export function OrganizationsChart() {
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
          pointStyle: "circle",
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
        boxWidth: 8,
        boxHeight: 8,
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

  const labels = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio"];

  const data = {
    labels,
    datasets: [
      {
        label: "Organizaciones Nuevas",
        data: [2, 3, 4, 3, 5, 8],
        borderColor: "#8b5cf6",
        backgroundColor: "rgba(139, 92, 246, 0.5)",
        tension: 0.3,
        fill: true,
        pointBackgroundColor: "#8b5cf6",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: "Organizaciones Activas",
        data: [2, 5, 7, 10, 13, 18],
        borderColor: "#14b8a6",
        backgroundColor: "rgba(20, 184, 166, 0.5)",
        tension: 0.3,
        fill: true,
        pointBackgroundColor: "#14b8a6",
        pointBorderColor: "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  return <Line options={options} data={data} />;
}
