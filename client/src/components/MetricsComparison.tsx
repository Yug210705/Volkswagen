import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface MetricsComparisonProps {
  classical: {
    accuracy: number;
    rmse: number;
    inferenceTime: number;
  };
  quantum: {
    accuracy: number;
    rmse: number;
    inferenceTime: number;
  };
  improvement: {
    accuracy: number;
    rmse: number;
    inferenceTime: number;
  };
}

export function MetricsComparison({ classical, quantum, improvement }: MetricsComparisonProps) {
  const MetricRow = ({ 
    label, 
    classical, 
    quantum, 
    improvement, 
    unit, 
    inverse = false 
  }: { 
    label: string; 
    classical: number; 
    quantum: number; 
    improvement: number; 
    unit: string;
    inverse?: boolean;
  }) => {
    const isImprovement = inverse ? improvement < 0 : improvement > 0;
    const maxValue = Math.max(classical, quantum);
    const classicalWidth = (classical / maxValue) * 100;
    const quantumWidth = (quantum / maxValue) * 100;

    return (
      <div className="space-y-3" data-testid={`metric-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <div className="flex items-center gap-2">
            {isImprovement ? (
              <TrendingUp className="w-4 h-4 text-success" data-testid="icon-improvement" />
            ) : (
              <TrendingDown className="w-4 h-4 text-destructive" data-testid="icon-decline" />
            )}
            <span className={`text-sm font-mono font-semibold ${isImprovement ? "text-success" : "text-destructive"}`} data-testid="improvement-value">
              {improvement > 0 ? "+" : ""}{improvement.toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-20 font-medium">Classical</span>
            <div className="flex-1 bg-card-border rounded-full h-6 overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full flex items-center justify-end px-3 transition-all duration-500"
                style={{ width: `${classicalWidth}%` }}
              >
                <span className="text-xs font-mono font-semibold text-primary-foreground" data-testid="classical-value">
                  {classical.toFixed(inverse ? 0 : 2)}{unit}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-20 font-medium">Quantum</span>
            <div className="flex-1 bg-card-border rounded-full h-6 overflow-hidden">
              <div 
                className="h-full bg-quantum rounded-full flex items-center justify-end px-3 transition-all duration-500"
                style={{ width: `${quantumWidth}%` }}
              >
                <span className="text-xs font-mono font-semibold text-quantum-foreground" data-testid="quantum-value">
                  {quantum.toFixed(inverse ? 0 : 2)}{unit}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <Card data-testid="metrics-comparison">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5 text-primary" />
          <CardTitle className="text-xl font-semibold">Performance Metrics</CardTitle>
        </div>
        <Badge variant="outline" className="gap-2 bg-quantum/10 border-quantum/20 text-quantum" data-testid="badge-quantum">
          <div className="w-2 h-2 rounded-full bg-quantum animate-pulse" />
          Quantum Enhanced
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6">
        <MetricRow
          label="Model Accuracy"
          classical={classical.accuracy}
          quantum={quantum.accuracy}
          improvement={improvement.accuracy}
          unit="%"
        />
        <MetricRow
          label="RMSE"
          classical={classical.rmse}
          quantum={quantum.rmse}
          improvement={improvement.rmse}
          unit=""
          inverse={true}
        />
        <MetricRow
          label="Inference Time"
          classical={classical.inferenceTime}
          quantum={quantum.inferenceTime}
          improvement={improvement.inferenceTime}
          unit="ms"
          inverse={true}
        />
      </CardContent>
    </Card>
  );
}
