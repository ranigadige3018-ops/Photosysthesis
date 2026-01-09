# Rani - Frontend Prompts
## The Architects: Photosynthesis Simulation

These prompts are designed to be used with AI coding assistants to implement each frontend task.

---

## MVP Prompts

### Prompt R1: Project Setup & Configuration

```
Create a React + Vite project for a photosynthesis simulation with the following setup:

1. Initialize project:
   npm create vite@latest photosynthesis-sim -- --template react
   cd photosynthesis-sim

2. Install dependencies:
   npm install three @react-three/fiber @react-three/drei
   npm install chart.js react-chartjs-2 zustand lucide-react
   npm install -D tailwindcss postcss autoprefixer

3. Configure Tailwind CSS:
   - Initialize with: npx tailwindcss init -p
   - Update tailwind.config.js content paths
   - Add custom color palette (nature greens, earth tones):
     primary: { 50: '#f0fdf4', 500: '#22c55e', 600: '#16a34a', 700: '#15803d' }
     secondary: { 100: '#fef3c7', 500: '#f59e0b' }

4. Create folder structure:
   src/
   ├── components/
   │   ├── ui/
   │   ├── controls/
   │   ├── viewport/
   │   ├── charts/
   │   └── ai/
   ├── hooks/
   ├── lib/
   ├── stores/
   └── styles/

5. Update index.css with Tailwind directives and base styles:
   - Import Inter font from Google Fonts
   - Set default body styles
   - Add CSS custom properties for colors

6. Create a basic App.jsx with placeholder text to verify setup works

7. Add .env file with VITE_OPENROUTER_API_KEY placeholder
```

---

### Prompt R2: 3D Plant Scene Setup

```
Create a Three.js 3D scene for a plant simulation using React Three Fiber.

Create the following components:

1. src/components/viewport/PlantScene.jsx:
   - Canvas component from @react-three/fiber
   - Set camera position to [5, 5, 5], looking at origin
   - Add OrbitControls from @react-three/drei (enable damping)
   - Render Plant, Environment, and Lighting components
   - Add fog for depth effect

2. src/components/viewport/Plant.jsx:
   - Receive props: { growthFactor, healthFactor } (both 0-1)
   - Create stem using <mesh> with CylinderGeometry
     - Base height: 2, scale Y by growthFactor (0.5 to 2)
     - Green color that shifts to yellow as healthFactor decreases
   - Create 4 leaves using <mesh> with PlaneGeometry
     - Position around stem at different heights
     - Slight rotation for natural look
     - Scale with growthFactor
   - Use useFrame hook to add subtle animation (gentle sway)

3. src/components/viewport/Environment.jsx:
   - Ground plane: 10x10, brown/soil colored material
   - Position at y: -0.5 (below plant base)
   - Add Environment component from drei for ambient lighting

4. src/components/viewport/Lighting.jsx:
   - Receive prop: { intensity } (0-100)
   - Directional light (sun) - intensity scales with prop
   - Position at [5, 10, 5]
   - Ambient light at low intensity (0.2) for fill
   - Cast shadows if performance allows

5. Add reset camera button that smoothly animates back to default view

Export PlantScene as the main component to embed in the layout.
```

---

### Prompt R3: Plant Growth Animation

```
Enhance the Plant component with smooth growth and health animations.

Update src/components/viewport/Plant.jsx:

1. Add react-spring for smooth animations:
   npm install @react-spring/three

2. Use useSpring for growth transitions:
   const { scale } = useSpring({
     scale: growthFactor,
     config: { tension: 50, friction: 20 }
   })

3. Color interpolation based on health:
   - Health 1.0: #22c55e (green-500)
   - Health 0.5: #eab308 (yellow-500)
   - Health 0.0: #92400e (amber-800, brown/dead)
   - Use THREE.Color for lerping

4. Add wilting effect for low health or extreme temperature:
   - Leaves droop (rotate downward)
   - Stem bends slightly
   - Use useSpring for smooth transition

5. Subtle idle animation:
   - Gentle swaying motion using useFrame
   - Leaves flutter slightly
   - Based on sin(time) for smooth loop

Props interface:
{
  growthFactor: number,  // 0.5 to 2.0 (plant scale)
  healthFactor: number,  // 0 to 1 (color/wilting)
  isGrowing: boolean     // for particle effects
}
```

---

### Prompt R4: Environmental Controls Panel

```
Create the left sidebar control panel with sliders.

1. src/components/controls/ControlsPanel.jsx:
   - Fixed width: 280px
   - Padding: 24px
   - Background: white with subtle shadow
   - Contains three Slider components
   - Preset selector at bottom
   - Start/Pause/Reset buttons

2. src/components/controls/Slider.jsx:
   Props: { label, icon, value, onChange, min, max, unit, tooltip }
   
   Layout:
   - Icon + Label row with current value
   - Slider input below
   - Min/Max labels at ends
   - Tooltip icon that shows explanation on hover/click
   
   Styling:
   - Custom range slider styling with Tailwind
   - Thumb: 20px circle, green color
   - Track: 4px height, gray background
   - Progress: filled portion in green
   - Hover effect on thumb

3. Create three slider instances:
   
   Light:
   - Icon: Sun from lucide-react
   - Min: 0, Max: 100, Unit: %
   - Tooltip: "Light provides energy for photosynthesis"
   
   CO₂:
   - Icon: Wind from lucide-react
   - Min: 0, Max: 2000, Unit: ppm
   - Tooltip: "CO₂ is converted into sugar"
   
   Temperature:
   - Icon: Thermometer from lucide-react
   - Min: 0, Max: 50, Unit: °C
   - Also show Fahrenheit conversion
   - Tooltip: "Temperature affects enzyme activity"

4. Connect to Zustand store for value management
```

---

### Prompt R5: Zustand State Store

```
Create a central state store for the simulation using Zustand.

File: src/stores/simulationStore.js

import { create } from 'zustand'

const useSimulationStore = create((set, get) => ({
  // Environmental controls
  light: 50,
  co2: 400,
  temperature: 25,
  
  // Simulation state
  isRunning: false,
  elapsedTime: 0,
  currentRate: 0,
  totalGrowth: 0,
  limitingFactor: null,
  factors: { light: 0, co2: 0, temperature: 0 },
  
  // History for graphs (last 120 data points = 60 seconds)
  rateHistory: [],
  
  // Actions
  setLight: (value) => set({ light: value }),
  setCO2: (value) => set({ co2: value }),
  setTemperature: (value) => set({ temperature: value }),
  
  startSimulation: () => set({ isRunning: true }),
  pauseSimulation: () => set({ isRunning: false }),
  
  resetSimulation: () => set({
    isRunning: false,
    elapsedTime: 0,
    currentRate: 0,
    totalGrowth: 0,
    limitingFactor: null,
    factors: { light: 0, co2: 0, temperature: 0 },
    rateHistory: []
  }),
  
  tick: (simulationResult) => {
    const { currentRate, limitingFactor, factors, totalGrowth } = simulationResult
    set((state) => ({
      elapsedTime: state.elapsedTime + 0.5,
      currentRate,
      limitingFactor,
      factors,
      totalGrowth,
      rateHistory: [...state.rateHistory.slice(-119), {
        time: state.elapsedTime + 0.5,
        rate: currentRate
      }]
    }))
  },
  
  loadPreset: (preset) => set({
    light: preset.light,
    co2: preset.co2,
    temperature: preset.temperature
  })
}))

export default useSimulationStore
```

---

### Prompt R6: Simulation Control Buttons

```
Create control buttons for starting, pausing, and resetting the simulation.

1. Button component (src/components/ui/Button.jsx):
   Props: { variant: 'primary' | 'secondary' | 'ghost', icon, children, onClick, disabled }
   - Rounded corners (8px)
   - Padding: 12px 24px
   - Primary: green fill, white text
   - Secondary: white fill, green border
   - Ghost: no background
   - Hover effects with scale and shadow
   - Disabled state styling

2. Add to ControlsPanel:
   - Start/Pause toggle button (green when stopped, yellow when running)
   - Reset button (gray/outline)
   - Icons: Play, Pause, RotateCcw from lucide-react

3. Keyboard shortcuts in useEffect:
   - Space: toggle start/pause
   - R: reset
   - Prevent when typing in input fields
```

---

### Prompt R7: Preset Selector

```
Create a preset selector for quick experiment setups.

File: src/components/controls/PresetSelector.jsx

const PRESETS = [
  { id: 'optimal', name: 'Optimal', light: 80, co2: 600, temperature: 25 },
  { id: 'lowLight', name: 'Low Light', light: 20, co2: 400, temperature: 25 },
  { id: 'heatStress', name: 'Heat Stress', light: 80, co2: 400, temperature: 42 },
  { id: 'co2Enriched', name: 'CO₂ Enriched', light: 80, co2: 1200, temperature: 25 }
]

- Render as 2x2 grid of buttons
- Active preset highlighted with green border
- Show "Custom" when values don't match any preset
- Clicking loads preset values into store
```

---

### Prompt R8: Real-Time Charts

```
Create Chart.js graphs for the data panel.

1. src/components/charts/RateChart.jsx:
   - Line chart: photosynthesis rate over time
   - X: last 60 seconds, Y: rate 0-1
   - Green line with transparent fill
   - Updates from store.rateHistory
   - Disable animations for performance

2. src/components/charts/FactorsChart.jsx:
   - Horizontal bar chart: Light, CO₂, Temperature
   - Color: green (>0.7), yellow (0.4-0.7), red (<0.4)
   - Highlight limiting factor
   - Updates in real-time

3. src/components/charts/ChartsPanel.jsx:
   - Container (width: 320px)
   - Stack RateChart, FactorsChart, StatsPanel vertically
   - White background with rounded corners
```

---

### Prompt R9: Stats Panel

```
Create stats display showing current simulation values.

File: src/components/charts/StatsPanel.jsx

Display in 2x2 grid:
- Growth Rate: {currentRate.toFixed(2)} units/sec (TrendingUp icon)
- Total Growth: {totalGrowth.toFixed(1)} cm (Ruler icon)
- Time Elapsed: MM:SS format (Clock icon)
- Limiting Factor: name or "None" (AlertTriangle icon)

Each stat in a card with icon, label, and large value.
Color code based on status (green=good, red=limiting).
```

---

### Prompt R10: AI Chat Interface

```
Create a sliding chat panel for the AI tutor.

1. src/components/ai/ChatPanel.jsx:
   - Slide from right, 400px width
   - Header with title and close button
   - Messages area (scrollable)
   - Quick question buttons
   - Input with send button

2. src/components/ai/ChatMessage.jsx:
   - User: right-aligned, green bubble
   - Assistant: left-aligned, gray bubble
   - Show timestamp

3. Quick questions:
   - "Why isn't my plant growing?"
   - "What is limiting right now?"
   - "Suggest an experiment"

4. Integrate with useAITutor hook from Vinod
   - Pass simulation context
   - Handle loading/error states
```

---

### Prompt R11: Main Layout & Header

```
Create the page layout structure.

1. src/components/layout/Header.jsx:
   - Height: 64px, full width
   - Left: Leaf icon + "The Architects" title
   - Right: Help button, AI chat toggle
   - White background with bottom shadow

2. src/components/layout/Layout.jsx:
   - Full viewport height (h-screen)
   - Flex column: Header + main
   - Main: flex row with ControlsPanel (280px), PlantScene (flex-1), ChartsPanel (320px)

3. App.jsx:
   - Wrap in Layout
   - Initialize hooks
   - Manage chat panel state
```

---

### Prompt R12: UI Polish & Styling

```
Apply final polish to all components.

1. Hover effects on all interactive elements
2. Smooth transitions (150-300ms)
3. Loading states with skeletons/spinners
4. Error handling with toast messages
5. Consistent spacing (8, 12, 16, 24px)
6. Verify color contrast ratios
7. Focus indicators for accessibility
```

---

## Advanced Prompts

### Prompt R13: High-Fidelity Plant Model

```
Create detailed 3D plant model with realistic materials.

Option 1 (Blender):
- Model tomato/bean plant with leaves
- Export as GLTF with PBR materials
- Add skeletal rig for animations

Option 2 (Procedural):
- Build from Three.js geometries
- Generate leaf shapes procedurally
- Natural variation with noise

Load with useGLTF, animate with useFrame.
```

---

### Prompt R14: Cellular Zoom View

```
Add zoom feature showing chloroplast-level detail.

1. Camera transition to leaf close-up
2. Cross-section view of leaf layers
3. Animated particles: light, CO₂, O₂
4. Toggle back to full plant view
5. Labels with part names on hover
```

---

### Prompt R15: Enhanced D3.js Charts

```
Replace Chart.js with D3.js for interactivity.

1. Zoom and pan on time axis
2. Brush selection for ranges
3. Tooltip with exact values
4. Export as PNG/CSV
5. Multiple experiment overlay
```

---

### Prompt R16: Quiz UI

```
Build quiz interface for AI-generated questions.

1. Full-screen modal with progress bar
2. Question types: MCQ, true/false, numeric, prediction
3. Immediate feedback on answers
4. Results summary with explanations
5. Score display and retry option
```

---

### Prompt R17: Mobile Responsive Design

```
Make app fully responsive.

- Desktop (1024px+): three-column layout
- Tablet (768-1024px): collapsible sidebars
- Mobile (<768px): tab navigation, stacked views
- Touch-friendly controls (44px targets)
- Reduced 3D quality on mobile
```

---

### Prompt R18: Accessibility (WCAG 2.1 AA)

```
Ensure full accessibility compliance.

- Semantic HTML with proper landmarks
- ARIA labels on all controls
- Keyboard navigation (tab order, shortcuts)
- Visible focus indicators
- 4.5:1 color contrast
- Reduced motion support
- Screen reader testing
```

---

### Prompt R19: PWA Offline Support

```
Add Progressive Web App features.

- manifest.json with icons
- Service worker for offline caching
- Install prompt
- Offline indicator
- Background sync for saves
```

---

### Prompt R20: Performance Optimization

```
Optimize for 60 FPS performance.

- React.memo for pure components
- LOD for 3D models
- Limit chart data points
- Lazy load heavy components
- Bundle size analysis
- Memory management
```

---

### Prompt R21: Tutorial & Onboarding

```
Create first-time user tutorial.

- Welcome modal
- Step-by-step highlight tour (react-joyride)
- Target: controls, viewport, charts, AI button
- "Don't show again" preference
- Help button replays tour
```

---

### Prompt R22: Experiment Comparison

```
Build view to compare saved experiments.

- Select up to 3 experiments
- Side-by-side settings table
- Overlaid chart lines
- Statistics comparison
- Export as PDF report
```

---

## Usage Notes

1. **Execute R1-R12 in order** for MVP
2. **Sync with Vinod** for R10 (AI hook) and R16 (Quiz API)
3. **Test on real devices** for responsive work
4. **Run accessibility audit** after each major feature
