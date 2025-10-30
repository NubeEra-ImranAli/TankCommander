import { useState, useEffect, useCallback } from "react";
import { BluetoothManager } from "@/lib/bluetooth";
import { BluetoothConnection } from "@/components/bluetooth-connection";
import { ModeControl } from "@/components/mode-control";
import { TankSelection } from "@/components/tank-selection";
import { ControlButtons } from "@/components/control-buttons";
import { TankStatus } from "@/components/tank-status";
import { StatusFeed } from "@/components/status-feed";
import { FaultAlert } from "@/components/fault-alert";
import { useToast } from "@/hooks/use-toast";
import { 
  getTankLevel, 
  type SystemMode, 
  type TankId, 
  type TankStatus as TankStatusType,
  type StatusMessage,
  type FaultAlert as FaultAlertType,
  type PumpState,
} from "@shared/schema";

const bluetoothManager = new BluetoothManager();

export default function ControlPanel() {
  const { toast } = useToast();
  
  const [isConnected, setIsConnected] = useState(false);
  const [deviceName, setDeviceName] = useState<string | null>(null);
  const [mode, setMode] = useState<SystemMode>("AUTO");
  const [pumpState, setPumpState] = useState<PumpState>("OFF");
  const [selectedTanks, setSelectedTanks] = useState<Set<TankId>>(new Set());
  const [tanks, setTanks] = useState<TankStatusType[]>([
    { id: "T1", distanceCm: 120, level: "EMPTY", selected: false },
    { id: "T2", distanceCm: 80, level: "HALF", selected: false },
    { id: "T3", distanceCm: 150, level: "EMPTY", selected: false },
    { id: "T4", distanceCm: 95, level: "HALF", selected: false },
  ]);
  const [statusMessages, setStatusMessages] = useState<StatusMessage[]>([]);
  const [currentFault, setCurrentFault] = useState<FaultAlertType | null>(null);

  const addStatusMessage = useCallback((type: StatusMessage["type"], message: string) => {
    setStatusMessages(prev => [...prev, { type, message, timestamp: new Date() }]);
  }, []);

  const handleBluetoothMessage = useCallback((message: string) => {
    if (message === "DISCONNECTED") {
      setIsConnected(false);
      setDeviceName(null);
      addStatusMessage("INFO", "Device disconnected");
      return;
    }

    if (message.startsWith("MODE:")) {
      const newMode = message.split(":")[1] as SystemMode;
      setMode(newMode);
      addStatusMessage("MODE", `Mode changed to ${newMode}`);
    } 
    else if (message.startsWith("PUMP:")) {
      const state = message.split(":")[1] as PumpState;
      setPumpState(state);
      addStatusMessage("PUMP", `Pump is ${state}`);
    } 
    else if (message.startsWith("VALVE:")) {
      const valveInfo = message.split(":")[1];
      addStatusMessage("VALVE", `Valve: ${valveInfo}`);
    } 
    else if (message.startsWith("LEVELS:")) {
      const levelsData = message.substring(7);
      const levelPairs = levelsData.split(",");
      
      const updatedTanks = [...tanks];
      levelPairs.forEach(pair => {
        const [tankId, distanceStr] = pair.split("=");
        const distance = parseInt(distanceStr, 10);
        const tankIndex = updatedTanks.findIndex(t => t.id === tankId);
        
        if (tankIndex !== -1) {
          updatedTanks[tankIndex] = {
            ...updatedTanks[tankIndex],
            distanceCm: distance,
            level: getTankLevel(distance),
          };
        }
      });
      
      setTanks(updatedTanks);
    } 
    else if (message.startsWith("T") && message.includes("FULL")) {
      const tankId = message.split(":")[0] as TankId;
      addStatusMessage("TANK", `${tankId} is full`);
    } 
    else if (message === "COMPLETE") {
      addStatusMessage("COMPLETE", "Filling sequence completed successfully");
      toast({
        title: "Operation Complete",
        description: "Tank filling operation has finished",
      });
    } 
    else if (message.startsWith("FAULT_")) {
      const faultType = message as FaultAlertType["type"];
      const fault: FaultAlertType = {
        type: faultType,
        message: message,
        timestamp: new Date(),
      };
      setCurrentFault(fault);
      addStatusMessage("INFO", `FAULT: ${message}`);
    } 
    else {
      addStatusMessage("INFO", message);
    }
  }, [tanks, addStatusMessage, toast]);

  useEffect(() => {
    bluetoothManager.onMessage(handleBluetoothMessage);
  }, [handleBluetoothMessage]);

  const handleScan = async () => {
    try {
      const device = await bluetoothManager.scan();
      await bluetoothManager.connect(device);
      setIsConnected(true);
      setDeviceName(device.name || "ESP32 Controller");
      addStatusMessage("INFO", `Connected to ${device.name || "device"}`);
      toast({
        title: "Connected",
        description: `Successfully connected to ${device.name || "ESP32"}`,
      });
    } catch (error) {
      throw error;
    }
  };

  const handleDisconnect = async () => {
    await bluetoothManager.disconnect();
    setIsConnected(false);
    setDeviceName(null);
    setSelectedTanks(new Set());
    addStatusMessage("INFO", "Disconnected from device");
  };

  const handleModeChange = async (newMode: SystemMode) => {
    if (!isConnected) return;
    
    try {
      await bluetoothManager.sendCommand(newMode);
      setMode(newMode);
      addStatusMessage("MODE", `Switching to ${newMode} mode`);
    } catch (error) {
      toast({
        title: "Command Failed",
        description: "Failed to change mode",
        variant: "destructive",
      });
    }
  };

  const handleTankToggle = (tankId: TankId) => {
    if (!isConnected) return;

    const newSelected = new Set(selectedTanks);
    if (newSelected.has(tankId)) {
      newSelected.delete(tankId);
    } else {
      newSelected.add(tankId);
    }
    setSelectedTanks(newSelected);

    const command = tankId.replace("T", "TANK");
    bluetoothManager.sendCommand(command).catch(() => {
      toast({
        title: "Command Failed",
        description: `Failed to select ${tankId}`,
        variant: "destructive",
      });
    });
  };

  const handleStart = async () => {
    if (!isConnected || selectedTanks.size === 0) return;

    try {
      await bluetoothManager.sendCommand("START");
      addStatusMessage("INFO", "Starting filling sequence");
      toast({
        title: "Started",
        description: "Filling operation initiated",
      });
    } catch (error) {
      toast({
        title: "Command Failed",
        description: "Failed to start operation",
        variant: "destructive",
      });
    }
  };

  const handleStop = async () => {
    if (!isConnected) return;

    try {
      await bluetoothManager.sendCommand("STOP");
      setSelectedTanks(new Set());
      addStatusMessage("INFO", "Emergency stop activated");
      toast({
        title: "Stopped",
        description: "All operations halted",
        variant: "destructive",
      });
    } catch (error) {
      toast({
        title: "Command Failed",
        description: "Failed to stop operation",
        variant: "destructive",
      });
    }
  };

  const handleDismissFault = () => {
    setCurrentFault(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold">Tank Control System</h1>
          <p className="text-sm text-muted-foreground">
            ESP32 Bluetooth Control Panel
          </p>
        </header>

        <div className="space-y-6">
          <BluetoothConnection
            isConnected={isConnected}
            deviceName={deviceName}
            onScan={handleScan}
            onDisconnect={handleDisconnect}
          />

          {isConnected && (
            <>
              <ModeControl
                mode={mode}
                onModeChange={handleModeChange}
                disabled={false}
              />

              <TankSelection
                selectedTanks={selectedTanks}
                onTankToggle={handleTankToggle}
                disabled={false}
              />

              <ControlButtons
                onStart={handleStart}
                onStop={handleStop}
                disabled={false}
                canStart={selectedTanks.size > 0}
              />

              <TankStatus tanks={tanks} />

              <StatusFeed messages={statusMessages} />
            </>
          )}
        </div>
      </div>

      <FaultAlert fault={currentFault} onDismiss={handleDismissFault} />
    </div>
  );
}
