# Design Guidelines: ESP32 Bluetooth Tank Control PWA

## Design Approach

**System**: Material Design with Industrial HMI (Human-Machine Interface) influences

**Rationale**: This is a functional control application requiring clear visual feedback, reliable state indication, and industrial-grade usability. Material Design provides excellent component patterns for real-time controls, while industrial HMI principles ensure safety-critical operations are intuitive.

**Key Principles**:
- Immediate visual feedback for all control actions
- Clear differentiation between active/inactive states
- High-contrast, touch-optimized interface
- Status-first information hierarchy

## Core Design Elements

### A. Typography

**Font Family**: 
- Primary: 'Roboto' (Google Fonts) - proven readability for technical interfaces
- Monospace: 'Roboto Mono' for numerical data and status codes

**Type Scale**:
- Page Title: text-2xl font-bold (24px) - Connection status header
- Section Headers: text-lg font-semibold (18px) - "Tank Selection", "Controls", "Status"
- Button Labels: text-base font-medium (16px) - All interactive controls
- Status Text: text-sm font-normal (14px) - Real-time updates
- Data Values: text-lg font-mono (18px) - Tank levels, sensor readings
- Alert Text: text-base font-semibold (16px) - Fault messages

### B. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, and 8** (0.5rem, 1rem, 1.5rem, 2rem)

**Container Structure**:
- Main container: max-w-2xl mx-auto (optimal for mobile-first control panel)
- Section padding: p-6 (mobile), p-8 (desktop)
- Component spacing: space-y-6 between major sections
- Button groups: gap-4 for grid layouts

**Grid Patterns**:
- Tank buttons: grid grid-cols-2 gap-4 (2x2 grid)
- Control buttons: grid grid-cols-2 gap-4 (Start/Stop side-by-side)
- Tank status cards: grid grid-cols-1 md:grid-cols-2 gap-4

### C. Component Library

#### Connection Section
- Bluetooth scan button: Large, prominent, w-full
- Device list: Scrollable container with individual device cards
- Connection status indicator: Badge with pulsing animation when connecting
- Status text: Clear "Connected to [Device]" or "Not Connected"

#### Tank Selection Controls
- Four tank buttons in 2x2 grid layout
- Each button: Rounded corners (rounded-lg), substantial padding (p-6)
- Selected state: Elevated appearance with stronger border treatment
- Unselected state: Subtle border, muted appearance
- Tank label: Large, centered text with tank number
- Touch target: Minimum 44x44px for mobile usability

#### Mode Toggle Switch
- Single toggle switch for Auto/Manual mode
- Current mode label displayed prominently above or beside switch
- Switch styled with Material Design toggle pattern
- Active state clearly differentiated with fill and position

#### Control Buttons
- Start button: Full-width or 50% width in grid, substantial height (h-14)
- Stop button: Emergency-red treatment, equal prominence to Start
- Rounded corners (rounded-lg) for friendly appearance
- Icon + text label for clarity (play icon + "START", stop icon + "STOP")

#### Tank Status Display
- Four status cards, one per tank
- Each card contains:
  - Tank number (T1, T2, T3, T4)
  - Current level indicator (Empty/Half/Full) with visual bar or gauge
  - Numerical reading in cm (from sensor)
- Visual level indicators: Progress bar or circular gauge
- Status badge: Color-coded for Empty/Half/Full (avoid specific colors per guidelines, but use clear differentiation)

#### Live Status Feed
- Scrollable message log or fixed status panel
- Status items show:
  - Pump state (ON/OFF)
  - Current valve operation (VALVE:T1_OPEN)
  - Completion messages
- Timestamp for each status update
- Auto-scroll to latest message

#### Alert/Fault Notifications
- Modal overlay or prominent banner for fault conditions
- Large icon indicating fault type
- Clear fault message (FAULT_DRYRUN, FAULT_VALVE)
- Dismiss button to acknowledge fault
- Visual urgency without relying on color alone

### D. Interaction Patterns

**Touch Optimization**:
- All interactive elements minimum 44x44px
- Generous padding around tap targets (p-4 minimum)
- Clear visual feedback on touch/press (subtle scale or opacity change)

**State Feedback**:
- Tank selection: Instant visual change on tap
- Mode switch: Smooth transition animation (150ms)
- Button press: Immediate pressed state, then release
- Connection status: Live updating with subtle animation

**Loading States**:
- Bluetooth scanning: Loading spinner with "Scanning..." text
- Connecting: Progress indicator
- Operation in progress: Disable controls with visual indication

**Real-time Updates**:
- Tank levels update every 2 seconds
- Status messages append to feed instantly
- No page refresh required for any operation

## Application Structure

### Single-Page Layout (No Scrolling Required)

**Header Section** (fixed at top):
- App title: "Tank Control System"
- Bluetooth connection status badge
- Connection button (when not connected)

**Main Content** (vertically stacked, viewport height optimized):

1. **Connection Panel** (collapsible when connected):
   - Scan button
   - Device list (when scanning)
   - Connection status

2. **Mode Control** (always visible):
   - Auto/Manual toggle switch
   - Current mode display

3. **Tank Selection Grid** (2x2):
   - Four tank buttons

4. **Operation Controls**:
   - Start and Stop buttons (side-by-side)

5. **Tank Status Dashboard** (2x2 grid or stacked):
   - Four tank status cards with levels

6. **Live Status Panel**:
   - Recent operations log
   - Current system state

**Responsive Behavior**:
- Mobile (base): Single column, full width components
- Tablet/Desktop (md:): Two-column grids where appropriate
- All content should fit within viewport without vertical scroll in active operation mode

## Visual Hierarchy

**Primary Focus**: Tank selection and control buttons (largest, most prominent)
**Secondary Focus**: Tank status displays and mode toggle
**Tertiary Focus**: Connection status and live feed

**Elevation/Depth**:
- Active controls: Elevated appearance
- Status displays: Subtle card treatment
- Background: Flat, minimal distraction

## PWA-Specific Considerations

**Installation**:
- Clear "Install App" prompt for first-time users
- App icon: Simple tank/controller symbol
- Splash screen: App name with icon

**Offline State**:
- Clear message when Bluetooth connection lost
- Disable controls gracefully
- Show last known tank levels with timestamp

**Performance**:
- Instant response to all button taps
- Smooth animations (60fps)
- Efficient Bluetooth message handling

This design creates a professional, industrial-grade control interface optimized for mobile use while maintaining clarity and safety in operation.