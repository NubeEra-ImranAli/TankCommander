import { BLUETOOTH_SERVICE_UUID, BLUETOOTH_CHARACTERISTIC_UUID } from "@shared/schema";

export class BluetoothManager {
  private device: BluetoothDevice | null = null;
  private characteristic: BluetoothRemoteGATTCharacteristic | null = null;
  private onMessageCallback: ((message: string) => void) | null = null;

  async scan(): Promise<BluetoothDevice> {
    if (!navigator.bluetooth) {
      throw new Error("Web Bluetooth API is not available in this browser");
    }

    try {
      this.device = await navigator.bluetooth.requestDevice({
        filters: [{ services: [BLUETOOTH_SERVICE_UUID] }],
        optionalServices: [BLUETOOTH_SERVICE_UUID]
      });

      return this.device;
    } catch (error) {
      throw new Error(`Failed to scan for devices: ${error}`);
    }
  }

  async connect(device: BluetoothDevice): Promise<void> {
    try {
      this.device = device;
      
      const server = await device.gatt?.connect();
      if (!server) throw new Error("Failed to connect to GATT server");

      const service = await server.getPrimaryService(BLUETOOTH_SERVICE_UUID);
      this.characteristic = await service.getCharacteristic(BLUETOOTH_CHARACTERISTIC_UUID);

      await this.characteristic.startNotifications();
      this.characteristic.addEventListener('characteristicvaluechanged', this.handleNotification.bind(this));

      device.addEventListener('gattserverdisconnected', this.handleDisconnect.bind(this));
    } catch (error) {
      throw new Error(`Failed to connect: ${error}`);
    }
  }

  async disconnect(): Promise<void> {
    if (this.device?.gatt?.connected) {
      this.device.gatt.disconnect();
    }
    this.device = null;
    this.characteristic = null;
  }

  async sendCommand(command: string): Promise<void> {
    if (!this.characteristic) {
      throw new Error("Not connected to device");
    }

    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(command + '\n');
      await this.characteristic.writeValue(data);
    } catch (error) {
      throw new Error(`Failed to send command: ${error}`);
    }
  }

  onMessage(callback: (message: string) => void): void {
    this.onMessageCallback = callback;
  }

  private handleNotification(event: Event): void {
    const target = event.target as BluetoothRemoteGATTCharacteristic;
    const value = target.value;
    if (!value) return;

    const decoder = new TextDecoder();
    const message = decoder.decode(value);
    
    if (this.onMessageCallback) {
      this.onMessageCallback(message.trim());
    }
  }

  private handleDisconnect(): void {
    this.characteristic = null;
    if (this.onMessageCallback) {
      this.onMessageCallback('DISCONNECTED');
    }
  }

  isConnected(): boolean {
    return this.device?.gatt?.connected ?? false;
  }

  getDeviceName(): string | null {
    return this.device?.name ?? null;
  }
}
