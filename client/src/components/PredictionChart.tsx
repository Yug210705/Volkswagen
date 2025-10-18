import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface PredictionChartProps {
  data: Array<{
    timestamp: number;
    classicalProbability: number;
    quantumProbability: number;
  }>;
}

export function PredictionChart({ data }: PredictionChartProps) {
  const labels = data.map((d) => {
    const date = new Date(d.timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  });

  const chartData = {
    labels,
    datasets: [
      {
        label: "Classical ML",
        data: data.map((d) => d.classicalProbability),
        borderColor: "rgb(59, 130, 246)",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
      {
        label: "Quantum Optimized",
        data: data.map((d) => d.quantumProbability),
        borderColor: "rgb(168, 85, 247)",
        backgroundColor: "rgba(168, 85, 247, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "rgb(156, 163, 175)",
          font: {
            size: 12,
            weight: "500" as const,
          },
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: "rgba(17, 24, 39, 0.95)",
        titleColor: "rgb(229, 231, 235)",
        bodyColor: "rgb(209, 213, 219)",
        borderColor: "rgba(75, 85, 99, 0.5)",
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function (context: any) {
            return `${context.dataset.label}: ${context.parsed.y.toFixed(1)}%`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          color: "rgb(156, 163, 175)",
          font: {
            size: 11,
            family: "JetBrains Mono",
          },
          callback: function (value: any) {
            return value + "%";
          },
        },
        grid: {
          color: "rgba(255, 255, 255, 0.05)",
          drawBorder: false,
        },
      },
      x: {
        ticks: {
          color: "rgb(156, 163, 175)",
          font: {
            size: 11,
            family: "JetBrains Mono",
          },
          maxRotation: 0,
          autoSkipPadding: 20,
        },
        grid: {
          color: "rgba(255, 255, 255, 0.05)",
          drawBorder: false,
        },
      },
    },
  };

  return (
    <Card data-testid="prediction-chart">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <CardTitle className="text-xl font-semibold">Prediction Timeline</CardTitle>
        <div className="text-xs text-muted-foreground font-mono">Last 24 predictions</div>
      </CardHeader>
      <CardContent>
        <div className="h-64" data-testid="chart-container">
          <Line data={chartData} options={options} />
        </div>
      </CardContent>
    </Card>
  );
}
