# Product Requirements Document (PRD)

**Project Name**: Dito (가제)
**Version**: 0.1
**Status**: Draft

---

## 1. 개요 (Overview)

### 1.1 배경 및 목적
사용자의 성향(Persona)을 심층적으로 분석하여, 단순한 할 일 관리가 아닌 "나에게 최적화된 방법"으로 목표를 달성하도록 돕는 AI 서비스입니다. 획일적인 계획이 아닌, 사용자의 맥락(Context)과 성향에 맞춘 코칭과 로드맵을 제공합니다.

### 1.2 타겟 유저
- 계획은 세우지만 실행이 어려운 "작심삼일" 유저.
- 내 성향에 맞춰 누가 멱살 잡고 끌어주거나, 부드럽게 타일러주길 원하는 유저.
- MBTI, 심리테스트 등 자아 탐구에 관심이 많은 MZ세대.

---

## 2. 핵심 기능 요구사항 (Functional Requirements)

### 2.1 회원가입 및 프로필 (User & Profile)
| ID | 기능명 | 상세 요구사항 | 우선순위 |
| :--- | :--- | :--- | :--- |
| **FR-001** | 소셜 로그인 | 구글/카카오 등 소셜 로그인 지원. (MVP는 구글 우선) | P0 |
| **FR-002** | 기본 프로필 설정 | 닉네임, 프로필 이미지 설정. | P1 |
| **FR-003** | 온보딩 진입 체크 | 최초 가입 시 온보딩(성향 분석)이 완료되지 않았다면 강제 리다이렉트. | P0 |
| **FR-017** | 페르소나 프리셋 관리 | 프로필 페이지에서 여러 개의 페르소나(예: '일할 때', '운동할 때')를 생성/관리하고, 현재 활성화된 페르소나를 변경할 수 있음. | P1 |

### 2.2 온보딩: 페르소나 분석 (Onboarding)
| ID | 기능명 | 상세 요구사항 | 우선순위 |
| :--- | :--- | :--- | :--- |
| **FR-004** | 1차 심리 테스트 | 5~10문항의 객관식 선택지. (예: MBTI 간소화) 선택에 따라 1차 성향 태그 도출. | P0 |
| **FR-005** | AI 심층 인터뷰 | 1차 테스트 결과를 바탕으로 AI Agent가 3~5개의 꼬리물기 질문 수행. (채팅 UI) | P0 |
| **FR-006** | 페르소나 확정 및 카드 발급 | 분석 결과를 요약하여 '나만의 페르소나 카드' 생성. (이미지/텍스트 포함) | P1 |

### 2.3 목표 생성 및 관리 (Goal Management)
| ID | 기능명 | 상세 요구사항 | 우선순위 |
| :--- | :--- | :--- | :--- |
| **FR-007** | 목표 생성 위저드 | 목표 입력 -> **페르소나 선택 (기존/신규)** -> 전담 코치 선택 -> 기간 설정 단계로 진행. | P0 |
| **FR-008** | AI 코치 선택 | 시스템에 사전 정의된 코치 페르소나(스파르타, 다정함 등) 중 하나를 선택. | P0 |
| **FR-009** | AI 로드맵 생성 (Deep Search) | 목표와 사용자 페르소나를 기반으로 AI가 실행 계획(Milestone + Routine) 초안 생성. | P0 |
| **FR-010** | 로드맵 커스터마이징 | 생성된 계획을 사용자가 수정(삭제, 순서 변경, 텍스트 수정) 가능해야 함. | P1 |

### 2.4 실행 및 기록 (Task & execution)
| ID | 기능명 | 상세 요구사항 | 우선순위 |
| :--- | :--- | :--- | :--- |
| **FR-011** | 투두 대시보드 | 오늘 해야 할 Task를 **'1회성 목표(Milestone)'와 '반복 루틴(Routine)'으로 명확히 구분**하여 표시. | P0 |
| **FR-012** | 태스크 완료 처리 | 체크박스 클릭 등 간단한 인터랙션으로 완료 처리. | P0 |
| **FR-013** | 활동 로그 작성 | 완료 후 간단한 인증샷 업로드 혹은 한 줄 소감 작성 모달/기능. | P1 |
| **FR-014** | **성취 시각화 (Visualization)** | **Task 유형별 차별화된 시각적 피드백 제공:**<br>- **Milestone**: 로드맵 상에서 내 위치 이동, 정복 깃발 꽂기 등 '도달'의 느낌 강조 (Map View).<br>- **Routine**: 연속 달성일(Streak) 표시, 습관 잔디(Heatmap) 심기 등 '지속'의 가치 강조. | P1 |

### 2.5 AI 코칭 및 피드백 (Feedback)
| ID | 기능명 | 상세 요구사항 | 우선순위 |
| :--- | :--- | :--- | :--- |
| **FR-015** | 일일 회고 피드백 | 하루 마감 시(혹은 유저 요청 시), 오늘 활동에 대해 전담 코치가 멘트 제공. | P1 |
| **FR-016** | 응원/채찍질 알림 | 미달성 지속 시 코치 성향에 따른 푸시 알림(혹은 앱 내 배너). | P2 |

---

## 3. 정보 구조 (Information Architecture)

### 3.1 Sitemap Structure (App Router)
*   `/` (Landing): 서비스 소개 및 로그인 버튼.
*   `/auth`
    *   `/login`: 로그인 페이지.
*   `/onboarding`
    *   `/test`: 객관식 심리 테스트.
    *   `/interview`: AI 채팅 인터뷰.
    *   `/result`: 페르소나 결과 확인.
*   `/home` (Main Dashboard): 현재 진행 중인 목표 요약, 오늘의 할 일.
*   `/goals`
    *   `/new`: 목표 생성 위저드.
    *   `/[id]`: 목표 상세 (로드맵 뷰).
    *   `/[id]/log`: 해당 목표의 기록 모아보기.
*   `/profile`: 내 정보, 내 페르소나 카드 확인, 설정.

---

## 4. 데이터 요구사항 (Data Requirements)
> *`docs/001_core_concept.md`의 스키마 내용을 구체화*

1.  **UserPersona**: 사용자의 성향 분석 결과 저장 (JSON 형태의 상세 Traits 포함).
2.  **Goal**: `coach_style` 필드 필수 (어떤 코치가 배정되었는지).
3.  **Task**: `type` 구분 필드 (`MILESTONE` vs `ROUTINE`) 필수.
4.  **CoachPreset**: 시스템이 제공하는 코치들의 프롬프트 템플릿 데이터.

---

## 5. 비기능 요구사항 (Non-Functional Requirements)

### 5.1 Technology & Architecture
1.  **Tech Stack**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Zustand, Docker (PostgreSQL), Better-Auth, Drizzle ORM.
2.  **Architecture**: **FSD (Feature-Sliced Design)** 원칙 준수. (`app`, `pages`, `widgets`, `features`, `entities`, `shared` 계층 구조 엄수)

### 5.2 AI Reliability & UX (중요)
1.  **Streaming Response**: 긴 텍스트 생성 시(인터뷰, 로드맵) 반드시 스트리밍 UI를 적용하여 체감 대기 시간 단축.
2.  **Optimistic UI**: AI 응답 대기 중에도 가능한 상호작용(예: 메시지 전송 즉시 표시)은 선반영하여 쾌적함 유지.
3.  **Fallback Strategy**: AI API 호출 실패 시, '재시도' 버튼 노출 혹은 수동 입력 모드로 자연스럽게 전환 (Blocking 방지).
4.  **Prompt Management**: 코치 페르소나별 프롬프트는 코드와 분리하여 관리(DB 혹은 별도 Config)하여 유지보수 용이성 확보.

### 5.3 Data Privacy & Security
1.  **Sensitive Data**: 사용자의 심층 인터뷰 내용, 성향 데이터는 암호화 저장 고려.
2.  **LLM Data Safety**: 외부 LLM으로 데이터 전송 시, 불필요한 PII(개인식별정보)는 필터링하여 전송.

### 5.4 Performance & Visualization
1.  **Lighthouse Score**: Performance, Accessibility, SEO 90점 이상 목표.
2.  **Zero Layout Shift**: 로드맵, 히트맵 등 복잡한 UI 렌더링 시 Skeleton UI 적용하여 CLS(Cumulative Layout Shift) 방지.
3.  **Interaction**: 드래그 앤 드롭(로드맵 수정), 인터랙티브 그래프(히트맵)는 끊김 없는(60fps) 경험 제공.

---

## 6. MVP 단계별 범위 (Milestones)

### Phase 1: Core Loop 완성 (기본기)
*   회원가입 -> 온보딩(심플 버전) -> 목표 생성(수동) -> 투두 체크 -> 완료.
*   *Note: AI 로직 최소화, 기본 CRUD 우선 구현.*

### Phase 2: AI Brain 장착
*   AI 인터뷰 기능 구현 (LLM 연동).
*   AI 로드맵 자동 생성 기능 구현.
*   코치 페르소나별 피드백 로직 적용.

### Phase 3: Social & Gamification
*   달성 뱃지, 레벨 시스템.
*   다른 유저의 목표 구경하기 (피드).
