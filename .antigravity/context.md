# Antigravity Project Context
> **Note**: This file serves as the "Source of Truth" for the AI agent working on Project Dito.

## 1. Project Identity
- **Name**: Dito
- **Core Value**: Persona-driven Goal Management & Coaching.
- **Key Feature**: Users set goals with a specific "Persona" and get coached by an AI with a specific "Coach Style".

## 2. Tech Stack & Architecture
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Shadcn UI
- **Architecture**: **FSD (Feature-Sliced Design)**
    - `src/app`: Routing only.
    - `src/pages`: Composition of widgets (optional in Next.js, use carefully).
    - `src/widgets`: Big UI blocks (Header, DashboardBoard).
    - `src/features`: Business logic (GoalCreateForm, TaskToggle).
    - `src/entities`: Domain models (UserCard, TaskRow).
    - `src/shared`: UI Kit, Libs, Types.
- **Database**: Supabase (PostgreSQL)
- **State**: Zustand (Global), React Query (Server state).

## 3. Database Schema (Summary)
> *Reference: `docs/003_database_schema.md`*
- **Auth**: `users` (Supabase Auth linked)
- **Core**: `goals` (linked to `user_personas` & `coach_presets`)
- **Action**: `tasks` (Definition) + `task_history` (Daily Execution Log) + `activity_logs` (Verifiable Log)
- **Context**: `user_personas` (AI Analyzed Traits), `chat_sessions` (History)

## 4. Design Guidelines
> *Reference: `docs/005_design_reference.md`*
- **Theme**: Premium Dark Mode (Zinc-950), Linear-like Aesthetics.
- **Visuals**:
    - **Milestone**: Map/Path visualization.
    - **Routine**: Heatmap/Streak visualization.
    - **Interaction**: Optimistic UI for task checks, Streaming UI for AI chat.
- **Colors**:
    - **Neutral**: Slate/Zinc.
    - **Accent**: Depends on Coach/Persona (Dynamic).

## 5. Development Rules
1.  **AI First**: 모든 기능은 'AI 코칭'이 개입할 여지를 남겨두고 설계한다.
2.  **Performance**: 무거운 AI 로직은 Background/Streaming 처리하여 UI Blocking을 방지한다.
3.  **Type Safety**: DB 타입은 Supabase Gen Types를 활용하여 `shared/api/supabase.ts` 등에서 관리한다.
