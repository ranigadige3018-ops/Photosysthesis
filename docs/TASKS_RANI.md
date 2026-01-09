# Rani - Frontend Tasks
## The Architects: Photosynthesis Simulation

**Role**: Frontend Developer  
**Scope**: UI/UX, 3D visualization, charts, responsive design, user interactions

---

## MVP Tasks (Day 1 - Hours 1-14, 19-22)

### Task R1: Project Setup & Configuration
**Priority**: Critical | **Estimated Time**: 2 hours

**Description**: Initialize the React project with Vite, install all dependencies, and configure Tailwind CSS with the design system colors.

**Acceptance Criteria**:
- [ ] Vite + React project created
- [ ] All dependencies installed (Three.js, Chart.js, Zustand, etc.)
- [ ] Tailwind CSS configured with custom color palette
- [ ] Folder structure created as per PRD
- [ ] Development server runs without errors

**Commands**:
```bash
npm create vite@latest photosynthesis-sim -- --template react
npm install three @react-three/fiber @react-three/drei
npm install chart.js react-chartjs-2 zustand lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

### Task R2: 3D Plant Scene Setup
**Priority**: High | **Estimated Time**: 4 hours

**Description**: Create the Three.js scene with a basic plant model, environment, and camera controls using @react-three/fiber and @react-three/drei.

**Acceptance Criteria**:
- [ ] Canvas renders without WebGL errors
- [ ] Plant model visible (can use basic geometry initially)
- [ ] OrbitControls working (rotate, zoom)
- [ ] Directional light simulating sun
- [ ] Ambient light for fill
- [ ] Ground plane with soil-like color
- [ ] Reset camera button

**Components to Create**:
- `src/components/viewport/PlantScene.jsx`
- `src/components/viewport/Plant.jsx`
- `src/components/viewport/Environment.jsx`
- `src/components/viewport/CameraControls.jsx`

**Technical Notes**:
- Use `@react-three/drei` for OrbitControls
- Plant can be cylinder (stem) + planes (leaves) for MVP
- Apply green material that changes shade based on health

---

### Task R3: Plant Growth Animation
**Priority**: High | **Estimated Time**: 2 hours

**Description**: Animate the plant model to grow/shrink based on simulation state. Health should affect color.

**Acceptance Criteria**:
- [ ] Plant height scales with growth value (0.5x - 2x)
- [ ] Leaves expand proportionally
- [ ] Color shifts: bright green (healthy) → yellow (stressed)
- [ ] Smooth transitions using `useFrame` or spring animations
- [ ] Wilting effect at extreme temperatures

**Technical Notes**:
- Use `useSpring` from `@react-spring/three` for smooth animations
- Or use `useFrame` with lerping for simpler approach
- Color can be HSL: H=120 (green), adjust L based on health

---

### Task R4: Environmental Controls Panel
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Build the left sidebar with three sliders for light, CO₂, and temperature controls.

**Acceptance Criteria**:
- [ ] Light slider: 0-100%, default 50%
- [ ] CO₂ slider: 0-2000 ppm, default 400 ppm
- [ ] Temperature slider: 0-50°C, default 25°C
- [ ] Real-time value display next to each slider
- [ ] Icons for each control (sun, wind, thermometer)
- [ ] Tooltip with explanation on hover/click

**Components to Create**:
- `src/components/controls/ControlsPanel.jsx`
- `src/components/controls/Slider.jsx`
- `src/components/controls/SliderLabel.jsx`

**Technical Notes**:
- Use native `<input type="range">` styled with Tailwind
- Or build custom slider component
- Store values in Zustand store

---

### Task R5: Zustand State Store
**Priority**: High | **Estimated Time**: 1 hour

**Description**: Create the central state store for simulation parameters and derived values.

**State Schema**:
```javascript
{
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
  
  // History for graphs
  rateHistory: [],
  
  // Actions
  setLight: (value) => ...,
  setCO2: (value) => ...,
  setTemperature: (value) => ...,
  startSimulation: () => ...,
  pauseSimulation: () => ...,
  resetSimulation: () => ...,
  tick: () => ...
}
```

**File**: `src/stores/simulationStore.js`

---

### Task R6: Simulation Control Buttons
**Priority**: High | **Estimated Time**: 1 hour

**Description**: Add Start, Pause, and Reset buttons below the sliders.

**Acceptance Criteria**:
- [ ] Start button begins simulation loop
- [ ] Pause button stops without resetting
- [ ] Reset button clears all data and returns to defaults
- [ ] Visual state indication (button disabled when not applicable)
- [ ] Keyboard shortcuts: Space = toggle, R = reset

---

### Task R7: Preset Selector
**Priority**: Medium | **Estimated Time**: 1 hour

**Description**: Add preset buttons/dropdown that load predefined environmental conditions.

**Presets**:
| Name | Light | CO₂ | Temp |
|------|-------|-----|------|
| Optimal | 80% | 600 ppm | 25°C |
| Low Light | 20% | 400 ppm | 25°C |
| Heat Stress | 80% | 400 ppm | 42°C |
| CO₂ Enrichment | 80% | 1200 ppm | 25°C |

**Acceptance Criteria**:
- [ ] Clicking preset updates all sliders
- [ ] Current preset highlighted
- [ ] "Custom" shown when user modifies values

---

### Task R8: Real-Time Charts
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Implement Chart.js graphs showing photosynthesis rate over time and limiting factors.

**Graph 1: Rate Over Time (Line Chart)**
- X-axis: Time (last 60 seconds)
- Y-axis: Photosynthesis rate (0-1)
- Updates every 500ms
- Green line with area fill

**Graph 2: Limiting Factors (Bar Chart)**
- Three horizontal bars: Light, CO₂, Temperature
- Color: Green (>70%), Yellow (40-70%), Red (<40%, limiting)
- Limiting factor highlighted

**Components**:
- `src/components/charts/RateChart.jsx`
- `src/components/charts/FactorsChart.jsx`

**Technical Notes**:
- Use `react-chartjs-2` wrapper
- Limit data points to 120 (60 seconds @ 2 updates/sec)
- Use `Chart.js` animation: false for performance

---

### Task R9: Stats Panel
**Priority**: Medium | **Estimated Time**: 1 hour

**Description**: Display current numerical stats below charts.

**Display Values**:
- Current growth rate
- Total growth (cm)
- Elapsed time
- Current limiting factor

**Component**: `src/components/charts/StatsPanel.jsx`

---

### Task R10: AI Chat Interface
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Build the chat UI for interacting with the AI tutor.

**Acceptance Criteria**:
- [ ] Toggle button in header (chat icon)
- [ ] Sliding panel from right side
- [ ] Message input with send button
- [ ] Message history display
- [ ] Loading indicator while waiting for response
- [ ] Preset question buttons for quick access
- [ ] Error message display if API fails

**Components**:
- `src/components/ai/ChatPanel.jsx`
- `src/components/ai/ChatMessage.jsx`
- `src/components/ai/ChatInput.jsx`
- `src/components/ai/PresetQuestions.jsx`

**Technical Notes**:
- Messages stored in local state (not Zustand)
- Scroll to bottom on new message
- Pass simulation state to AI hook from Vinod

---

### Task R11: Main Layout & Header
**Priority**: High | **Estimated Time**: 2 hours

**Description**: Create the overall page layout with header and three-column structure.

**Layout**:
```
┌──────────────────────────────────────────────┐
│ Header: Logo | Title | Help | AI Toggle     │
├─────────────┬──────────────────┬─────────────┤
│ Controls    │ 3D Viewport      │ Data Panel  │
│ (280px)     │ (flex-1)         │ (320px)     │
└─────────────┴──────────────────┴─────────────┘
```

**Components**:
- `src/components/layout/Header.jsx`
- `src/components/layout/Layout.jsx`

---

### Task R12: UI Polish & Styling
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Apply final styling, animations, and polish.

**Includes**:
- [ ] Hover effects on all interactive elements
- [ ] Smooth transitions for panel openings
- [ ] Consistent spacing and typography
- [ ] Loading skeleton for charts
- [ ] Error boundaries
- [ ] Responsive tweaks for tablet (optional for MVP)

---

## Advanced Tasks (Weeks 1, 3-4)

### Task R13: High-Fidelity Plant Model
**Priority**: High | **Estimated Time**: 8 hours

**Description**: Create or integrate a detailed 3D plant model with realistic materials and animations.

**Features**:
- Detailed leaf geometry with veins
- PBR materials (albedo, normal, roughness)
- Skeletal animation for wilting/growth
- Multiple growth stages
- LOD (Level of Detail) for performance

**Options**:
- Model in Blender and export as GLTF
- Use procedural generation (harder)
- Purchase/find free asset and modify

---

### Task R14: Cellular Zoom View
**Priority**: Medium | **Estimated Time**: 6 hours

**Description**: Implement a zoom feature that transitions to a cross-section view showing chloroplasts.

**Features**:
- Smooth camera transition
- 2D or 3D cellular representation
- Animated light particles entering chloroplasts
- CO₂/O₂ molecule particles

---

### Task R15: Enhanced Charts with D3.js
**Priority**: High | **Estimated Time**: 6 hours

**Description**: Replace Chart.js with D3.js for more interactive, customizable charts.

**Features**:
- Zoom and pan on time series
- Tooltip with detailed values
- Brush selection for time range
- Export chart as PNG
- Multiple experiment overlay

---

### Task R16: Quiz UI
**Priority**: High | **Estimated Time**: 5 hours

**Description**: Build the quiz interface for AI-generated questions.

**Features**:
- Modal or full-screen quiz mode
- Question display with options
- Progress indicator
- Immediate feedback on answer
- Score summary at end
- Explanation for each answer

**Components**:
- `src/components/quiz/QuizModal.jsx`
- `src/components/quiz/Question.jsx`
- `src/components/quiz/QuizResults.jsx`

---

### Task R17: Mobile Responsive Design
**Priority**: High | **Estimated Time**: 6 hours

**Description**: Make the application fully responsive for tablet and mobile.

**Breakpoints**:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

**Mobile Adaptations**:
- Stacked layout
- Tab navigation between Controls/Viewport/Data
- Touch-friendly sliders
- Collapsed chat panel
- Simplified graphs

---

### Task R18: Accessibility Implementation
**Priority**: High | **Estimated Time**: 4 hours

**Description**: Ensure WCAG 2.1 AA compliance.

**Checklist**:
- [ ] All images have alt text
- [ ] Color contrast meets 4.5:1
- [ ] Focus indicators visible
- [ ] Keyboard navigation works
- [ ] ARIA labels on controls
- [ ] Screen reader tested
- [ ] Reduced motion option

---

### Task R19: Offline Support (PWA)
**Priority**: Medium | **Estimated Time**: 3 hours

**Description**: Add service worker for offline functionality.

**Features**:
- Cache static assets
- Offline fallback page
- Background sync for saved experiments
- Install prompt

---

### Task R20: Performance Optimization
**Priority**: High | **Estimated Time**: 4 hours

**Description**: Optimize for smooth 60 FPS performance.

**Techniques**:
- React.memo on expensive components
- useMemo/useCallback for calculations
- Virtualized lists if needed
- Image/texture compression
- Code splitting by route
- Lazy loading for chat panel

---

### Task R21: Tutorial & Onboarding
**Priority**: Medium | **Estimated Time**: 3 hours

**Description**: Implement first-time user tutorial.

**Features**:
- Welcome modal
- Step-by-step highlight tour
- Skip option
- "Don't show again" preference
- Help button to replay

**Library Options**:
- Intro.js
- React Joyride
- Custom implementation

---

### Task R22: Experiment Comparison View
**Priority**: Medium | **Estimated Time**: 4 hours

**Description**: UI for comparing saved experiments side-by-side.

**Features**:
- Load multiple experiments
- Split-screen or overlay charts
- Difference highlighting
- Statistical summary

---

## Task Dependencies

```
R1 (Setup) → All other tasks

R2 (3D Scene) → R3 (Animation)
R5 (Zustand) → R4, R6, R8
R4 (Controls) → R7 (Presets)
R8 (Charts) → R9 (Stats)

R11 (Layout) → R12 (Polish)
R10 (AI Chat) → Needs V1 from Vinod

Advanced:
R13 (Plant Model) → R14 (Cellular)
R15 (D3 Charts) → R22 (Comparison)
R16 (Quiz UI) → Needs V9 from Vinod
R17 (Mobile) → After R12
R18 (A11y) → Parallel with R17
```

---

## Daily Sync Points with Vinod

| Day | Frontend Deliverable | Needs from Backend |
|-----|---------------------|-------------------|
| Day 1 | Full UI working | AI function, Physics class |
| Week 2 | API integration ready | API endpoints |
| Week 3 | Quiz UI | Quiz generation API |
| Week 4 | Mobile + a11y | Performance APIs |
