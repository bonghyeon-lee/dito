# Database Schema Design

**Project**: Dito
**Target DB**: PostgreSQL (Docker Compose)
**Version**: 0.1

---

## 1. User Process Flow (Logic)
> *데이터가 언제, 어떻게 생성되는지 먼저 이해하기 위한 흐름도입니다.*

```mermaid
flowchart TD
    %% 1. Onboarding
    Start([Start]) --> IsNew{New User?}
    IsNew -- Yes --> SimpleTest[1. Simple Psych Test]
    SimpleTest --> AIInterview[2. AI Deep Interview Loop]
    AIInterview -->|Analyzed| CreatePersona[Create 'UserPersona']
    IsNew -- No --> MainDash[Main Dashboard]

    %% 2. Goal Creation
    CreatePersona --> GoalStart[Create New Goal]
    MainDash --> GoalStart
    GoalStart --> SelectCoach[Select 'CoachPreset']
    SelectCoach --> AIPlan[AI Generates Roadmap]
    AIPlan --> EditPlan[User Edit & Confirm]
    EditPlan --> SaveGoal[Save 'Goal' & 'Tasks']

    %% 3. Execution
    SaveGoal --> DailyCheck[Daily Task Check]
    DailyCheck -->|Complete| Log[Create 'ActivityLog']
    Log --> AICoach[AI Feedback Trigger]
    AICoach --> Social["Share to Feed (Optional)"]
```

## 2. ER Diagram


```mermaid
erDiagram
    users ||--o{ user_personas : "has"
    users ||--o{ goals : "creates"
    users ||--o{ activity_logs : "records"
    users ||--o{ chat_sessions : "participates"
    
    users ||--o{ task_history : "completes"
    
    coach_presets ||--o{ goals : "guides"
    user_personas ||--o{ goals : "applies_to"
    
    goals ||--o{ tasks : "contains"
    goals ||--o{ activity_logs : "tracks"
    
    tasks ||--o{ task_history : "has_history"
    tasks ||--o{ activity_logs : "referenced_in"

    %% DETAILS
    users {
        uuid id PK "Supabase Auth ID"
        string email
        string nickname
        string avatar_url
        timestamp created_at
        timestamp last_onboarded_at
    }

    user_personas {
        bigint id PK
        uuid user_id FK
        jsonb traits "MBTI, Keywords, etc."
        text summary "AI generated summary"
        boolean is_active
        timestamp created_at
    }

    coach_presets {
        string id PK "e.g., 'SPARTA', 'MATE'"
        string name
        string description
        string tone_prompt "System prompt for AI"
        string avatar_image_url
    }

    goals {
        bigint id PK
        uuid user_id FK
        bigint user_persona_id FK "Persona used for this goal"
        string coach_preset_id FK
        string title
        text description
        timestamp start_date
        timestamp end_date
        string status "ACTIVE, COMPLETED, DROPPED"
        timestamp created_at
    }

    tasks {
        bigint id PK
        bigint goal_id FK
        string title
        string type "MILESTONE, ROUTINE"
        date due_date "For Milestone"
        jsonb frequency "For Routine"
        int order_index
    }

    task_history {
        bigint id PK
        bigint task_id FK
        uuid user_id FK
        date completion_date
        boolean is_completed
        timestamp created_at
    }

    activity_logs {
        bigint id PK
        uuid user_id FK
        bigint goal_id FK
        bigint task_id FK "Nullable (can be general log)"
        text content
        string image_url
        string sentiment "AI analyzed sentiment"
        timestamp created_at
    }
    
    chat_sessions {
        bigint id PK
        uuid user_id FK
        string type "ONBOARDING, COACHING"
        bigint goal_id FK "Nullable"
        jsonb messages "Array of chat history"
        timestamp created_at
        timestamp updated_at
    }
```

---

## 2. Table Schemas

### 2.1 Users (`public.users`)
> Supabase `auth.users`와 연동되는 공개 프로필 테이블.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `UUID` | No | - | FK to `auth.users.id` |
| `email` | `text` | No | - | |
| `nickname` | `text` | Yes | - | |
| `avatar_url` | `text` | Yes | - | |
| `created_at` | `timestamptz` | No | `now()` | |
| `last_onboarded_at` | `timestamptz` | Yes | - | 마지막 온보딩 완료 시점 |

### 2.2 User Personas (`public.user_personas`)
> 사용자의 성향 분석 결과. 시간이 지남에 따라 변할 수 있으므로 히스토리로 관리.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | No | `Identity` | |
| `user_id` | `UUID` | No | - | FK to `users.id` |
| `traits` | `jsonb` | No | `{}` | 상세 성향 데이터 (예: `{"mbti": "ENTJ", "risk_tolerance": "high"}`) |
| `summary` | `text` | Yes | - | AI가 요약한 페르소나 설명 ("당신은 열정적인 불도저") |
| `is_active` | `boolean` | No | `true` | 현재 적용 중인 페르소나 여부 |
| `created_at` | `timestamptz` | No | `now()` | |

### 2.3 Coach Presets (`public.coach_presets`)
> 시스템이 제공하는 코치 페르소나 목록. (System Meta Data)

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `text` | No | - | PK (e.g., 'SPARTA', 'FRIENDLY') |
| `name` | `text` | No | - | 표시 이름 |
| `description` | `text` | Yes | - | 코치 설명 |
| `tone_prompt` | `text` | No | - | **중요**: LLM에게 주입할 System Prompt (말투, 태도 정의) |
| `avatar_image_url` | `text` | Yes | - | |

### 2.4 Goals (`public.goals`)
> 사용자가 설정한 장기/단기 목표.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | No | `Identity` | |
| `user_id` | `UUID` | No | - | FK to `users.id` |
| `user_persona_id` | `bigint` | No | - | FK to `user_personas.id` (이 목표 수행 시 적용할 페르소나) |
| `coach_preset_id` | `text` | No | - | FK to `coach_presets.id` (이 목표를 담당할 코치) |
| `title` | `text` | No | - | 목표 제목 |
| `description` | `text` | Yes | - | 상세 설명 |
| `status` | `text` | No | `'ACTIVE'` | `ACTIVE`, `COMPLETED`, `ARCHIVED` |
| `start_date` | `date` | No | `today` | |
| `end_date` | `date` | Yes | - | |
| `created_at` | `timestamptz` | No | `now()` | |

### 2.5 Tasks (`public.tasks`)
> 목표 달성을 위한 세부 할 일. (Milestone & Routine 통합 관리)

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | No | `Identity` | |
| `goal_id` | `bigint` | No | - | FK to `goals.id` |
| `title` | `text` | No | - | |
| `type` | `text` | No | `'MILESTONE'` | `'MILESTONE'` (달성형) 또는 `'ROUTINE'` (반복형) |
| `due_date` | `date` | Yes | - | Milestone용 마감일 |
| `frequency` | `jsonb` | Yes | `null` | Routine용 반복 설정 (예: `{"days": [1, 3, 5]}`) |
| `order_index` | `int` | No | `0` | 정렬 순서 |

### 2.6 Task History (`public.task_history`)
> Task의 일자별 완료 여부를 기록. (Routine의 경우 매일 생성, Milestone은 한 번 생성)

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | No | `Identity` | |
| `task_id` | `bigint` | No | - | FK to `tasks.id` |
| `user_id` | `UUID` | No | - | FK for efficient querying |
| `completion_date` | `date` | No | `today` | 완료한 날짜 |
| `is_completed` | `boolean` | No | `true` | 완료 여부 |
| `created_at` | `timestamptz` | No | `now()` | |

### 2.7 Activity Logs (`public.activity_logs`)
> 사용자의 수행 기록. 피드백의 기초 데이터.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | No | `Identity` | |
| `user_id` | `UUID` | No | - | FK |
| `goal_id` | `bigint` | No | - | FK |
| `task_id` | `bigint` | Yes | - | 특정 Task 수행 로그일 경우 FK |
| `content` | `text` | Yes | - | 텍스트 기록 (소감 등) |
| `image_url` | `text` | Yes | - | 인증샷 URL |
| `created_at` | `timestamptz` | No | `now()` | 수행 시점 |

### 2.8 Chat Sessions (`public.chat_sessions`)
> 온보딩 인터뷰, 혹은 목표 관련 코칭 대화 내역.

| Column | Type | Nullable | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | No | `Identity` | |
| `user_id` | `UUID` | No | - | FK |
| `goal_id` | `bigint` | Yes | - | 특정 목표 맥락의 대화일 경우 FK |
| `type` | `text` | No | `'COACHING'` | `'ONBOARDING'`, `'COACHING'` |
| `messages` | `jsonb` | No | `[]` | `{role: 'user'\|'assistant', content: string}` 배열 |
| `created_at` | `timestamptz` | No | `now()` | |
| `updated_at` | `timestamptz` | No | `now()` | |

---

## 3. Row Level Security (RLS) Policies
*   **Users**: 자신(`auth.uid()`)의 데이터만 `SELECT/UPDATE`. `INSERT`는 트리거 혹은 회원가입 시 처리.
*   **Coach Presets**: 모든 인증된 유저 `SELECT` 가능. (수정 불가)
*   **Goals/Tasks/Logs/Personas**: `user_id == auth.uid()`인 로우만 모든 작업 허용.

## 4. Indexes
*   `access_logs(user_id, created_at)`: 피드/대시보드 조회 최적화.
*   `tasks(goal_id, order_index)`: 목표 상세 조회 시 정렬 성능.
