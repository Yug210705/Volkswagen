import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface WeatherCardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  color?: string;
}

export function WeatherCard({ title, value, unit, icon: Icon, trend, color = "text-primary" }: WeatherCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm text-muted-foreground font-medium mb-2" data-testid="card-title">
              {title}
            </p>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-bold font-mono ${color}`} data-testid="card-value">
                {typeof value === 'number' ? value.toFixed(1) : value}
              </span>
              <span className="text-sm text-muted-foreground font-mono" data-testid="card-unit">
                {unit}
              </span>
            </div>
            {trend && (
              <div className="mt-2 flex items-center gap-1">
                <div className={`text-xs font-medium ${
                  trend === "up" ? "text-chart-3" : 
                  trend === "down" ? "text-chart-2" : 
                  "text-muted-foreground"
                }`} data-testid="card-trend">
                  {trend === "up" && "↑ Rising"}
                  {trend === "down" && "↓ Falling"}
                  {trend === "stable" && "→ Stable"}
                </div>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-lg bg-card-border/50 ${color}`} data-testid="card-icon">
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
