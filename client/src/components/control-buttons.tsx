import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, StopCircle } from "lucide-react";

interface ControlButtonsProps {
  onStart: () => void;
  onStop: () => void;
  disabled: boolean;
  canStart: boolean;
}

export function ControlButtons({ onStart, onStop, disabled, canStart }: ControlButtonsProps) {
  return (
    <Card data-testid="card-control-buttons">
      <CardHeader>
        <CardTitle className="text-lg">System Controls</CardTitle>
        <CardDescription className="text-sm">
          Start or stop the filling operation
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <Button
            size="lg"
            onClick={onStart}
            disabled={disabled || !canStart}
            className="h-14"
            data-testid="button-start"
          >
            <Play className="h-5 w-5 mr-2" />
            START
          </Button>
          <Button
            size="lg"
            variant="destructive"
            onClick={onStop}
            disabled={disabled}
            className="h-14"
            data-testid="button-stop"
          >
            <StopCircle className="h-5 w-5 mr-2" />
            STOP
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
