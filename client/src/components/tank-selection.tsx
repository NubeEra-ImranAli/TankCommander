import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Container } from "lucide-react";
import type { TankId } from "@shared/schema";

interface TankSelectionProps {
  selectedTanks: Set<TankId>;
  onTankToggle: (tankId: TankId) => void;
  disabled: boolean;
}

const TANKS: TankId[] = ["T1", "T2", "T3", "T4"];

const TANK_LABELS: Record<TankId, string> = {
  T1: "Tank 1",
  T2: "Tank 2",
  T3: "Tank 3",
  T4: "Tank 4",
};

export function TankSelection({ selectedTanks, onTankToggle, disabled }: TankSelectionProps) {
  return (
    <Card data-testid="card-tank-selection">
      <CardHeader>
        <CardTitle className="text-lg">Tank Selection</CardTitle>
        <CardDescription className="text-sm">
          Select tanks to fill ({selectedTanks.size} selected)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {TANKS.map((tankId) => {
            const isSelected = selectedTanks.has(tankId);
            return (
              <Button
                key={tankId}
                variant={isSelected ? "default" : "outline"}
                className={`h-24 flex-col gap-2 text-base ${
                  isSelected ? "toggle-elevate toggle-elevated" : ""
                }`}
                onClick={() => onTankToggle(tankId)}
                disabled={disabled}
                data-testid={`button-tank-${tankId.toLowerCase()}`}
              >
                <Container className="h-8 w-8" />
                <span className="font-semibold">{TANK_LABELS[tankId]}</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
