# Advanced PRD - Photosynthesis Simulation (Full Vision)
## The Architects: Simulating Nature's Masterpiece

---

## 1. Executive Summary

### Project Vision
Build a comprehensive, scientifically-accurate photosynthesis simulation platform that sets the standard for interactive biology education—featuring realistic physics, AI-powered learning, and enterprise-grade architecture.

### Mission Statement
Transform passive biology education into active discovery by providing students, educators, and enthusiasts with a professional-grade simulation that accurately models real-world plant biology while remaining accessible and engaging.

### Team
| Role | Name |
|------|------|
| Team Lead | Vinod Krishna Banda |
| Team Member | Rani Gadige |

### Target Users
- Middle school students (grades 6-8)
- High school & AP Biology students (grades 9-12)
- Biology educators and curriculum developers
- Science enthusiasts and lifelong learners
- Researchers seeking visualization tools

### Key Success Metrics
| Metric | Target |
|--------|--------|
| Initial Load Time | < 3 seconds |
| Frame Rate | 60 FPS consistent |
| Average Session Duration | 10+ minutes |
| Quiz Completion Rate | 70%+ |
| Return User Rate | 40%+ |
| API Response Time | < 200ms |
| Scientific Accuracy Score | 95%+ (validated by educators) |

### Development Timeline: 6 Weeks

| Phase | Duration | Focus |
|-------|----------|-------|
| Phase 1 | Week 1 | Enhanced 3D graphics, animations, design system |
| Phase 2 | Week 2 | Backend setup, database, advanced physics engine |
| Phase 3 | Week 3 | Full AI integration, quiz system, adaptive learning |
| Phase 4 | Week 4 | Performance optimization, mobile responsive design |
| Phase 5 | Week 5 | Testing, educator review, accessibility audit |
| Phase 6 | Week 6 | Final polish, documentation, production launch |

---

## 2. Product Goals & Objectives

### Primary Educational Objectives
1. **Scientific Accuracy**: Implement Farquhar-von Caemmerer-Berry model for realistic photosynthesis simulation
2. **Conceptual Mastery**: Students demonstrate understanding through AI-generated assessments
3. **Experimental Thinking**: Foster hypothesis-driven learning through guided experiments
4. **Data Literacy**: Develop skills in interpreting graphs and scientific data

### User Engagement Goals
- Average 3+ experiments per session
- 80% of users interact with AI tutor
- 60% of users attempt generated quizzes
- Users explore all environmental controls

### Technical Performance Goals
- 60 FPS on modern hardware, 30 FPS on lower-end
- Sub-200ms API response times
- 99.5% uptime for backend services
- Support 1000+ concurrent users

### Scalability Considerations
- Horizontal backend scaling via containerization
- CDN for 3D assets and static content
- Database sharding for future growth
- API versioning for backward compatibility

---

## 3. User Personas & User Stories

### Persona 1: Maya - The Curious Middle Schooler

| Attribute | Details |
|-----------|---------|
| Age | 13 years old, 7th grade |
| Background | Visual learner, enjoys games and interactive apps |
| Tech Comfort | High - daily smartphone/tablet user |
| Goals | Understand basic photosynthesis concepts, get good grades |
| Pain Points | Textbooks are boring, can't visualize molecular processes |

**User Stories:**
1. As Maya, I want to **see the plant change color when it's stressed** so that I understand health visually
2. As Maya, I want to **zoom into a leaf and see chloroplasts working** so that I understand the cellular level
3. As Maya, I want **quizzes that match what I just experimented with** so studying feels relevant
4. As Maya, I want **badges for completing experiments** so learning feels rewarding
5. As Maya, I want to **share my results with friends** so we can compare experiments
6. As Maya, I want **the AI to use simple words** so I don't get confused by jargon
7. As Maya, I want to **use it on my tablet** so I can study anywhere
8. As Maya, I want **fun animations** so the simulation feels alive

---

### Persona 2: Alex - The Advanced High Schooler

| Attribute | Details |
|-----------|---------|
| Age | 16 years old, AP Biology, chemistry club |
| Background | Aiming for top university, loves science |
| Tech Comfort | Expert - builds simple apps, uses data tools |
| Goals | Deep understanding for AP exam, explore research-level concepts |
| Pain Points | Simplified tools don't prepare for college, wants real equations |

**User Stories:**
1. As Alex, I want to **see the actual Farquhar model equations** so I understand the real science
2. As Alex, I want to **export my data as CSV** so I can analyze it in Excel/Python
3. As Alex, I want to **compare multiple experiments side-by-side** so I can identify patterns
4. As Alex, I want to **adjust advanced parameters like Rubisco activity** so I can simulate mutations
5. As Alex, I want **AP-level quiz questions** so I can prepare for my exam
6. As Alex, I want to **see references to real research papers** so I can read more
7. As Alex, I want **keyboard shortcuts** so I can work faster
8. As Alex, I want to **simulate different plant species** so I can compare C3 vs C4 photosynthesis

---

### Persona 3: Mr. Thompson - The Biology Teacher

| Attribute | Details |
|-----------|---------|
| Age | 42 years old, department head |
| Background | 15 years teaching, leads curriculum development |
| Tech Comfort | Moderate - uses LMS, basic tech tools |
| Goals | Demonstrate concepts clearly, save lesson prep time |
| Pain Points | Lab equipment expensive, hard to show molecular processes |

**User Stories:**
1. As Mr. Thompson, I want to **create custom presets for my lesson** so I can demonstrate specific concepts
2. As Mr. Thompson, I want to **lock settings during demos** so students can't accidentally change them
3. As Mr. Thompson, I want **downloadable lesson plans** so I can integrate with my curriculum
4. As Mr. Thompson, I want to **generate quizzes for my class** so I can assess understanding
5. As Mr. Thompson, I want **alignment with NGSS standards** so I meet requirements
6. As Mr. Thompson, I want **a presentation mode** so it displays well on projectors
7. As Mr. Thompson, I want **student-friendly tooltips** so I don't have to explain every term
8. As Mr. Thompson, I want to **print summary sheets** so students have reference material

---

### Persona 4: Sam - The Self-Learner

| Attribute | Details |
|-----------|---------|
| Age | 28, hobbyist gardener, works in marketing |
| Background | No formal biology education, curious about plants |
| Tech Comfort | Average - comfortable with apps and websites |
| Goals | Understand plant needs for better gardening |
| Pain Points | Most resources are too academic or too basic |

**User Stories:**
1. As Sam, I want **practical explanations** so I can apply knowledge to my garden
2. As Sam, I want to **simulate outdoor conditions** so I can predict how my plants will do
3. As Sam, I want to **learn at my own pace** so I don't feel rushed
4. As Sam, I want **real-world examples** so abstract concepts make sense
5. As Sam, I want to **save my favorite setups** so I can reference them later
6. As Sam, I want **mobile access** so I can learn during my commute

---

## 4. Core Features & Functionality

### 4.1 Interactive Environmental Controls (Advanced)

#### Light Intensity Control
| Property | Specification |
|----------|---------------|
| Range | 0-2000 µmol/m²/s PAR |
| UI Element | Slider + direct input field |
| Display | Both percentage AND absolute units |
| Visual Effect | Physically-based lighting, shadows, sun angle |
| Plant Response | Non-linear light response curve |

**Light Response Curve (Michaelis-Menten):**
```javascript
function lightResponse(I, Imax = 2000, Km = 200) {
  return (I * Amax) / (I + Km);  // Hyperbolic saturation
}
```

**Additional Light Features:**
- Light spectrum selector (full sun, shade, artificial)
- Day/night cycle simulation
- Sun angle adjustment

---

#### CO₂ Concentration Control
| Property | Specification |
|----------|---------------|
| Range | 0-2000 ppm |
| Default | 420 ppm (current atmospheric) |
| Advanced | CO₂ compensation point display |
| Visual Effect | Molecular particle simulation showing CO₂ flow |
| Plant Response | Saturation curve with compensation point |

**CO₂ Response Model:**
```javascript
function co2Response(Ca, Gamma = 42.75, Kc = 404.9, Ko = 278.4, O = 210) {
  // Farquhar model parameters
  const Ci = Ca * 0.7;  // Internal CO₂ (simplified)
  return (Ci - Gamma) / (Ci + Kc * (1 + O / Ko));
}
```

---

#### Temperature Control
| Property | Specification |
|----------|---------------|
| Range | -10 to 60°C |
| Display | °C, °F, and Kelvin options |
| Visual Effect | Atmospheric distortion, frost/heat effects |
| Plant Response | Q10 temperature coefficient, enzyme denaturation |

**Temperature Response:**
```javascript
function temperatureResponse(T, Topt = 25, Tmin = 0, Tmax = 45) {
  if (T < Tmin || T > Tmax) return 0;
  
  const a = (T - Tmin) / (Topt - Tmin);
  const b = (Tmax - T) / (Tmax - Topt);
  
  // Peaked curve with thermal denaturation
  return Math.pow(a, 2) * Math.pow(b, 2) * Math.exp(2 * (a + b - 2));
}
```

---

#### NEW: Water Availability Control
| Property | Specification |
|----------|---------------|
| Range | 0-100% (soil moisture) |
| Default | 70% |
| Visual Effect | Soil color changes, wilting animation |
| Plant Response | Stomatal conductance modifier |

---

#### NEW: Nutrient Level Control
| Property | Specification |
|----------|---------------|
| Range | 0-200% (relative to optimal) |
| Dashboard | N, P, K individual sliders |
| Visual Effect | Leaf coloration (chlorosis, necrosis) |
| Plant Response | Maximum photosynthetic capacity modifier |

---

### 4.2 3D Visualization System (Advanced)

#### High-Fidelity Plant Model

```
Advanced Plant Model: Detailed Dicot (Tomato/Bean)

Structure:
├── Main Stem
│   ├── Internodes (variable length based on light)
│   ├── Growth animation (realistic)
│   └── Tropism response (bends toward light)
├── Leaves (10-20 leaves)
│   ├── Individual leaf models with veins
│   ├── Dynamic positioning (heliotropism)
│   ├── Color gradients (health indicators)
│   └── Wilting/turgidity animation
├── Roots (toggleable visibility)
│   ├── Primary root
│   ├── Secondary roots
│   └── Root hair density based on nutrients
├── Flowers (growth stage dependent)
└── Cellular View (zoom level)
    ├── Palisade mesophyll
    ├── Chloroplasts with grana
    └── Light particle absorption animation
```

**Technical Specifications:**
| Property | Specification |
|----------|---------------|
| Geometry | 5,000-20,000 triangles (LOD system) |
| Textures | PBR materials with normal maps |
| Animation | Skeletal rig with blend shapes |
| Framework | Babylon.js or Three.js with custom shaders |
| LOD Levels | 3 (full, medium, low detail) |

---

#### Enhanced Environment

| Element | Implementation |
|---------|----------------|
| Sky | Dynamic HDRI with sun position |
| Ground | Parallax soil texture, moisture visualization |
| Atmosphere | Volumetric particles for CO₂/O₂ |
| Weather | Optional rain, clouds |
| Pot/Container | Multiple options (lab beaker, pot, hydroponic) |

---

#### Advanced Camera System

- Smooth interpolation between viewpoints
- Preset cameras: Full plant, Leaf close-up, Cellular, Cross-section
- Cinematic mode for recordings
- VR-ready camera for future WebXR support

---

### 4.3 Real-Time Data Visualization (5+ Charts)

#### Graph 1: Photosynthesis Rate Over Time
- Real-time streaming line chart
- Zoom and pan capabilities
- Export selected time range
- Multiple data series overlay

#### Graph 2: Light Response Curve
- X: Light intensity, Y: Photosynthesis rate
- Shows current operating point
- Saturation plateau visible
- Compensation point marked

#### Graph 3: CO₂ Response Curve
- X: CO₂ concentration, Y: Assimilation rate
- Rubisco and RuBP limitation regions
- Compensation point annotation

#### Graph 4: Temperature Response Curve
- X: Temperature, Y: Rate
- Optimal range shaded
- Q10 coefficient display

#### Graph 5: Limiting Factor Analysis (Dynamic)
```
┌─────────────────────────────────────────────┐
│  Current Limitation Analysis                │
│                                             │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐  │
│  │Light│ │ CO₂ │ │Temp │ │Water│ │Nutr.│  │
│  │ 85% │ │ 65% │ │ 92% │ │ 78% │ │ 80% │  │
│  └──▲──┘ └──▲──┘ └─────┘ └─────┘ └─────┘  │
│     │       │                               │
│     │       └─── LIMITING FACTOR ───┘      │
│                                             │
└─────────────────────────────────────────────┘
```

#### Graph 6: Experiment Comparison
- Side-by-side comparison of saved experiments
- Statistical analysis (mean, variance)
- Export comparison report

**Charting Library:** D3.js v7 for full customization

---

### 4.4 Physics Simulation Engine (Advanced)

#### Farquhar-von Caemmerer-Berry Model

```javascript
class AdvancedPhotosynthesisSimulator {
  constructor() {
    // Model parameters
    this.Vcmax25 = 120;      // Maximum carboxylation rate at 25°C
    this.Jmax25 = 200;       // Maximum electron transport at 25°C
    this.Rd25 = 1.5;         // Respiration at 25°C
    this.Kc25 = 404.9;       // Michaelis constant for CO₂
    this.Ko25 = 278.4;       // Michaelis constant for O₂
    this.Gamma25 = 42.75;    // CO₂ compensation point
    this.O = 210;            // O₂ concentration (mmol/mol)
  }

  calculate(light, co2, temperature, stomatalConductance) {
    // Temperature-dependent parameters
    const Vcmax = this.tempCorrect(this.Vcmax25, temperature, 'Vcmax');
    const Jmax = this.tempCorrect(this.Jmax25, temperature, 'Jmax');
    const Kc = this.tempCorrect(this.Kc25, temperature, 'Kc');
    const Ko = this.tempCorrect(this.Ko25, temperature, 'Ko');
    const Gamma = this.tempCorrect(this.Gamma25, temperature, 'Gamma');
    const Rd = this.tempCorrect(this.Rd25, temperature, 'Rd');

    // Internal CO₂ (coupled to stomatal conductance)
    const Ci = this.calculateCi(co2, stomatalConductance);

    // Rubisco-limited rate (Wc)
    const Wc = (Vcmax * (Ci - Gamma)) / (Ci + Kc * (1 + this.O / Ko));

    // Electron transport-limited rate (Wj)
    const J = this.electronTransport(light, Jmax);
    const Wj = (J * (Ci - Gamma)) / (4 * Ci + 8 * Gamma);

    // TPU limitation (Wp) - simplified
    const Wp = 3 * this.TPU;

    // Net photosynthesis
    const A = Math.min(Wc, Wj, Wp) - Rd;

    return {
      netPhotosynthesis: Math.max(0, A),
      rubiscoLimited: Wc,
      lightLimited: Wj,
      tpuLimited: Wp,
      respiration: Rd,
      limitingProcess: this.identifyLimitation(Wc, Wj, Wp),
      internalCO2: Ci
    };
  }

  electronTransport(I, Jmax) {
    const theta = 0.7;  // Curvature factor
    const alpha = 0.3;  // Quantum yield
    const I2 = I * alpha;
    
    // Quadratic solution for J
    return (I2 + Jmax - Math.sqrt((I2 + Jmax)**2 - 4 * theta * I2 * Jmax)) 
           / (2 * theta);
  }

  tempCorrect(param25, T, type) {
    // Arrhenius temperature correction
    const R = 8.314;  // Gas constant
    const Tk = T + 273.15;
    const Tref = 298.15;
    
    const activationEnergies = {
      'Vcmax': 65330,
      'Jmax': 37000,
      'Kc': 79430,
      'Ko': 36380,
      'Gamma': 37830,
      'Rd': 46390
    };
    
    const Ha = activationEnergies[type];
    return param25 * Math.exp((Ha * (Tk - Tref)) / (Tref * R * Tk));
  }
}
```

**Backend Integration:**
Complex calculations offloaded to Python/Node.js backend for performance and accuracy.

---

### 4.5 AI Integration (Full Features)

#### Feature 1: Context-Aware AI Tutor

**Capabilities:**
- Understands current simulation state
- Remembers conversation history
- Adapts explanations to user skill level
- Can execute simulation changes via commands
- Provides Socratic questioning

**System Prompt Template:**
```
You are an expert biology tutor specializing in photosynthesis and plant 
physiology. You are helping a student understand photosynthesis through 
an interactive simulation.

CURRENT SIMULATION STATE:
- Light: {light} µmol/m²/s (PAR)
- CO₂: {co2} ppm
- Temperature: {temperature}°C
- Water: {water}%
- Current photosynthesis rate: {rate} µmol CO₂/m²/s
- Limiting factor: {limiting_factor}
- User skill level: {skill_level}

GUIDELINES:
1. For middle school: Use analogies, avoid jargon, keep under 100 words
2. For high school: Include equations, reference real research
3. Always relate explanations to what they're seeing in the simulation
4. Suggest experiments they could try
5. Ask follow-up questions to check understanding

AVAILABLE COMMANDS (you can suggest these):
- [SET_LIGHT:value] - Set light to value
- [SET_CO2:value] - Set CO₂ to value
- [LOAD_PRESET:name] - Load a preset experiment
- [GENERATE_QUIZ] - Create a quiz based on current topic
```

---

#### Feature 2: Adaptive Quiz Generation

**Question Types:**
1. **Multiple Choice** - Standard format
2. **True/False** - Quick checks
3. **Numeric Input** - Calculate expected values
4. **Prediction** - "What will happen if..."
5. **Graph Interpretation** - Analyze displayed data
6. **Experiment Design** - Suggest how to test a hypothesis

**Quiz Generation API:**
```javascript
async function generateQuiz(context) {
  const response = await fetch('/api/ai/generate-quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      difficulty: context.userLevel, // 'middle', 'high', 'advanced'
      topics: context.exploredConcepts,
      experimentHistory: context.experiments,
      numQuestions: 5,
      questionTypes: ['multiple_choice', 'prediction', 'numeric']
    })
  });
  
  return response.json();
}
```

**Sample Generated Quiz:**
```json
{
  "questions": [
    {
      "id": 1,
      "type": "prediction",
      "question": "You have the plant at 25°C and 400 ppm CO₂. The light is currently at 50%. If you increase the light to 100%, what do you predict will happen to the photosynthesis rate?",
      "options": [
        "Double the rate",
        "Increase by about 30-40%",
        "No change because CO₂ is limiting",
        "Decrease due to photoinhibition"
      ],
      "correct": 1,
      "explanation": "Based on the light response curve, photosynthesis starts to saturate around 60-70% light. Increasing from 50% to 100% will help, but not double the rate because of diminishing returns.",
      "relatedConcept": "light_saturation"
    }
  ]
}
```

---

#### Feature 3: Guided Learning Paths

**Predefined Paths:**
1. **Introduction to Photosynthesis** (Middle School)
   - What is photosynthesis?
   - Why do plants need light?
   - What comes in, what goes out?
   
2. **Limiting Factors Deep Dive** (High School)
   - Liebig's Law explanation
   - Testing each factor
   - Multi-factor interactions
   
3. **AP Biology Prep** (Advanced)
   - Light reactions vs Calvin cycle
   - Electron transport chain
   - C3 vs C4 photosynthesis

---

### 4.6 Experiment Management (Enhanced)

#### Cloud Sync (Optional)
- Save experiments to browser IndexedDB
- Optional export to cloud (no auth, anonymous links)
- Share experiments via unique URLs

#### Advanced Save Features
```javascript
const experimentSchema = {
  id: 'uuid-v4',
  name: 'My Experiment',
  created: 'ISO-8601 timestamp',
  modified: 'ISO-8601 timestamp',
  version: 2,
  settings: {
    light: 1500,
    co2: 600,
    temperature: 28,
    water: 80,
    nutrients: { n: 100, p: 100, k: 100 }
  },
  timeSeriesData: [
    { timestamp: 0, rate: 0, growth: 0 },
    { timestamp: 500, rate: 5.2, growth: 0.02 }
    // ... up to 10 minutes of data
  ],
  annotations: [
    { timestamp: 30000, note: 'Increased light' }
  ],
  quizResults: {
    attempted: 5,
    correct: 4
  },
  tags: ['high-temperature', 'experiment-1']
};
```

#### Export Formats
- JSON (full data)
- CSV (time series data)
- PDF (summary report with graphs)
- PNG (graph snapshots)

---

### 4.7 Educational Content Layer (Enhanced)

#### Curriculum Alignment
- NGSS standards mapping
- Common Core connections
- AP Biology correlation
- IB Biology alignment

#### Interactive Glossary
- 50+ terms with definitions
- Visual illustrations
- Pronunciation guides
- Related terms linking

#### Resource Library
- Embedded videos (YouTube, educational sources)
- External links to research papers
- Teacher guides (downloadable PDF)
- Student worksheets

---

## 5. User Interface & Experience Design

### 5.1 Responsive Layout System

**Desktop (1200px+)**
```
┌──────────────────────────────────────────────────────────────────┐
│  Header: Logo │ Nav │ Mode Toggle │ Settings │ AI Chat │ Help   │
├────────────┬───────────────────────────────┬─────────────────────┤
│ Controls   │        3D Viewport            │    Data Panel       │
│ Panel      │                               │                     │
│ (280px)    │       (flexible)              │    (320px)          │
└────────────┴───────────────────────────────┴─────────────────────┘
│  Timeline / Experiment Controls                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Tablet (768px - 1199px)**
```
┌────────────────────────────────────────┐
│  Header                                │
├────────────────────────────────────────┤
│          3D Viewport                   │
│          (full width)                  │
├──────────────────┬─────────────────────┤
│  Controls (50%)  │   Data Panel (50%)  │
└──────────────────┴─────────────────────┘
```

**Mobile (< 768px)**
```
┌─────────────────────┐
│  Header (compact)   │
├─────────────────────┤
│    3D Viewport      │
│    (swipeable)      │
├─────────────────────┤
│ [Controls] [Data]   │ ← Tab navigation
│                     │
│  Active Tab Content │
│                     │
└─────────────────────┘
```

---

### 5.2 Design System

**Color Palette:**
```css
:root {
  /* Brand Colors */
  --brand-primary: #059669;    /* Emerald 600 */
  --brand-secondary: #0d9488;  /* Teal 600 */
  --brand-accent: #f59e0b;     /* Amber 500 */
  
  /* Semantic Colors */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
  
  /* Neutral Scale */
  --gray-50: #fafafa;
  --gray-100: #f4f4f5;
  --gray-200: #e4e4e7;
  --gray-700: #3f3f46;
  --gray-800: #27272a;
  --gray-900: #18181b;
  
  /* Dark Mode */
  --dark-bg: #0f172a;
  --dark-surface: #1e293b;
  --dark-border: #334155;
}
```

**Typography:**
```css
/* Font Stack */
--font-sans: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Scale */
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
--text-3xl: 1.875rem;
```

**Motion:**
```css
--transition-fast: 150ms ease;
--transition-normal: 250ms ease;
--transition-slow: 400ms ease;

--ease-out-expo: cubic-bezier(0.19, 1, 0.22, 1);
```

---

### 5.3 Accessibility (WCAG 2.1 AA)

| Requirement | Implementation |
|-------------|----------------|
| Color contrast | 4.5:1 minimum for text |
| Focus indicators | 3px visible ring |
| Keyboard navigation | All controls accessible |
| Screen readers | ARIA labels, live regions |
| Motion | prefers-reduced-motion respected |
| Text scaling | Supports up to 200% zoom |

**Accessibility Features:**
- High contrast mode toggle
- Dyslexia-friendly font option
- Audio descriptions for graph changes
- Keyboard shortcut reference panel

---

## 6. Technical Specifications

### 6.1 Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18+ | UI framework |
| **3D Engine** | Babylon.js 6+ | High-performance 3D |
| **State** | Zustand + React Query | Client state + server cache |
| **Styling** | Tailwind CSS 3.4+ | Utility-first CSS |
| **Charts** | D3.js v7 | Custom data visualization |
| **Build** | Vite 5+ | Fast development builds |
| **Testing** | Vitest + Playwright | Unit + E2E tests |
| **Backend** | Node.js + Express | API server |
| **Database** | MongoDB | Experiment data, analytics |
| **Cache** | Redis | Calculation caching |
| **Scientific** | NumPy (Python) | Complex calculations |
| **AI** | OpenRouter API | LLM integration |
| **Hosting** | Vercel (FE) + Railway (BE) | Cloud deployment |
| **CDN** | Cloudflare | Asset delivery |
| **Monitoring** | Sentry + Plausible | Errors + Analytics |

---

### 6.2 Architecture Diagram

```mermaid
flowchart TB
    subgraph Client
        React[React App]
        Babylon[Babylon.js 3D]
        D3[D3.js Charts]
        Zustand[State Store]
    end
    
    subgraph Backend
        Express[Express API]
        Python[Python Calculator]
        Redis[Redis Cache]
        Postgres[(MongoDB)]
    end
    
    subgraph External
        OpenRouter[OpenRouter AI]
        CDN[Cloudflare CDN]
    end
    
    React --> Express
    React --> CDN
    React --> OpenRouter
    Express --> Python
    Express --> Redis
    Express --> Postgres
    Babylon --> CDN
```

---

### 6.3 API Specifications

#### Endpoint 1: Calculate Photosynthesis (Complex)
```
POST /api/v1/calculate/photosynthesis

Request:
{
  "light": 1500,           // µmol/m²/s
  "co2": 600,              // ppm
  "temperature": 28,       // °C
  "water": 80,             // %
  "nutrients": {
    "nitrogen": 100,
    "phosphorus": 100,
    "potassium": 100
  },
  "plantType": "c3_dicot", // Optional
  "modelVersion": "farquhar_v2"
}

Response:
{
  "success": true,
  "data": {
    "netPhotosynthesis": 18.5,  // µmol CO₂/m²/s
    "grossPhotosynthesis": 20.1,
    "respiration": 1.6,
    "limitingFactor": "co2",
    "limitingProcess": "rubisco",
    "factors": {
      "light": 0.95,
      "co2": 0.72,
      "temperature": 0.88,
      "water": 0.92,
      "nutrients": 0.98
    },
    "growthRate": 0.15,  // cm/hour
    "internalCO2": 420,
    "stomatalConductance": 0.25
  },
  "calculationTime": 45  // ms
}
```

#### Endpoint 2: AI Chat Completion
```
POST /api/v1/ai/chat

Request:
{
  "message": "Why is my plant not growing faster?",
  "simulationContext": { ... },
  "conversationHistory": [...],
  "userLevel": "high_school"
}

Response:
{
  "response": "Looking at your current setup...",
  "suggestions": [
    { "action": "SET_CO2", "value": 800, "reason": "..." }
  ],
  "relatedConcepts": ["limiting_factors", "co2_saturation"],
  "followUpQuestions": ["Would you like to see what happens..."]
}
```

#### Endpoint 3: Generate Quiz
```
POST /api/v1/ai/quiz

Request:
{
  "difficulty": "high_school",
  "numQuestions": 5,
  "topics": ["limiting_factors", "temperature"],
  "experimentHistory": [...]
}

Response:
{
  "quizId": "quiz_123",
  "questions": [...],
  "estimatedTime": "5 minutes"
}
```

#### Endpoint 4: Analytics Event
```
POST /api/v1/analytics/event

Request:
{
  "event": "experiment_completed",
  "properties": {
    "duration": 180,
    "factorsModified": ["light", "co2"],
    "quizAttempted": true
  },
  "sessionId": "anonymous_uuid"
}
```

---

### 6.4 Performance Budgets

| Metric | Budget | Measurement |
|--------|--------|-------------|
| First Contentful Paint | < 1.0s | Lighthouse |
| Largest Contentful Paint | < 2.5s | Lighthouse |
| Time to Interactive | < 3.0s | Lighthouse |
| Cumulative Layout Shift | < 0.1 | Lighthouse |
| Total Bundle Size | < 800KB gzipped | Build |
| 3D Assets | < 5MB total | CDN |
| API Response (p95) | < 200ms | Server logs |
| Frame Rate | 60 FPS | Stats.js |

---

## 7. Development Timeline (6 Weeks)

### Phase 1: Foundation (Week 1)
- [ ] Enhanced 3D scene with Babylon.js
- [ ] High-fidelity plant model with animations
- [ ] Advanced camera system
- [ ] Complete design system implementation
- [ ] Responsive layout scaffolding

### Phase 2: Backend & Physics (Week 2)
- [ ] Express.js API setup
- [ ] MongoDB database schema
- [ ] Farquhar model implementation (Python)
- [ ] Redis caching layer
- [ ] API documentation

### Phase 3: AI Features (Week 3)
- [ ] Context-aware AI tutor
- [ ] Quiz generation system
- [ ] Guided learning paths
- [ ] Conversation memory
- [ ] Command execution from AI

### Phase 4: Optimization (Week 4)
- [ ] Mobile responsive design
- [ ] Performance optimization
- [ ] LOD system for 3D
- [ ] Service worker for offline
- [ ] Progressive loading

### Phase 5: Testing & Review (Week 5)
- [ ] Unit test coverage (80%+)
- [ ] E2E test suite
- [ ] Accessibility audit
- [ ] Educator review sessions
- [ ] Scientific accuracy validation

### Phase 6: Launch (Week 6)
- [ ] Production deployment
- [ ] CDN configuration
- [ ] Monitoring setup
- [ ] Documentation completion
- [ ] Marketing materials

---

## 8. Testing & Quality Assurance

### Test Coverage Requirements

| Category | Tool | Target Coverage |
|----------|------|-----------------|
| Unit Tests | Vitest | 80%+ |
| Integration | Vitest | Key flows |
| E2E | Playwright | Critical paths |
| Visual | Percy | UI components |
| Performance | Lighthouse CI | All pages |
| Accessibility | axe-core | Zero violations |

### Test Categories

**Scientific Accuracy Tests:**
- Validate Farquhar model against published data
- Temperature response curve verification
- Light saturation behavior
- CO₂ compensation point accuracy

**Educator Validation:**
- Content review by 3+ biology teachers
- Classroom trial feedback
- NGSS alignment verification

---

## 9. Security & Privacy

### Security Measures
- HTTPS everywhere
- Rate limiting (100 req/min per IP)
- Input sanitization
- CSP headers
- No cookies (privacy-first)
- Anonymous analytics only

### API Security
- API key rotation
- Request signing
- Error message sanitization
- Dependency vulnerability scanning

---

## 10. Ready to Build Checklist

### Accounts & Services
- [ ] OpenRouter API access
- [ ] Vercel account
- [ ] Railway or Render account
- [ ] PostgreSQL instance
- [ ] Redis instance
- [ ] Cloudflare account
- [ ] Sentry account
- [ ] GitHub repository

### Development Environment
- [ ] Node.js 20+
- [ ] Python 3.10+ (for scientific calculations)
- [ ] PostgreSQL 15+ locally
- [ ] Redis locally or Docker
- [ ] VS Code with extensions

### Initial Setup Commands
```bash
# Clone repository
git clone https://github.com/yourname/photosynthesis-sim.git
cd photosynthesis-sim

# Frontend setup
cd frontend
npm install
cp .env.example .env.local
npm run dev

# Backend setup
cd ../backend
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev

# Python calculator
cd ../calculator
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
python server.py
```

### Definition of Done (Advanced)
1. ✅ All 6 environmental controls working with accurate physics
2. ✅ High-fidelity 3D plant with realistic animations
3. ✅ 5+ interactive charts with zoom/pan
4. ✅ Full AI tutor with context awareness
5. ✅ Adaptive quiz generation
6. ✅ Guided learning paths
7. ✅ Mobile responsive design
8. ✅ Offline support via service worker
9. ✅ Backend API with caching
10. ✅ 80%+ test coverage
11. ✅ Accessibility audit passed
12. ✅ Educator validation completed
13. ✅ Production deployment live
14. ✅ Documentation complete

---

## 11. Future Roadmap (Post-Launch)

| Feature | Priority | Timeline |
|---------|----------|----------|
| VR/AR mode (WebXR) | Medium | Q2 |
| Additional plant species | High | Q2 |
| Teacher dashboard | High | Q2 |
| Multi-language support | Medium | Q3 |
| Cellular respiration module | High | Q3 |
| Multiplayer experiments | Low | Q4 |
| Mobile native apps | Low | Q4 |
| Curriculum marketplace | Medium | Q4 |

---

## Appendix A: Scientific References

1. Farquhar, G.D., von Caemmerer, S., Berry, J.A. (1980). "A biochemical model of photosynthetic CO₂ assimilation in leaves of C3 species." *Planta*, 149, 78-90.

2. Bernacchi, C.J., et al. (2001). "Improved temperature response functions for models of Rubisco-limited photosynthesis." *Plant, Cell & Environment*, 24, 253-259.

3. Medlyn, B.E., et al. (2011). "Reconciling the optimal and empirical approaches to modelling stomatal conductance." *Global Change Biology*, 17, 2134-2144.

---

## Appendix B: MVP vs Advanced Comparison

| Feature | MVP | Advanced |
|---------|-----|----------|
| Environmental Controls | 3 | 6+ |
| Plant Model | Low-poly | High-fidelity with LOD |
| Physics Model | Simplified | Farquhar (full) |
| Graphs | 2-3 basic | 5+ with zoom/pan |
| AI Tutor | Basic chat | Context-aware, commands |
| Quizzes | None | Adaptive generation |
| Backend | None | Full API |
| Mobile | Desktop only | Fully responsive |
| Offline | No | Yes (service worker) |
| Presets | 4 | 10+ custom |
| Export | JSON only | JSON, CSV, PDF |
| Learning Paths | None | 3+ guided paths |
| Accessibility | Basic | WCAG 2.1 AA |
| Testing | Manual | Automated suite |

---

> [!TIP]
> **For the streamlined 1-day build, see the [MVP PRD](./PRD_MVP.md).**
