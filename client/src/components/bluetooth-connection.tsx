import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bluetooth, BluetoothConnected, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BluetoothConnectionProps {
  isConnected: boolean;
  deviceName: string | null;
  onScan: () => Promise<void>;
  onDisconnect: () => Promise<void>;
}

export function BluetoothConnection({ 
  isConnected, 
  deviceName, 
  onScan, 
  onDisconnect 
}: BluetoothConnectionProps) {
  const [isScanning, setIsScanning] = useState(false);
  const { toast } = useToast();

  const handleScan = async () => {
    setIsScanning(true);
    try {
      await onScan();
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: error instanceof Error ? error.message : "Could not connect to device",
        variant: "destructive",
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await onDisconnect();
      toast({
        title: "Disconnected",
        description: "Device disconnected successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to disconnect",
        variant: "destructive",
      });
    }
  };

  return (
    <Card data-testid="card-bluetooth-connection">
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 pb-4">
        <div className="space-y-1">
          <CardTitle className="text-lg">Bluetooth Connection</CardTitle>
          <CardDescription className="text-sm">
            {isConnected ? `Connected to ${deviceName}` : "Connect to ESP32 controller"}
          </CardDescription>
        </div>
        {isConnected ? (
          <Badge 
            variant="secondary" 
            className="bg-chart-2/10 text-chart-2 border-chart-2/20"
            data-testid="badge-connected"
          >
            <BluetoothConnected className="h-3 w-3 mr-1" />
            Connected
          </Badge>
        ) : (
          <Badge 
            variant="secondary" 
            className="bg-muted text-muted-foreground"
            data-testid="badge-disconnected"
          >
            <Bluetooth className="h-3 w-3 mr-1" />
            Not Connected
          </Badge>
        )}
      </CardHeader>
      <CardContent>
        {isConnected ? (
          <Button 
            variant="outline" 
            onClick={handleDisconnect} 
            className="w-full"
            data-testid="button-disconnect"
          >
            Disconnect
          </Button>
        ) : (
          <Button 
            onClick={handleScan} 
            disabled={isScanning}
            className="w-full"
            data-testid="button-scan"
          >
            {isScanning ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <Bluetooth className="h-4 w-4 mr-2" />
                Scan & Connect
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
