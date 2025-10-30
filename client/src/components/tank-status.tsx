import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Droplets } from "lucide-react";
import type { TankStatus as TankStatusType, TankLevel } from "@shared/schema";

interface TankStatusProps {
  tanks: TankStatusType[];
}

const LEVEL_CONFIG: Record<TankLevel, { label: string; variant: "default" | "secondary" | "destructive"; progress: number }> = {
  FULL: { label: "Full", variant: "default", progress: 100 },
  HALF: { label: "Half", variant: "secondary", progress: 50 },
  EMPTY: { label: "Empty", variant: "destructive", progress: 0 },
};

export function TankStatus({ tanks }: TankStatusProps) {
  return (
    <Card data-testid="card-tank-status">
      <CardHeader>
        <CardTitle className="text-lg">Tank Levels</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tanks.map((tank) => {
            const config = LEVEL_CONFIG[tank.level];
            return (
              <div 
                key={tank.id}
                className="p-4 border rounded-md space-y-3 hover-elevate"
                data-testid={`status-tank-${tank.id.toLowerCase()}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{tank.id}</span>
                  </div>
                  <Badge 
                    variant={config.variant}
                    data-testid={`badge-level-${tank.id.toLowerCase()}`}
                  >
                    {config.label}
                  </Badge>
                </div>
                
                <Progress 
                  value={config.progress} 
                  className="h-2"
                  data-testid={`progress-${tank.id.toLowerCase()}`}
                />
                
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Distance</span>
                  <span className="font-mono font-medium" data-testid={`text-distance-${tank.id.toLowerCase()}`}>
                    {tank.distanceCm} cm
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
