# Vinod Krishna - Backend Prompts
## The Architects: Photosynthesis Simulation

These prompts are designed to be used with AI coding assistants to implement each backend task.

---

## MVP Prompts

### Prompt V1: OpenRouter AI Integration

```
Create an AI tutor integration service for a photosynthesis simulation app using OpenRouter API.

Requirements:
1. Create a file `src/lib/aiTutor.js` with an async function `askAITutor(question, simulationContext)`
2. The simulationContext object contains: { light, co2, temperature, currentRate, limitingFactor }
3. Use fetch to call OpenRouter API at https://openrouter.ai/api/v1/chat/completions
4. Model: openai/gpt-3.5-turbo
5. Max tokens: 250

System prompt should:
- State you're a friendly biology tutor for middle/high school students
- Include current simulation values in the context
- Instruct to keep responses under 150 words
- Use simple language and analogies

Include:
- Error handling with try/catch
- Return { response: string, error: string | null }
- Timeout after 10 seconds
- API key from environment variable VITE_OPENROUTER_API_KEY

Also create a React hook `src/hooks/useAITutor.js` that:
- Manages loading state
- Stores conversation history (last 5 messages)
- Provides sendMessage function
- Handles error states
```

---

### Prompt V2: Physics Simulation Engine

```
Create a simplified photosynthesis simulation engine in JavaScript.

Create file `src/lib/simulator.js` with a class PhotosynthesisSimulator:

Constructor:
- baseGrowthRate = 0.1 (cm per second at optimal conditions)
- totalGrowth = 0
- currentRate = 0

Methods:
1. update(light, co2, temperature) - returns { rate, limitingFactor, factors, totalGrowth }
   - light: 0-100 (percentage)
   - co2: 0-2000 (ppm)
   - temperature: 0-50 (Celsius)

2. lightResponse(intensity) - returns factor 0-1
   - Linear up to 80%, then saturates at 1.0
   - Formula: Math.min(intensity / 80, 1.0)

3. co2Response(ppm) - returns factor 0-1
   - Saturates around 800 ppm with max multiplier of 1.5x
   - Formula: Math.min(ppm / 400, 1.5) / 1.5

4. temperatureResponse(temp) - returns factor 0-1
   - Gaussian curve centered at 25°C with width 10
   - Formula: Math.exp(-Math.pow(temp - 25, 2) / 200)

5. reset() - resets totalGrowth and currentRate to 0

Implementation of update():
- Calculate all three factors
- Find minimum (Liebig's Law of the Minimum)
- Identify which factor is limiting
- currentRate = baseGrowthRate * minimum factor
- Add to totalGrowth (assuming 500ms tick interval)
- Return results object

Export the class as default.
```

---

### Prompt V3: Local Storage Service

```
Create a local storage service for saving and loading experiment data.

File: `src/lib/storage.js`

Functions to implement:

1. saveExperiment(experimentData)
   - experimentData: { name, settings: { light, co2, temperature }, results: { finalGrowth, duration } }
   - Add timestamp automatically
   - Save to localStorage key 'photosynthesis_experiment'
   - Return true on success, false on failure

2. loadExperiment()
   - Load from localStorage 'photosynthesis_experiment'
   - Return null if not found or invalid JSON
   - Return the experiment object if valid

3. clearExperiment()
   - Remove the saved experiment
   - Return true

4. exportExperimentAsJSON()
   - Get saved experiment
   - Create a downloadable JSON file
   - Trigger browser download with filename 'experiment-{timestamp}.json'

5. hasExperiment()
   - Return boolean indicating if saved data exists

Schema for saved data:
{
  name: string,
  timestamp: number (Date.now()),
  settings: {
    light: number,
    co2: number,
    temperature: number
  },
  results: {
    finalGrowth: number,
    duration: number
  }
}

Handle errors gracefully - localStorage may be unavailable in incognito mode.
```

---

## Advanced Prompts

### Prompt V4: Backend Server Setup

```
Set up an Express.js backend server with TypeScript for a photosynthesis simulation API.

Directory: backend/

1. Initialize project:
   - package.json with scripts: dev, build, start
   - TypeScript configuration (strict mode)
   - ESLint + Prettier

2. Dependencies:
   - express, cors, helmet, morgan
   - dotenv for env vars
   - zod for validation
   - TypeScript + ts-node-dev for development

3. Create src/index.ts:
   - Express app on port 5000 (from env)
   - Middleware: helmet, cors (allow frontend origin), express.json, morgan
   - Health check: GET /api/health returns { status: 'ok', timestamp }
   - Error handling middleware
   - Graceful shutdown handling

4. Project structure:
   backend/
   ├── src/
   │   ├── index.ts
   │   ├── config/
   │   │   └── env.ts
   │   ├── routes/
   │   │   └── index.ts
   │   ├── controllers/
   │   ├── services/
   │   ├── middleware/
   │   │   └── errorHandler.ts
   │   └── utils/
   ├── package.json
   ├── tsconfig.json
   └── .env.example

5. Environment variables:
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   OPENROUTER_API_KEY=
   DATABASE_URL=
   REDIS_URL=
```

---

### Prompt V5: Database Schema Setup

```
Create a MongoDB database schema using Mongoose for the photosynthesis simulation.

1. Install dependencies:
   npm install mongoose

2. Create src/config/database.ts:
   - Connect to MONGODB_URI from environment
   - Handle connection errors and events
   - Graceful disconnect on process exit

3. Create Mongoose schemas (src/models/):

// src/models/Experiment.ts
import mongoose from 'mongoose';

const experimentSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  name: { type: String },
  settings: {
    light: Number,
    co2: Number,
    temperature: Number,
    water: Number,
    nutrients: {
      nitrogen: Number,
      phosphorus: Number,
      potassium: Number
    }
  },
  results: {
    finalGrowth: Number,
    duration: Number,
    limitingFactors: [String]
  },
  timeSeriesData: [{
    timestamp: Number,
    rate: Number,
    growth: Number
  }]
}, { timestamps: true });

export const Experiment = mongoose.model('Experiment', experimentSchema);

// src/models/AnalyticsEvent.ts
const analyticsEventSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  eventType: { type: String, required: true, index: true },
  properties: mongoose.Schema.Types.Mixed
}, { timestamps: true });

analyticsEventSchema.index({ createdAt: 1 });
export const AnalyticsEvent = mongoose.model('AnalyticsEvent', analyticsEventSchema);

// src/models/QuizResult.ts
const quizResultSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  quizType: { type: String, required: true },
  questionsData: mongoose.Schema.Types.Mixed,
  score: { type: Number, required: true },
  maxScore: { type: Number, required: true },
  completedAt: { type: Date, default: Date.now }
});

export const QuizResult = mongoose.model('QuizResult', quizResultSchema);

4. Create src/models/index.ts to export all models

5. Environment variable:
   MONGODB_URI=mongodb://localhost:27017/photosynthesis
   # or MongoDB Atlas connection string for production
```

---

### Prompt V6: Farquhar Photosynthesis Model (Python)

```
Create a Python FastAPI microservice implementing the Farquhar-von Caemmerer-Berry photosynthesis model.

Directory: calculator/

1. Setup:
   - requirements.txt: fastapi, uvicorn, numpy, scipy, pydantic
   - Python 3.10+

2. Create main.py with FastAPI app:

POST /calculate endpoint:
Input (Pydantic model):
{
  "light": float,        // µmol/m²/s PAR (0-2000)
  "co2": float,          // ppm (0-2000)
  "temperature": float,  // Celsius (-10 to 60)
  "water": float,        // 0-100 percentage (optional, default 100)
}

3. Implement Farquhar model in photosynthesis.py:

Parameters at 25°C:
- Vcmax25 = 120 µmol/m²/s (max carboxylation rate)
- Jmax25 = 200 µmol/m²/s (max electron transport)
- Rd25 = 1.5 µmol/m²/s (respiration)
- Kc25 = 404.9 µbar (Michaelis constant CO₂)
- Ko25 = 278.4 mbar (Michaelis constant O₂)
- Gamma25 = 42.75 µbar (CO₂ compensation point)
- O = 210 mbar (O₂ concentration)

Temperature correction (Arrhenius):
def temp_correct(param25, T, activation_energy):
    R = 8.314  # Gas constant
    Tk = T + 273.15
    Tref = 298.15
    return param25 * exp((activation_energy * (Tk - Tref)) / (Tref * R * Tk))

Activation energies (J/mol):
- Vcmax: 65330
- Jmax: 37000
- Kc: 79430
- Ko: 36380
- Gamma: 37830
- Rd: 46390

Electron transport (J):
def electron_transport(I, Jmax, theta=0.7, alpha=0.3):
    I2 = I * alpha
    return (I2 + Jmax - sqrt((I2 + Jmax)**2 - 4*theta*I2*Jmax)) / (2*theta)

Calculate:
- Ci = Ca * 0.7 (internal CO₂, simplified)
- Wc = Vcmax * (Ci - Gamma) / (Ci + Kc * (1 + O / Ko))  # Rubisco-limited
- Wj = J * (Ci - Gamma) / (4*Ci + 8*Gamma)  # Light-limited
- A = min(Wc, Wj) - Rd  # Net photosynthesis

Output:
{
  "netPhotosynthesis": float,
  "grossPhotosynthesis": float,
  "respiration": float,
  "limitingFactor": "rubisco" | "light" | "tpu",
  "factors": { "light": 0-1, "co2": 0-1, "temperature": 0-1, "water": 0-1 },
  "internalCO2": float
}

4. Add /health endpoint
5. Run with: uvicorn main:app --port 5001 --reload
```

---

### Prompt V7: Photosynthesis API Route

```
Create the Express.js API endpoint that connects to the Python Farquhar calculator.

File: src/routes/calculate.ts

1. POST /api/v1/calculate/photosynthesis

Request validation (Zod):
{
  light: z.number().min(0).max(2000),
  co2: z.number().min(0).max(2000),
  temperature: z.number().min(-10).max(60),
  water: z.number().min(0).max(100).optional().default(100),
  nutrients: z.object({
    nitrogen: z.number(),
    phosphorus: z.number(),
    potassium: z.number()
  }).optional()
}

2. Controller (src/controllers/calculateController.ts):
- Validate input
- Check Redis cache first (key: `calc:${hash(input)}`)
- If cache miss, call Python service at http://localhost:5001/calculate
- Cache result for 60 seconds
- Return response

3. Error handling:
- Validation errors: 400 Bad Request
- Python service unavailable: 503 Service Unavailable
- Internal errors: 500 with generic message

4. Response format:
{
  "success": true,
  "data": { ...python response... },
  "cached": boolean,
  "calculationTime": number (ms)
}

5. Add request logging middleware for analytics
```

---

### Prompt V8: AI Chat API

```
Create the backend AI chat endpoint using OpenRouter.

File: src/routes/ai.ts

1. POST /api/v1/ai/chat

Request schema:
{
  message: string (max 500 chars),
  simulationContext: {
    light: number,
    co2: number,
    temperature: number,
    water?: number,
    currentRate: number,
    limitingFactor: string
  },
  conversationHistory: Array<{ role: 'user' | 'assistant', content: string }>,
  userLevel: 'middle' | 'high' | 'advanced'
}

2. Service (src/services/aiService.ts):

buildSystemPrompt(context, level):
- Include simulation state
- Adjust language complexity based on level
- Include available commands: [SET_LIGHT:value], [SET_CO2:value], [SET_TEMP:value]
- Instruct to suggest experiments

callOpenRouter(systemPrompt, messages):
- POST to https://openrouter.ai/api/v1/chat/completions
- Model: 'anthropic/claude-3-haiku' (balanced cost/quality)
- Max tokens: 300
- Temperature: 0.7

parseResponse(aiResponse):
- Extract any commands (regex: /\[(\w+):(\d+)\]/g)
- Return { response, suggestions: [{action, value}], commands }

3. Rate limiting:
- Max 20 requests per minute per IP
- Use express-rate-limit

4. Response:
{
  "response": string,
  "suggestions": [{ action: string, value: number, reason: string }],
  "relatedConcepts": string[]
}
```

---

### Prompt V9: Quiz Generation API

```
Create the AI-powered quiz generation endpoint.

File: src/routes/quiz.ts

1. POST /api/v1/ai/quiz/generate

Request:
{
  difficulty: 'middle' | 'high' | 'advanced',
  topics: string[],  // ['limiting_factors', 'temperature', 'light_reactions']
  numQuestions: number (3-10),
  experimentHistory?: Array<{ settings, results }>
}

2. Quiz generation prompt template:

"Generate a {difficulty}-level biology quiz about photosynthesis.
Focus topics: {topics}

The student has been experimenting with these conditions:
{experimentHistory summary}

Generate exactly {numQuestions} questions in this JSON format:
{
  "questions": [
    {
      "id": 1,
      "type": "multiple_choice" | "prediction" | "true_false" | "numeric",
      "question": "string",
      "options": ["A", "B", "C", "D"],  // for multiple_choice
      "correctAnswer": 0 | 1 | 2 | 3 | true/false | number,
      "explanation": "string",
      "concept": "string",
      "difficulty": 1-3
    }
  ]
}

For middle school: Use simple language, focus on basic concepts
For high school: Include some calculations, deeper understanding
For advanced: Include equations, research-level concepts"

3. POST /api/v1/ai/quiz/check

Request:
{
  quizId: string,
  answers: Array<{ questionId: number, answer: any }>
}

Response:
{
  score: number,
  maxScore: number,
  results: Array<{
    questionId: number,
    correct: boolean,
    correctAnswer: any,
    explanation: string
  }>
}

4. Store quiz results in database for analytics
```

---

### Prompt V10: Analytics Service

```
Create an anonymous analytics tracking system.

File: src/routes/analytics.ts

1. POST /api/v1/analytics/event

Request:
{
  sessionId: string (UUID, generated client-side),
  event: string,
  properties?: object,
  timestamp?: number
}

Event types to support:
- page_view
- simulation_start
- simulation_pause
- simulation_reset
- slider_change: { slider: string, oldValue, newValue }
- preset_load: { presetName: string }
- ai_chat_sent
- quiz_started
- quiz_completed: { score, maxScore }
- experiment_saved
- experiment_loaded

2. Controller:
- Validate event type against allowlist
- Sanitize properties (remove any potential PII)
- Store in AnalyticsEvent table
- Return 202 Accepted (fire-and-forget)

3. GET /api/v1/analytics/summary (internal use)
- Aggregate metrics for last 24h, 7d, 30d
- Total sessions, events by type, avg session duration
- Most used presets, most common limiting factors

4. Privacy considerations:
- No IP logging
- Session IDs are random UUIDs (not persistent)
- No cookies required
- Properties sanitized
```

---

### Prompt V11: Redis Caching

```
Set up Redis caching for the backend.

File: src/config/redis.ts

1. Setup:
   npm install ioredis

2. Configuration:
   - Connect to REDIS_URL from environment
   - Fallback to localhost:6379 for development
   - Handle connection errors gracefully
   - Implement reconnection strategy

3. Cache utilities (src/utils/cache.ts):

async function getFromCache<T>(key: string): Promise<T | null>
async function setInCache(key: string, value: any, ttlSeconds: number): Promise<void>
async function deleteFromCache(key: string): Promise<void>
async function getCacheOrCompute<T>(key: string, compute: () => Promise<T>, ttl: number): Promise<T>

4. Hash function for cache keys:
function hashInput(input: object): string
- Use crypto.createHash('md5')
- Return first 16 chars of hex digest

5. Cache TTLs:
- Photosynthesis calculations: 60 seconds
- Rate limit counters: 60 seconds
- AI responses: Do not cache (context-dependent)

6. Fallback behavior:
- If Redis unavailable, log warning and skip caching
- Application should still function without Redis
```

---

### Prompt V12: API Documentation

```
Create OpenAPI/Swagger documentation for all API endpoints.

1. Install:
   npm install swagger-jsdoc swagger-ui-express @types/swagger-jsdoc @types/swagger-ui-express

2. Create src/config/swagger.ts:

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Photosynthesis Simulation API',
      version: '1.0.0',
      description: 'Backend API for The Architects photosynthesis simulation',
    },
    servers: [
      { url: 'http://localhost:5000', description: 'Development' },
      { url: 'https://api.photosynthesis-sim.com', description: 'Production' }
    ],
  },
  apis: ['./src/routes/*.ts'],
};

3. Add JSDoc annotations to each route:

/**
 * @swagger
 * /api/v1/calculate/photosynthesis:
 *   post:
 *     summary: Calculate photosynthesis rate
 *     tags: [Calculate]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               light:
 *                 type: number
 *               co2:
 *                 type: number
 *               temperature:
 *                 type: number
 *     responses:
 *       200:
 *         description: Calculation result
 */

4. Serve at GET /api/docs

5. Include example requests and responses for each endpoint
```

---

### Prompt V13: Testing Suite

```
Create a comprehensive test suite for the backend.

1. Setup:
   npm install -D jest @types/jest ts-jest supertest @types/supertest

2. Configure jest.config.js for TypeScript

3. Unit tests (src/__tests__/unit/):

calculator.test.ts:
- Test temperature correction formula
- Test electron transport calculation
- Test edge cases (0 light, extreme temps)
- Validate against published data points

cache.test.ts:
- Test cache hit/miss
- Test TTL expiration
- Test fallback when Redis unavailable

4. Integration tests (src/__tests__/integration/):

calculate.test.ts:
- POST /api/v1/calculate/photosynthesis with valid input
- Test validation errors
- Test caching behavior

ai.test.ts:
- POST /api/v1/ai/chat (mock OpenRouter)
- Test rate limiting
- Test context injection

5. Test utilities:
- Mock Redis client
- Mock fetch for external APIs
- Test database with in-memory SQLite

6. Coverage requirements:
- Minimum 80% line coverage
- 100% coverage for physics calculations

7. npm scripts:
   "test": "jest",
   "test:watch": "jest --watch",
   "test:coverage": "jest --coverage"
```

---

### Prompt V14: Deployment Configuration

```
Set up production deployment for the backend.

1. Dockerfile:
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./
EXPOSE 5000
CMD ["npm", "start"]
```

2. docker-compose.yml (for local development):
   - api service (Node.js app)
   - calculator service (Python app)
   - mongodb service
   - redis service

3. GitHub Actions (.github/workflows/deploy.yml):
   - On push to main branch
   - Run tests
   - Build Docker image
   - Deploy to Railway

4. Railway configuration (railway.toml):
   - Build command
   - Start command
   - Health check path

5. Environment variables for production:
   - NODE_ENV=production
   - DATABASE_URL (from Railway MongoDB)
   - REDIS_URL (from Railway Redis)
   - OPENROUTER_API_KEY
   - FRONTEND_URL

6. Production checklist:
   - [ ] HTTPS enforced
   - [ ] Rate limiting enabled
   - [ ] Error messages sanitized
   - [ ] Logging configured (no sensitive data)
   - [ ] Database migrations run
   - [ ] Health check passing
```

---

## Usage Notes

1. **Execute prompts in order** - MVP tasks first, then Advanced
2. **Test after each task** - Verify functionality before moving on
3. **Sync with Rani** - Especially for V1 (AI) and V2 (Physics) which frontend needs
4. **Environment setup** - Create `.env` files early with all required keys
