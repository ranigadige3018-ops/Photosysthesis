# Vinod Krishna - Backend Tasks
## The Architects: Photosynthesis Simulation

**Role**: Backend Developer & Team Lead  
**Scope**: Server-side logic, APIs, database, physics calculations, AI integration

---

## MVP Tasks (Day 1 - Hours 14-18)

### Task V1: OpenRouter AI Integration
**Priority**: High | **Estimated Time**: 2 hours

**Description**: Implement the AI tutor chat functionality using OpenRouter API. This involves creating a service function that sends user questions along with simulation context to the AI and returns educational responses.

**Acceptance Criteria**:
- [ ] Environment variable for API key configured
- [ ] Function accepts user message and simulation state
- [ ] System prompt includes current simulation values
- [ ] Response returns within 3 seconds
- [ ] Error handling for API failures with fallback message

**Technical Details**:
- Use `fetch` for API calls (no additional libraries needed for MVP)
- Model: `openai/gpt-3.5-turbo` (cost-effective)
- Max tokens: 250		
- Store API key in `.env` as `VITE_OPENROUTER_API_KEY`

---

### Task V2: Physics Simulation Engine (Simplified)
**Priority**: High | **Estimated Time**: 2 hours

**Description**: Create the core `PhotosynthesisSimulator` class that calculates growth rates based on environmental inputs. Uses simplified Liebig's Law (limiting factor) model.

**Acceptance Criteria**:
- [ ] Class with `update(light, co2, temp)` method
- [ ] Returns rate, limiting factor, and total growth
- [ ] Light response: linear up to 80%, then saturates
- [ ] CO₂ response: saturates at ~800 ppm
- [ ] Temperature response: Gaussian curve centered at 25°C
- [ ] `reset()` method clears accumulated growth

**Technical Details**:
- Pure JavaScript class, no external dependencies
- Export from `src/lib/simulator.js`
- Update frequency: every 500ms tick

---

### Task V3: Local Storage Service
**Priority**: Medium | **Estimated Time**: 1 hour

**Description**: Implement save/load functionality for experiment data using browser localStorage.

**Acceptance Criteria**:
- [ ] Save current simulation state with timestamp
- [ ] Load previously saved state
- [ ] Handle missing/corrupted data gracefully
- [ ] Export experiment as JSON file download

**Technical Details**:
- Single experiment slot for MVP
- Schema: `{ name, timestamp, settings, results }`

---

## Advanced Tasks (Weeks 2-6)

### Task V4: Backend Server Setup
**Priority**: High | **Estimated Time**: 4 hours

**Description**: Initialize Express.js backend with proper project structure, middleware, and development setup.

**Deliverables**:
- Express.js server on port 5000
- CORS configuration for frontend origin
- Helmet for security headers
- Morgan for request logging
- Health check endpoint `/api/health`
- Environment configuration

**File Structure**:
```
backend/
├── src/
│   ├── index.ts
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   └── utils/
├── package.json
├── tsconfig.json
└── .env
```

---

### Task V5: Database Schema & Setup
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Design and implement MongoDB database schema for experiment data and analytics using Mongoose ODM.

**Collections**:
1. `experiments` - Saved experiment configurations
2. `analyticsevents` - User interaction tracking
3. `quizresults` - Quiz attempt records

**Deliverables**:
- Mongoose schema files in `src/models/`
- Database connection configuration
- Index setup for query performance
- Seed data for testing

---

### Task V6: Farquhar Photosynthesis Model (Python)
**Priority**: High | **Estimated Time**: 6 hours

**Description**: Implement the scientifically-accurate Farquhar-von Caemmerer-Berry model for photosynthesis calculation.

**Components**:
- Temperature-dependent parameter correction (Arrhenius)
- Rubisco-limited rate (Wc) calculation
- Electron transport-limited rate (Wj) calculation
- TPU limitation (Wp)
- Net photosynthesis with respiration

**Deliverables**:
- Python FastAPI microservice
- NumPy/SciPy for calculations
- Validation against published data
- Unit tests for all functions

**API Endpoint**:
```
POST /calculate
Input: light, co2, temperature, water, nutrients
Output: rates, limiting factors, growth prediction
```

---

### Task V7: Photosynthesis API Route
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Create Express.js endpoint that proxies to Python calculator and handles caching.

**Endpoint**: `POST /api/v1/calculate/photosynthesis`

**Features**:
- Input validation with Zod
- Redis caching (1-minute TTL for identical inputs)
- Error handling with informative messages
- Response time tracking

---

### Task V8: AI Chat API
**Priority**: High | **Estimated Time**: 4 hours

**Description**: Backend endpoint for AI tutor with conversation management.

**Endpoint**: `POST /api/v1/ai/chat`

**Features**:
- OpenRouter API integration
- Context injection from simulation state
- Conversation history (in-memory for session)
- Command parsing (e.g., `[SET_LIGHT:80]`)
- Rate limiting per IP

---

### Task V9: Quiz Generation API
**Priority**: High | **Estimated Time**: 5 hours

**Description**: AI-powered quiz generation based on user's experiment history.

**Endpoint**: `POST /api/v1/ai/quiz`

**Features**:
- Difficulty levels (middle, high, advanced)
- Topic-specific questions
- Multiple question types (MCQ, prediction, numeric)
- Answer validation endpoint
- Score tracking

---

### Task V10: Analytics & Logging
**Priority**: Medium | **Estimated Time**: 3 hours

**Description**: Implement anonymous analytics tracking for usage insights.

**Endpoint**: `POST /api/v1/analytics/event`

**Events to Track**:
- Page views
- Experiment starts/completions
- Slider interactions
- AI chat usage
- Quiz attempts and scores

**Implementation**:
- MongoDB storage
- Aggregation queries for dashboard (future)
- Zero PII collection

---

### Task V11: Redis Caching Layer
**Priority**: Medium | **Estimated Time**: 2 hours

**Description**: Set up Redis for caching expensive calculations.

**Use Cases**:
- Farquhar model calculations (same inputs = cached result)
- Rate limiting counters
- Session data (optional)

**Configuration**:
- Local Redis for development
- Railway Redis for production

---

### Task V12: API Documentation
**Priority**: Medium | **Estimated Time**: 2 hours

**Description**: Create comprehensive API documentation using OpenAPI/Swagger.

**Deliverables**:
- OpenAPI 3.0 specification
- Swagger UI at `/api/docs`
- Example requests/responses
- Error code reference

---

### Task V13: Testing & Validation
**Priority**: High | **Estimated Time**: 4 hours

**Description**: Write tests for backend services.

**Coverage**:
- Unit tests for physics calculations
- Integration tests for API endpoints
- Validation against scientific data
- Load testing (100 concurrent users)

**Tools**:
- Jest for Node.js tests
- pytest for Python tests
- k6 for load testing

---

### Task V14: Deployment & DevOps
**Priority**: High | **Estimated Time**: 3 hours

**Description**: Set up production deployment pipeline.

**Deliverables**:
- Railway deployment for Express API
- Separate service for Python calculator
- MongoDB and Redis provisioning
- Environment variable management
- CI/CD with GitHub Actions

---

## Task Dependencies

```
V1 (AI Integration) → Independent (MVP)
V2 (Physics Engine) → Independent (MVP)
V3 (Local Storage) → Independent (MVP)

V4 (Server Setup) → V5, V7, V8, V9, V10
V5 (Database) → V10
V6 (Farquhar Model) → V7
V7 (Calculate API) → V11
V8 (Chat API) → V9
V11 (Redis) → V7

V13 (Testing) → After V6, V7, V8, V9
V14 (Deployment) → After V13
V12 (Docs) → Parallel with development
```

---

## Daily Standup Sync Points with Rani

| Day | Backend Deliverable | Frontend Needs |
|-----|---------------------|----------------|
| Day 1 | AI integration function, Physics simulator | Hook into controls |
| Week 2 | API endpoints ready | API integration |
| Week 3 | Quiz generation | Quiz UI |
| Week 4 | Performance tuning | Mobile testing |
