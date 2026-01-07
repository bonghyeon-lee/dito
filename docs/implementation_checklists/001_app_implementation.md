# App Implementation Checklist

Based on `docs/002_product_requirements.md`.

## Phase 0: Project Setup & Architecture
- [ ] **Initialize Project**
    - [x] Setup Next.js 14+ (App Router) with TypeScript.
    - [x] Configure Tailwind CSS.
    - [x] Setup Zustand for state management.
    - [x] Setup Docker & PostgreSQL.
    - [x] Configure Drizzle ORM (Schema, Migration).
    - [x] Setup Better-Auth (Client/Server).
- [ ] **Architecture Setup (FSD)**
    - [x] Create directory structure: `app`, `pages`, `widgets`, `features`, `entities`, `shared`.
    - [x] Configure strict import rules (eslint-plugin-boundaries or similar if needed).
- [ ] **CI/CD & Code Quality**
    - [x] Setup Linting (ESLint, Prettier).
    - [x] Configure Husky/Commitlint (Optional).

## Phase 1: Core Loop (Foundation)
### Authentication & User (FR-001, FR-002, FR-003)
- [x] Implement Better-Auth (Google Login).
- [x] Create Database Schema (Users, Sessions, etc.) via Drizzle ORM.
- [x] Implement Profile Settings Page (Nickname base).
- [ ] Implement Avatar Upload functionality.
- [x] Implement Onboarding Guard (Redirect if profile/persona incomplete).

### Onboarding: Persona Analysis (FR-004, FR-005, FR-006)
- [x] Design Data Model for UserPersona.
- [x] Implement Psychological Test UI (Objective questions).
- [x] Implement Chat UI for Interview (Shared component in `widgets`).
- [x] Implement Onboarding Result Page (Persona Card display).

### Goal Management (FR-007, FR-008, FR-010)
- [x] Design Data Model for Goals and Tasks.
- [x] Implement Goal Creation Wizard UI.
- [x] Implement Coach Selection UI.
- [x] Implement Roadmap View (Manual creation/editing initially).

### Execution Loop (FR-011, FR-012, FR-013)
- [x] Implement Dashboard (Today's Tasks).
- [x] Implement Task Completion Logic (Checkbox UI).
- [x] Implement Activity Log (Simple record).

## Phase 2: AI Brain (Intelligence)
### AI Integration
- [x] Setup AI Service Layer (Google Gemini 2.0 Flash).
- [ ] Implement Prompt Management System (Config/DB).

### Intelligent Features (FR-005, FR-009, FR-014)
- [x] **AI Interview**: Connect Chat UI to LLM with streaming response.
- [x] **Deep Search (Roadmap Gen)**: Implement Agent to generate Milestone/Routine from Goal.
- [ ] **Daily Coach Feedback**: Implement daily summary generation based on activity logs.

## Phase 3: Polish & Expansion (Social/Gamification)
### Visualization & UX (FR-014, NFR-5.4)
- [x] Implement Goal Progress Visualization (Map View/Flag).
- [ ] Implement Routine Streak/Heatmap.
- [ ] Apply Skeleton UI for loading states.
- [ ] Optimize transitions and interactions (Framer Motion etc.).

### Social & Notifications (FR-015 + Phase 3)
- [ ] Implement basic Level/Badge system.
- [ ] Implement Push Notifications/In-app Alerts for encouragement/reminders.
- [ ] (Optional) Feed/Explore capability.
