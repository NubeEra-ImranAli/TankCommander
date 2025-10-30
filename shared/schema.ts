import { z } from "zod";

export type SystemMode = "AUTO" | "MANUAL";
export type TankId = "T1" | "T2" | "T3" | "T4";
export type TankLevel = "EMPTY" | "HALF" | "FULL";
export type PumpState = "ON" | "OFF";
export type ValveState = "OPEN" | "CLOSED";

export interface TankStatus {
  id: TankId;
  distanceCm: number;
  level: TankLevel;
  selected: boolean;
}

export interface SystemStatus {
  mode: SystemMode;
  pumpState: PumpState;
  connectedDevice: string | null;
  isConnected: boolean;
}

export interface StatusMessage {
  timestamp: Date;
  type: "MODE" | "PUMP" | "VALVE" | "TANK" | "COMPLETE" | "INFO";
  message: string;
}

export type FaultType = "FAULT_DRYRUN" | "FAULT_VALVE";

export interface FaultAlert {
  type: FaultType;
  message: string;
  timestamp: Date;
}

export const TANK_THRESHOLD = {
  FULL: 50,
  HALF: 100,
} as const;

export function getTankLevel(distanceCm: number): TankLevel {
  if (distanceCm <= TANK_THRESHOLD.FULL) return "FULL";
  if (distanceCm <= TANK_THRESHOLD.HALF) return "HALF";
  return "EMPTY";
}

export const BLUETOOTH_SERVICE_UUID = "0000ffe0-0000-1000-8000-00805f9b34fb";
export const BLUETOOTH_CHARACTERISTIC_UUID = "0000ffe1-0000-1000-8000-00805f9b34fb";
