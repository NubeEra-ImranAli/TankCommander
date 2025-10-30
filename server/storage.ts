// This PWA is client-only with no backend database
// All state is managed in the frontend via Bluetooth

export interface IStorage {
  // No storage methods needed for this application
}

export class MemStorage implements IStorage {
  constructor() {
    // Empty implementation - no server-side storage needed
  }
}

export const storage = new MemStorage();
