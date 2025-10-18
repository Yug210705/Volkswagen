import { useEffect, useState } from "react";
import { Cloud, AlertTriangle, CheckCircle } from "lucide-react";

interface FogGaugeProps {
  probability: number;
  severity: "none" | "light" | "moderate" | "heavy";
  modelType: "classical" | "quantum";
  distance?: number;
}

export function FogGauge({ probability, severity, modelType, distance }: FogGaugeProps) {
  const [displayProbability, setDisplayProbability] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDisplayProbability(probability);
    }, 100);
    return () => clearTimeout(timer);
  }, [probability]);

  const getColor = () => {
    if (probability < 25) return "text-success";
    if (probability < 50) return "text-chart-3";
    if (probability < 75) return "text-warning";
    return "text-destructive";
  };

  const getGradient = () => {
    if (probability < 25) return "from-success/20 to-success/5";
    if (probability < 50) return "from-chart-3/20 to-chart-3/5";
    if (probability < 75) return "from-warning/20 to-warning/5";
    return "from-destructive/20 to-destructive/5";
  };

  const getIcon = () => {
    if (probability < 25) return <CheckCircle className="w-8 h-8 text-success" data-testid="icon-clear" />;
    if (probability < 75) return <Cloud className="w-8 h-8 text-warning" data-testid="icon-fog" />;
    return <AlertTriangle className="w-8 h-8 text-destructive animate-pulse" data-testid="icon-alert" />;
  };

  const circumference = 2 * Math.PI * 120;
  const offset = circumference - (displayProbability / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center" data-testid="fog-gauge">
      <div className="relative w-80 h-80">
        <svg className="w-full h-full transform -rotate-90" data-testid="gauge-svg">
          <circle
            cx="160"
            cy="160"
            r="120"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            className="text-border"
          />
          <circle
            cx="160"
            cy="160"
            r="120"
            stroke="currentColor"
            strokeWidth="16"
            fill="none"
            className={getColor()}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 1s ease-in-out",
              filter: probability > 50 ? "drop-shadow(0 0 8px currentColor)" : "none"
            }}
          />
        </svg>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className={`mb-4 bg-gradient-to-b ${getGradient()} p-4 rounded-full`}>
            {getIcon()}
          </div>
          <div className={`text-6xl font-bold font-mono ${getColor()}`} data-testid="probability-value">
            {Math.round(displayProbability)}%
          </div>
          <div className="text-sm text-muted-foreground mt-2 font-medium" data-testid="probability-label">
            FOG PROBABILITY
          </div>
          {distance !== undefined && distance > 0 && (
            <div className="text-xs text-muted-foreground mt-1 font-mono" data-testid="distance-value">
              {distance}m ahead
            </div>
          )}
          <div className="mt-3 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${modelType === "quantum" ? "bg-quantum animate-pulse" : "bg-primary"}`} data-testid={`indicator-${modelType}`} />
            <span className="text-xs font-medium uppercase tracking-wide" data-testid="model-type">
              {modelType === "quantum" ? "Quantum Optimized" : "Classical ML"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
