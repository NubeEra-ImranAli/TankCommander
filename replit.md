# Tank Control System - ESP32 Bluetooth PWA

## Overview
A Progressive Web App (PWA) for controlling an ESP32-based industrial tank filling system via Bluetooth. The app provides real-time monitoring, control, and fault detection for automated tank filling operations.

## Features

### Core Functionality
- **Bluetooth Connectivity**: Web Bluetooth API integration for ESP32 communication
- **Tank Selection**: Select up to 4 tanks (T1-T4) for filling operations
- **Operation Modes**: Toggle between AUTO and MANUAL modes
- **Real-time Monitoring**: Live tank level readings (Empty/Half/Full status)
- **Control Operations**: Start/Stop filling sequences with emergency stop
- **Status Feed**: Live system status messages and operation logs
- **Fault Detection**: Automatic alerts for dry-run and valve failures
- **PWA Support**: Installable on Android home screen for app-like experience

### Bluetooth Command Protocol

**Commands sent to ESP32:**
- `TANK1`, `TANK2`, `TANK3`, `TANK4` - Select tanks for filling
- `START` - Begin filling sequence (AUTO mode, pump ON)
- `STOP` - Emergency stop (pump OFF, all valves closed)
- `AUTO` - Switch to AUTO mode
- `MANUAL` - Switch to MANUAL mode

**Messages received from ESP32:**
- `MODE:AUTO` / `MODE:MANUAL` - Mode status updates
- `PUMP:ON` / `PUMP:OFF` - Pump state
- `VALVE:T1_OPEN` / `VALVE:T1_CLOSED` - Valve operations
- `LEVELS:T1=120,T2=80,T3=150,T4=95` - Tank level readings (every 2s)
- `T1:FULL`, `T2:FULL`, etc. - Tank full notifications
- `COMPLETE` - Filling sequence finished
- `FAULT_DRYRUN` - No flow detected fault
- `FAULT_VALVE` - Valve malfunction fault

### Tank Level Thresholds
- **Full**: 0-50 cm (from sensor)
- **Half**: 51-100 cm
- **Empty**: 101+ cm

## Technical Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS with Shadcn UI components
- Web Bluetooth API for ESP32 communication
- Wouter for routing
- PWA manifest with service worker

### Design System
- Industrial HMI-inspired interface
- Roboto font family (primary) and Roboto Mono (data display)
- Material Design influenced control components
- Touch-optimized for mobile devices
- Responsive grid layouts (2x2 for tanks and status)

## Project Structure

```
client/
├── src/
│   ├── components/
│   │   ├── bluetooth-connection.tsx  # BLE device scanning & pairing
│   │   ├── mode-control.tsx          # AUTO/MANUAL toggle
│   │   ├── tank-selection.tsx        # 4-tank selection grid
│   │   ├── control-buttons.tsx       # Start/Stop controls
│   │   ├── tank-status.tsx           # Tank level displays
│   │   ├── status-feed.tsx           # Live message log
│   │   └── fault-alert.tsx           # Fault notification dialog
│   ├── lib/
│   │   └── bluetooth.ts              # Bluetooth manager class
│   ├── pages/
│   │   └── control-panel.tsx         # Main control panel page
│   └── App.tsx
├── index.html
shared/
└── schema.ts                         # TypeScript interfaces
public/
├── manifest.json                     # PWA manifest
└── sw.js                            # Service worker
```

## Recent Changes
- 2025-10-30: Initial implementation of ESP32 tank control PWA
  - Created complete control panel interface with all components
  - Implemented Web Bluetooth API integration
  - Added real-time tank level monitoring
  - Built fault detection and alert system
  - Configured PWA for Android installation

## User Preferences
- Industrial control panel aesthetic
- Mobile-first, touch-optimized design
- Real-time status updates
- Clear visual feedback for all operations

## Development

### Running the Application
The app uses a single workflow "Start application" that runs:
```bash
npm run dev
```

This starts both the Express backend (serving static files) and Vite frontend development server.

### Installing on Android
1. Open the app in Chrome browser on Android
2. Tap the menu and select "Install app" or "Add to Home Screen"
3. The PWA will appear as a standalone app icon

### ESP32 Requirements
- Bluetooth Low Energy (BLE) enabled
- Service UUID: `0000ffe0-0000-1000-8000-00805f9b34fb`
- Characteristic UUID: `0000ffe1-0000-1000-8000-00805f9b34fb`
- Commands must be terminated with `\n` (newline)
- Send LEVELS data every 2 seconds
- Send status updates as operations occur

## Notes
- Web Bluetooth API requires HTTPS or localhost
- Only works in Chrome/Edge browsers on Android/Desktop
- No backend database needed - all state is client-side
- Real-time Bluetooth communication for all operations
