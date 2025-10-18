import { useState } from "react";
import { Dashboard } from "@/components/Dashboard";
import { ARRoadView } from "@/components/ARRoadView";
import { useQuery } from "@tanstack/react-query";
import type { PredictionResponse } from "@shared/schema";

export default function Home() {
  const [view, setView] = useState<"dashboard" | "ar">("dashboard");

  const { data: predictionData } = useQuery<PredictionResponse>({
    queryKey: ["/api/predict", "quantum"],
    queryFn: async () => {
      const response = await fetch("/api/predict?model=quantum");
      if (!response.ok) throw new Error("Failed to fetch predictions");
      return response.json();
    },
    refetchInterval: 10000,
  });

  if (view === "ar") {
    return (
      <ARRoadView
        fogProbability={predictionData?.quantum.probability || 0}
        distance={predictionData?.quantum.distance || 200}
        onBack={() => setView("dashboard")}
      />
    );
  }

  return <Dashboard onViewAR={() => setView("ar")} />;
}
