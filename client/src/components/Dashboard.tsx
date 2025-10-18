import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FogGauge } from "./FogGauge";
import { WeatherCard } from "./WeatherCard";
import { PredictionChart } from "./PredictionChart";
import { MetricsComparison } from "./MetricsComparison";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Thermometer, 
  Droplets, 
  Eye, 
  Wind, 
  MapPin, 
  Clock,
  Gauge,
  TrendingUp,
  AlertCircle,
  Sparkles
} from "lucide-react";
import type { WeatherResponse, PredictionResponse, MetricsResponse, HistoricalPrediction } from "@shared/schema";

interface DashboardProps {
  onViewAR: () => void;
}

export function Dashboard({ onViewAR }: DashboardProps) {
  const [modelType, setModelType] = useState<"classical" | "quantum">("quantum");

  const { data: weatherData, isLoading: weatherLoading } = useQuery<WeatherResponse>({
    queryKey: ["/api/weather"],
    refetchInterval: 30000,
  });

  const { data: predictionData, isLoading: predictionLoading } = useQuery<PredictionResponse>({
    queryKey: ["/api/predict", modelType],
    queryFn: async () => {
      const response = await fetch(`/api/predict?model=${modelType}`);
      if (!response.ok) throw new Error("Failed to fetch predictions");
      return response.json();
    },
    refetchInterval: 10000,
  });

  const { data: metricsData } = useQuery<MetricsResponse>({
    queryKey: ["/api/metrics"],
    refetchInterval: 30000,
  });

  const { data: historyData } = useQuery<HistoricalPrediction[]>({
    queryKey: ["/api/history"],
    refetchInterval: 30000,
  });

  const activePrediction = modelType === "quantum" ? predictionData?.quantum : predictionData?.classical;

  const isHighRisk = (activePrediction?.probability || 0) >= 75;

  return (
    <div className="min-h-screen bg-background" data-testid="dashboard">
      {isHighRisk && (
        <div className="bg-destructive text-destructive-foreground py-3 px-6 flex items-center justify-center gap-3 animate-pulse" data-testid="alert-banner">
          <AlertCircle className="w-5 h-5" />
          <span className="font-semibold">CRITICAL FOG WARNING - Exercise Extreme Caution</span>
        </div>
      )}

      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground" data-testid="app-title">
                  Quantum Fog Prediction
                </h1>
                <p className="text-xs text-muted-foreground">VW i.Mobilothon Prototype</p>
              </div>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground font-medium" data-testid="location">
                  {weatherData?.current.location || "Loading..."}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground font-mono" data-testid="timestamp">
                  {new Date().toLocaleTimeString()}
                </span>
              </div>
              <Button 
                onClick={onViewAR} 
                variant="default"
                size="default"
                className="gap-2"
                data-testid="button-ar-view"
              >
                <Gauge className="w-4 h-4" />
                AR View
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground">Optimization Mode:</span>
            <div className="flex items-center gap-3 bg-card border border-border rounded-lg p-2">
              <span className={`text-sm font-medium ${modelType === "classical" ? "text-foreground" : "text-muted-foreground"}`}>
                Classical ML
              </span>
              <Switch
                checked={modelType === "quantum"}
                onCheckedChange={(checked) => setModelType(checked ? "quantum" : "classical")}
                data-testid="switch-model-type"
              />
              <span className={`text-sm font-medium flex items-center gap-2 ${modelType === "quantum" ? "text-quantum" : "text-muted-foreground"}`}>
                <div className={`w-2 h-2 rounded-full ${modelType === "quantum" ? "bg-quantum animate-pulse" : "bg-muted-foreground"}`} />
                Quantum
              </span>
            </div>
          </div>

          {metricsData && (
            <Badge variant="outline" className="gap-2 bg-success/10 border-success/20 text-success text-sm py-2 px-4" data-testid="badge-improvement">
              <TrendingUp className="w-4 h-4" />
              +{metricsData.improvement.accuracy.toFixed(1)}% Accuracy with Quantum
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-1 flex items-center justify-center">
            {predictionLoading ? (
              <Card className="w-full">
                <CardContent className="p-12 flex items-center justify-center">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-sm text-muted-foreground">Loading prediction...</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <FogGauge
                probability={activePrediction?.probability || 0}
                severity={activePrediction?.severity || "none"}
                modelType={modelType}
                distance={activePrediction?.distance}
              />
            )}
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {weatherLoading ? (
              <>
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-24 bg-muted rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              <>
                <WeatherCard
                  title="Temperature"
                  value={weatherData?.current.temperature || 0}
                  unit="°C"
                  icon={Thermometer}
                  color="text-chart-3"
                />
                <WeatherCard
                  title="Humidity"
                  value={weatherData?.current.humidity || 0}
                  unit="%"
                  icon={Droplets}
                  color="text-chart-1"
                />
                <WeatherCard
                  title="Visibility"
                  value={(weatherData?.current.visibility || 0) / 1000}
                  unit="km"
                  icon={Eye}
                  color="text-chart-2"
                />
                <WeatherCard
                  title="Wind Speed"
                  value={weatherData?.current.windSpeed || 0}
                  unit="m/s"
                  icon={Wind}
                  color="text-chart-4"
                />
              </>
            )}
          </div>
        </div>

        {historyData && historyData.length > 0 && (
          <div className="mb-8">
            <PredictionChart data={historyData} />
          </div>
        )}

        {metricsData && (
          <div className="mb-8">
            <MetricsComparison
              classical={metricsData.classical}
              quantum={metricsData.quantum}
              improvement={metricsData.improvement}
            />
          </div>
        )}

        <div className="text-center text-xs text-muted-foreground mt-8 pb-4">
          <p>Data updates every 10 seconds • Weather refresh: 30 seconds</p>
          <p className="mt-1">Powered by OpenWeatherMap API & Quantum Optimization</p>
        </div>
      </main>
    </div>
  );
}
