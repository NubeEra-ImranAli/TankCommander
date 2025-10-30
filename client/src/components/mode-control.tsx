import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Settings2 } from "lucide-react";
import type { SystemMode } from "@shared/schema";

interface ModeControlProps {
  mode: SystemMode;
  onModeChange: (mode: SystemMode) => void;
  disabled: boolean;
}

export function ModeControl({ mode, onModeChange, disabled }: ModeControlProps) {
  const isAuto = mode === "AUTO";

  const handleToggle = (checked: boolean) => {
    onModeChange(checked ? "AUTO" : "MANUAL");
  };

  return (
    <Card data-testid="card-mode-control">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-lg">Operation Mode</CardTitle>
          <CardDescription className="text-sm">
            {isAuto ? "Automatic filling sequence" : "Manual control"}
          </CardDescription>
        </div>
        <Badge 
          variant={isAuto ? "default" : "secondary"}
          className="min-w-[70px] justify-center"
          data-testid="badge-current-mode"
        >
          <Settings2 className="h-3 w-3 mr-1" />
          {mode}
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="mode-switch" className="text-base font-medium">
            {isAuto ? "Auto Mode Active" : "Manual Mode Active"}
          </Label>
          <Switch
            id="mode-switch"
            checked={isAuto}
            onCheckedChange={handleToggle}
            disabled={disabled}
            data-testid="switch-mode"
          />
        </div>
      </CardContent>
    </Card>
  );
}
