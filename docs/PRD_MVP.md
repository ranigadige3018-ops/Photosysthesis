# MVP PRD - Photosynthesis Simulation (Day 1 Build)
## The Architects: Simulating Nature's Masterpiece

---

## 1. Executive Summary

### Project Vision
Create a functional, interactive photosynthesis simulation that transforms how students understand plant biology through hands-on experimentation—deliverable in a single development day.

### Mission Statement
Empower middle and high school students to discover photosynthesis principles through an intuitive, visual simulation that responds in real-time to environmental changes.

### Team
| Role | Name |
|------|------|
| Team Lead | Vinod Krishna Banda |
| Team Member | Rani Gadige |

### Target Users
- Middle school students (grades 6-8)
- High school students (grades 9-12)
- Biology educators
- Science enthusiasts

### Key Success Metrics
| Metric | Target |
|--------|--------|
| Initial Load Time | < 5 seconds |
| Frame Rate | 30-60 FPS |
| Session Duration | 5+ minutes |
| Core Features Working | 100% |

### Timeline
**Total: 24 hours (1 development day)**

```
Hours 1-2:   Project setup, dependencies
Hours 3-6:   Basic 3D scene with plant model
Hours 7-10:  Environmental controls + simplified physics
Hours 11-14: Data visualization (2-3 graphs)
Hours 15-18: AI integration (basic chat)
Hours 19-22: UI polish, responsive design
Hours 23-24: Testing, bug fixes, deployment
```

---

## 2. Product Goals & Objectives

### Primary Educational Objectives
1. **Visualize limiting factors** - Students see which environmental factor limits growth
2. **Understand variable relationships** - Light, CO₂, and temperature effects become tangible
3. **Encourage experimentation** - Safe space to test "what if" scenarios

### User Engagement Goals
- Users interact with controls within 30 seconds of loading
- Users complete at least one full experiment cycle
- Users ask AI tutor at least one question

### Technical Performance Goals
- Smooth 3D rendering on mid-range hardware
- Real-time graph updates without lag
- Responsive UI on desktop browsers

### MVP Scope Boundaries

> [!IMPORTANT]
> **In Scope for MVP:**
> - 3 environmental controls (light, CO₂, temperature)
> - Basic 3D plant with growth animation
> - 2-3 real-time graphs
> - Simple AI chat integration
> - 3-4 experiment presets
> - Local storage for 1 saved experiment

> [!CAUTION]
> **Out of Scope for MVP (see Advanced PRD):**
> - Advanced physics engine
> - Backend API
> - Mobile optimization
> - Quiz generation
> - Multiple plant types
> - Water/nutrient controls

---

## 3. User Personas & User Stories

### Persona 1: Maya - The Curious Middle Schooler

| Attribute | Details |
|-----------|---------|
| Age | 13 years old, 7th grade |
| Background | Enjoys science class, visual learner |
| Tech Comfort | High - uses educational apps regularly |
| Goal | Understand why plants need sunlight |
| Pain Point | Textbook diagrams are boring and static |

**User Stories:**
1. As Maya, I want to **drag a slider to change light intensity** so that I can see the plant react immediately
2. As Maya, I want to **see the plant grow taller when conditions are good** so that I understand optimal conditions
3. As Maya, I want to **ask a question and get a simple explanation** so that I don't have to search elsewhere
4. As Maya, I want to **see which factor is "holding back" the plant** so that I understand limiting factors
5. As Maya, I want to **try preset experiments** so that I can learn without figuring out settings myself

---

### Persona 2: Alex - The Advanced High Schooler

| Attribute | Details |
|-----------|---------|
| Age | 16 years old, 10th grade AP Biology |
| Background | Preparing for AP exam, wants deeper understanding |
| Tech Comfort | Very high - codes in their spare time |
| Goal | Understand quantitative relationships in photosynthesis |
| Pain Point | Simplified explanations don't prepare for exams |

**User Stories:**
1. As Alex, I want to **see numerical values on graphs** so that I can understand rates quantitatively
2. As Alex, I want to **test extreme conditions** so that I can see stress responses
3. As Alex, I want to **save my experiment** so that I can compare results later
4. As Alex, I want to **see the formula being used** so that I understand the science
5. As Alex, I want to **ask the AI about biochemistry** so that I can learn more advanced concepts
6. As Alex, I want to **see real-time photosynthesis rate** so that I can correlate it with my inputs

---

### Persona 3: Mr. Thompson - The Biology Teacher

| Attribute | Details |
|-----------|---------|
| Age | 42 years old, 15 years teaching experience |
| Background | Teaches 6 biology classes daily |
| Tech Comfort | Moderate - uses projector and basic apps |
| Goal | Demonstrate concepts visually to entire class |
| Pain Point | Lab equipment is expensive and time-consuming |

**User Stories:**
1. As Mr. Thompson, I want to **project the simulation on the board** so that the whole class can see
2. As Mr. Thompson, I want to **reset quickly between demos** so that I don't waste class time
3. As Mr. Thompson, I want **presets for common scenarios** so that I can demonstrate specific concepts
4. As Mr. Thompson, I want **the interface to be simple** so that students can use it independently
5. As Mr. Thompson, I want to **see clear labels on everything** so that I can reference them during teaching

---

### Persona 4: Sam - The Self-Learner

| Attribute | Details |
|-----------|---------|
| Age | 28 years old, hobbyist gardener |
| Background | Wants to understand plant science for better gardening |
| Tech Comfort | Moderate |
| Goal | Learn why their plants aren't thriving |
| Pain Point | Most resources are too academic |

**User Stories:**
1. As Sam, I want to **experiment freely** so that I can discover on my own
2. As Sam, I want to **get explanations in plain language** so that I don't need a biology degree
3. As Sam, I want to **understand temperature effects** so that I can optimize my garden
4. As Sam, I want to **see visual feedback** so that concepts click intuitively
5. As Sam, I want to **access it on any browser** so that I can use my preferred device

---

## 4. Core Features & Functionality

### 4.1 Interactive Environmental Controls

#### Light Intensity Control
| Property | Specification |
|----------|---------------|
| Range | 0-100% |
| UI Element | Horizontal slider with value display |
| Default Value | 50% |
| Visual Effect | Scene lighting brightness changes |
| Plant Response | Growth rate modifier (0-1x) |

**Acceptance Criteria:**
- [ ] Slider moves smoothly with mouse/touch
- [ ] Value updates in real-time next to slider
- [ ] 3D scene lighting visibly changes
- [ ] Graph reflects rate change within 100ms

---

#### CO₂ Concentration Control
| Property | Specification |
|----------|---------------|
| Range | 0-2000 ppm |
| UI Element | Horizontal slider with value display |
| Default Value | 400 ppm (atmospheric) |
| Visual Effect | Subtle particle density (optional) |
| Plant Response | Growth rate modifier (0-1.5x) |

**Acceptance Criteria:**
- [ ] Slider labeled with "ppm" units
- [ ] Tooltip explains what CO₂ does
- [ ] Above 1000 ppm shows "enriched" indicator
- [ ] Growth rate caps at 1.5x for high CO₂

---

#### Temperature Control
| Property | Specification |
|----------|---------------|
| Range | 0-50°C |
| UI Element | Horizontal slider with dual display (°C/°F) |
| Default Value | 25°C |
| Visual Effect | Color tint (blue=cold, red=hot) |
| Plant Response | Bell curve multiplier (optimal at 25°C) |

**Acceptance Criteria:**
- [ ] Shows both Celsius and Fahrenheit
- [ ] Extreme temperatures show warning icon
- [ ] Color overlay indicates temperature visually
- [ ] Plant visually wilts at extremes

---

### 4.2 3D Visualization System

#### Plant Model (Simplified)
```
MVP Plant: Simple dicot representation

Structure:
├── Stem (cylinder, grows in height)
├── Leaves (3-5 flat planes, expand)
│   └── Color changes: green (healthy) → yellow (stressed)
└── Pot (static, decorative)

NO root system in MVP
NO cellular zoom in MVP
```

**Technical Specs:**
| Property | Specification |
|----------|---------------|
| Geometry | Low-poly (~500 triangles) |
| Animation | Scale-based growth (0.5x to 2x) |
| Color | Dynamic HSL based on health |
| Framework | Three.js |

**Growth Animation Logic:**
```javascript
// Simplified growth calculation (MVP)
function calculateGrowth(light, co2, temp) {
  const lightFactor = Math.min(light / 100, 1.0);
  const co2Factor = Math.min(co2 / 400, 1.5);
  const tempFactor = gaussianCurve(temp, 25, 10);
  
  // Limiting factor principle
  return Math.min(lightFactor, co2Factor, tempFactor);
}

function gaussianCurve(x, mean, stdDev) {
  return Math.exp(-Math.pow(x - mean, 2) / (2 * Math.pow(stdDev, 2)));
}
```

---

#### Environment
| Element | Implementation |
|---------|----------------|
| Background | Gradient sky (CSS or skybox) |
| Ground | Simple plane with soil texture |
| Lighting | Single directional light (sun) + ambient |

**Camera Controls:**
- Orbit: Click and drag to rotate
- Zoom: Scroll wheel
- Reset: Button to return to default view

**Acceptance Criteria:**
- [ ] Plant loads within 2 seconds
- [ ] Orbit controls feel smooth
- [ ] Plant is centered and visible on load
- [ ] Reset button works instantly

---

### 4.3 Real-Time Data Visualization

#### Graph 1: Photosynthesis Rate (Primary)
```
┌────────────────────────────────────┐
│ Photosynthesis Rate                │
│  Rate ▲                            │
│   1.0 ┤        ╭──────             │
│   0.5 ┤    ╭───╯                   │
│   0.0 ┼────┴──────────────► Time   │
│       0    30    60    90 seconds  │
└────────────────────────────────────┘
```

| Property | Specification |
|----------|---------------|
| Library | Chart.js (simpler than D3 for MVP) |
| Update Frequency | Every 500ms |
| Data Points | Last 60 seconds (120 points) |
| Style | Line chart, green color |

---

#### Graph 2: Limiting Factor Display
```
┌────────────────────────────────────┐
│ Limiting Factors                   │
│                                    │
│ Light  ████████░░░░  (80%)        │
│ CO₂    ████░░░░░░░░  (40%) ← LIMITING│
│ Temp   ██████████░░  (95%)        │
│                                    │
└────────────────────────────────────┘
```

| Property | Specification |
|----------|---------------|
| Type | Horizontal bar chart |
| Colors | Green (optimal), Yellow (sub-optimal), Red (limiting) |
| Update | Real-time with slider changes |

---

#### Graph 3: Current Conditions Panel
```
┌────────────────────────────────────┐
│ Current Conditions                 │
│                                    │
│ 🌡️ Temperature:  25°C (Optimal)   │
│ ☀️ Light:        75% (Good)        │
│ 🌬️ CO₂:         400 ppm (Normal)  │
│                                    │
│ 📈 Growth Rate: 0.72 units/sec     │
│ 🌱 Total Growth: 3.4 cm            │
└────────────────────────────────────┘
```

**Acceptance Criteria:**
- [ ] Graphs render without errors
- [ ] Updates are smooth (no flickering)
- [ ] Labels are readable
- [ ] Limiting factor is clearly highlighted

---

### 4.4 Physics Simulation (Simplified)

**MVP Model: Client-Side JavaScript Only**

```javascript
// Core simulation engine (MVP)
class PhotosynthesisSimulator {
  constructor() {
    this.baseGrowthRate = 0.1; // cm per second at optimal
    this.totalGrowth = 0;
    this.currentRate = 0;
  }

  update(light, co2, temperature) {
    // Calculate individual factors
    const factors = {
      light: this.lightResponse(light),
      co2: this.co2Response(co2),
      temperature: this.temperatureResponse(temperature)
    };

    // Liebig's Law: minimum factor limits growth
    const limitingValue = Math.min(factors.light, factors.co2, factors.temperature);
    const limitingFactor = Object.keys(factors).find(
      key => factors[key] === limitingValue
    );

    this.currentRate = this.baseGrowthRate * limitingValue;
    this.totalGrowth += this.currentRate * 0.5; // 500ms tick

    return {
      rate: this.currentRate,
      limitingFactor,
      factors,
      totalGrowth: this.totalGrowth
    };
  }

  lightResponse(intensity) {
    // Linear up to saturation at 80%
    return Math.min(intensity / 80, 1.0);
  }

  co2Response(ppm) {
    // Saturates around 800 ppm
    return Math.min(ppm / 400, 1.5) / 1.5;
  }

  temperatureResponse(temp) {
    // Gaussian curve, optimal at 25°C
    const optimal = 25;
    const width = 10;
    return Math.exp(-Math.pow(temp - optimal, 2) / (2 * Math.pow(width, 2)));
  }

  reset() {
    this.totalGrowth = 0;
    this.currentRate = 0;
  }
}
```

> [!NOTE]
> This simplified model prioritizes educational clarity over biochemical accuracy. See **Advanced PRD Section 7** for the full Farquhar model implementation.

---

### 4.5 AI Integration (OpenRouter)

#### Feature: Interactive AI Tutor

**UI Placement:** Collapsible sidebar (right side) or floating button with modal

**Implementation:**
```javascript
// OpenRouter API integration
async function askAITutor(question, simulationContext) {
  const systemPrompt = `You are a friendly biology tutor helping students 
  understand photosynthesis. The student is using a simulation with these 
  current settings:
  - Light: ${simulationContext.light}%
  - CO₂: ${simulationContext.co2} ppm
  - Temperature: ${simulationContext.temperature}°C
  - Current growth rate: ${simulationContext.rate}
  - Limiting factor: ${simulationContext.limitingFactor}
  
  Explain concepts simply for middle/high school students. Use analogies.
  Keep responses under 150 words.`;

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openai/gpt-3.5-turbo', // Cost-effective for MVP
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: question }
      ],
      max_tokens: 250
    })
  });

  return response.json();
}
```

**Preset Questions (Quick Access):**
- "Why isn't my plant growing faster?"
- "What is a limiting factor?"
- "What's happening in the chloroplasts?"
- "How do real plants compare?"

**Acceptance Criteria:**
- [ ] Chat opens/closes smoothly
- [ ] Response appears within 3 seconds
- [ ] Current simulation state is included in context
- [ ] Error message shows if API fails
- [ ] Input is cleared after sending

> [!WARNING]
> **Quiz Generation is OUT OF SCOPE for MVP.** Basic AI chat only. See Advanced PRD for quiz features.

---

### 4.6 Experiment Management (Local Storage)

#### Save/Load System
```javascript
// Local storage structure
const experimentData = {
  name: "My Experiment",
  timestamp: Date.now(),
  settings: {
    light: 75,
    co2: 600,
    temperature: 28
  },
  results: {
    finalGrowth: 5.2,
    duration: 120 // seconds
  }
};

// Save
localStorage.setItem('savedExperiment', JSON.stringify(experimentData));

// Load
const saved = JSON.parse(localStorage.getItem('savedExperiment'));
```

**MVP Limitation:** Only 1 saved experiment slot

---

#### Built-in Presets
| Preset Name | Light | CO₂ | Temp | Purpose |
|-------------|-------|-----|------|---------|
| Optimal Conditions | 80% | 600 ppm | 25°C | Baseline/ideal |
| Low Light Stress | 20% | 400 ppm | 25°C | Demonstrate light limitation |
| Heat Stress | 80% | 400 ppm | 42°C | Show enzyme denaturation |
| CO₂ Enrichment | 80% | 1200 ppm | 25°C | Greenhouse effect |

**Acceptance Criteria:**
- [ ] Presets load instantly when clicked
- [ ] Current settings can be saved
- [ ] Saved experiment can be loaded
- [ ] Clear visual indication of loaded preset

---

### 4.7 Educational Content Layer

#### Tutorial (First-Time User)
**Flow:**
1. Welcome modal with "Skip" option
2. Highlight controls panel → "Adjust these sliders"
3. Highlight plant → "Watch the plant respond"
4. Highlight graphs → "Track the data here"
5. Highlight AI button → "Ask questions anytime"
6. "You're ready! Start experimenting"

**Implementation:** Use Intro.js or custom tooltip overlay

#### Information Tooltips
Every control has an `(i)` icon that reveals:
- What the factor does
- Real-world context
- Optimal ranges

---

## 5. User Interface & Experience Design

### 5.1 Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│  🌱 The Architects: Photosynthesis Simulation    [?] [💬]  │
├────────────────┬───────────────────────────┬────────────────┤
│                │                           │                │
│   CONTROLS     │      3D VIEWPORT          │   DATA PANEL   │
│                │                           │                │
│  ☀️ Light      │                           │  [Rate Graph]  │
│  ═══════○═══  │                           │                │
│       75%     │      [Plant Model]        │                │
│               │                           │  ────────────  │
│  🌬️ CO₂       │                           │                │
│  ═══○════════ │                           │  [Factors]     │
│    400 ppm    │                           │  Light   ████░ │
│               │                           │  CO₂     ██░░░ │
│  🌡️ Temp      │                           │  Temp    ████░ │
│  ═════○══════ │                           │                │
│     25°C      │                           │  ────────────  │
│               │                           │                │
│  ┌──────────┐ │                           │  Growth: 3.2cm │
│  │ PRESETS  │ │                           │  Rate: 0.7/sec │
│  │ Optimal  │ │                           │                │
│  │ Low Light│ │      [Orbit Controls]     │                │
│  │ Heat     │ │                           │                │
│  └──────────┘ │                           │                │
│               │                           │                │
│ [▶️ Start] [⏹️ Reset]                      │                │
│                                           │                │
└────────────────┴───────────────────────────┴────────────────┘
```

### 5.2 Color Palette

```css
:root {
  /* Primary - Nature Greens */
  --primary-50: #f0fdf4;
  --primary-100: #dcfce7;
  --primary-500: #22c55e;
  --primary-600: #16a34a;
  --primary-700: #15803d;

  /* Secondary - Earth Tones */
  --secondary-100: #fef3c7;
  --secondary-500: #f59e0b;

  /* Neutral */
  --neutral-50: #fafafa;
  --neutral-100: #f4f4f5;
  --neutral-800: #27272a;
  --neutral-900: #18181b;

  /* Semantic */
  --success: #22c55e;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;

  /* Background */
  --bg-primary: #f8fafc;
  --bg-panel: #ffffff;
  --bg-dark: #1e293b;
}
```

### 5.3 Typography

```css
/* Font Stack */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

/* Scale */
--text-xs: 0.75rem;    /* 12px - labels */
--text-sm: 0.875rem;   /* 14px - body small */
--text-base: 1rem;     /* 16px - body */
--text-lg: 1.125rem;   /* 18px - subheadings */
--text-xl: 1.25rem;    /* 20px - headings */
--text-2xl: 1.5rem;    /* 24px - title */
```

### 5.4 Component Specifications

#### Slider Component
```
Width: 100% of container
Height: 40px (touch-friendly)
Track: 4px height, rounded
Thumb: 20px circle, shadow on hover
Labels: Value on right, unit below
```

#### Button Variants
| Variant | Use Case | Style |
|---------|----------|-------|
| Primary | Start simulation | Green fill, white text |
| Secondary | Reset, presets | White fill, green border |
| Ghost | Help, close | No background, icon only |

---

## 6. Technical Specifications

### 6.1 Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | React | 18+ |
| Build Tool | Vite | 5+ |
| 3D Graphics | Three.js | r150+ |
| 3D React | @react-three/fiber | 8+ |
| 3D Helpers | @react-three/drei | 9+ |
| Charts | Chart.js | 4+ |
| React Charts | react-chartjs-2 | 5+ |
| Styling | Tailwind CSS | 3.4+ |
| State | Zustand | 4+ |
| HTTP Client | fetch (native) | - |
| Icons | Lucide React | latest |

### 6.2 Project Structure

```
photosynthesis_simulation/
├── public/
│   └── models/          # 3D assets if needed
├── src/
│   ├── components/
│   │   ├── ui/          # Buttons, sliders, cards
│   │   ├── controls/    # EnvironmentControls, PresetSelector
│   │   ├── viewport/    # PlantScene, Camera, Lighting
│   │   ├── charts/      # RateChart, FactorsChart, StatsPanel
│   │   └── ai/          # ChatInterface, ChatMessage
│   ├── hooks/
│   │   ├── useSimulation.js
│   │   ├── useLocalStorage.js
│   │   └── useAITutor.js
│   ├── lib/
│   │   └── simulator.js  # PhotosynthesisSimulator class
│   ├── stores/
│   │   └── simulationStore.js  # Zustand store
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── .env               # VITE_OPENROUTER_API_KEY
```

### 6.3 Key Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@react-three/fiber": "^8.15.0",
    "@react-three/drei": "^9.88.0",
    "three": "^0.159.0",
    "chart.js": "^4.4.0",
    "react-chartjs-2": "^5.2.0",
    "zustand": "^4.4.0",
    "lucide-react": "^0.294.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "vite": "^5.0.0"
  }
}
```

### 6.4 Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| First Contentful Paint | < 1.5s | Lighthouse |
| Time to Interactive | < 3s | Lighthouse |
| 3D Frame Rate | 30-60 FPS | Stats.js |
| Chart Update Latency | < 100ms | Performance API |
| Bundle Size (gzipped) | < 500KB | Build output |

### 6.5 Browser Support

| Browser | Minimum Version |
|---------|-----------------|
| Chrome | 100+ |
| Firefox | 100+ |
| Safari | 15+ |
| Edge | 100+ |

**Requirements:**
- WebGL 2.0 support
- ES2020+ JavaScript
- CSS Grid and Flexbox

---

## 7. Development Timeline (24 Hours)

### Hour-by-Hour Breakdown

```mermaid
gantt
    title MVP Development Timeline
    dateFormat HH
    section Setup
    Project Init          :00, 1h
    Dependencies          :01, 1h
    section 3D Scene
    Three.js Setup        :02, 1h
    Plant Model           :03, 2h
    Lighting & Camera     :05, 1h
    section Controls
    UI Components         :06, 2h
    Physics Engine        :08, 2h
    section Visualization
    Chart Setup           :10, 2h
    Real-time Updates     :12, 2h
    section AI
    OpenRouter Integration:14, 2h
    Chat UI               :16, 2h
    section Polish
    Styling & Layout      :18, 2h
    Presets & Storage     :20, 2h
    section Final
    Testing               :22, 1h
    Deployment            :23, 1h
```

### Milestone Checkpoints

| Hour | Checkpoint | Deliverable |
|------|------------|-------------|
| 2 | Setup Complete | Project runs locally |
| 6 | 3D Working | Plant visible and rotatable |
| 10 | Controls Working | Sliders affect plant |
| 14 | Charts Working | Real-time data visualization |
| 18 | AI Working | Can ask questions |
| 22 | Polish Complete | UI looks professional |
| 24 | Deployed | Live URL accessible |

---

## 8. Testing & Quality Assurance

### MVP Testing Checklist

#### Functional Testing
- [ ] All three sliders adjust values correctly
- [ ] Plant visually changes with settings
- [ ] Graphs update in real-time
- [ ] AI chat sends and receives messages
- [ ] Presets load correct values
- [ ] Save/load experiment works
- [ ] Reset clears state properly
- [ ] Camera controls work (orbit, zoom)

#### Cross-Browser Testing
- [ ] Chrome (latest) - full functionality
- [ ] Firefox (latest) - full functionality
- [ ] Safari (latest) - 3D renders correctly

#### Performance Testing
- [ ] Page loads in < 5 seconds
- [ ] 3D maintains 30+ FPS
- [ ] No memory leaks after 5 minutes

---

## 9. Deployment

### Hosting: Vercel (Recommended)

```bash
# Deploy command
npm run build
vercel --prod
```

### Environment Variables
```
VITE_OPENROUTER_API_KEY=your_key_here
```

### Build Configuration
```javascript
// vite.config.js
export default {
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser'
  }
}
```

---

## 10. Ready to Build Checklist

### Prerequisites
- [ ] Node.js 18+ installed
- [ ] npm or yarn available
- [ ] Code editor (VS Code recommended)
- [ ] Git installed
- [ ] OpenRouter account created
- [ ] OpenRouter API key obtained

### Accounts Needed
| Service | Purpose | Cost |
|---------|---------|------|
| OpenRouter | AI API | Pay-per-use (~$0.002/request) |
| Vercel | Hosting | Free tier |
| GitHub | Version control | Free |

### First Commands
```bash
# Create project
npm create vite@latest photosynthesis-sim -- --template react

# Enter directory
cd photosynthesis-sim

# Install dependencies
npm install three @react-three/fiber @react-three/drei
npm install chart.js react-chartjs-2
npm install zustand lucide-react
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind
npx tailwindcss init -p

# Start development
npm run dev
```

### Definition of Done
The MVP is complete when:
1. ✅ User can adjust light, CO₂, and temperature
2. ✅ 3D plant responds visually to changes
3. ✅ At least 2 graphs showing real-time data
4. ✅ Limiting factor is identified and displayed
5. ✅ AI chat responds to questions
6. ✅ 3+ presets are available
7. ✅ Save/load works for 1 experiment
8. ✅ Deployed to public URL

---

## Appendix A: Quick Reference Formulas

### Growth Rate Calculation
```
GrowthRate = BaseRate × min(LightFactor, CO₂Factor, TempFactor)

LightFactor = min(Light/80, 1.0)
CO₂Factor = min(CO₂/400, 1.5) / 1.5
TempFactor = exp(-(Temp-25)² / 200)
```

### Optimal Ranges
| Factor | Optimal | Stress Low | Stress High |
|--------|---------|------------|-------------|
| Light | 60-100% | <30% | N/A |
| CO₂ | 400-800 ppm | <200 ppm | >1500 ppm |
| Temp | 20-30°C | <10°C | >40°C |

---

## Appendix B: Glossary

| Term | Definition |
|------|------------|
| Limiting Factor | The environmental variable most restricting growth |
| Photosynthesis Rate | Speed at which plant converts CO₂ to sugar |
| ppm | Parts per million (CO₂ concentration unit) |
| Stomata | Pores on leaves for gas exchange |
| Chloroplast | Cell organelle where photosynthesis occurs |

---

> [!TIP]
> **For the full vision with advanced physics, backend API, mobile support, and quiz generation, see the [Advanced PRD](./PRD_ADVANCED.md).**
