# Implementation Checklist: Recording & Feedback

이 체크리스트는 `docs/004_recording_and_feedback.md` 에 정의된 기능을 실제 코드로 구현하기 위한 단계별 작업 목록입니다.

## Phase 1: Database & API Foundation (Entity Layer)

### 1.1 Database Schema Update
- [ ] `activityLogs` 테이블 상세 필드 검정 (shared/api/db/schema.ts)
    - `sentiment`: AI 피드백 생성 시 참고할 기분 값 (1-5 또는 Emoji)
    - `durationMinutes`: Milestone Task의 경우 소요 시간 저장
- [ ] `aiFeedback` 테이블 생성 (필요 시 activityLogs와 통합 혹은 분리)
    - ID, LogID, GoalID, CoachID, Content, CreatedAt
- [ ] Drizzle Migrations 실행 및 적용

### 1.2 Base API Handlers
- [ ] 활동 로그 생성 API (`POST /api/goals/[id]/logs`)
- [ ] 활동 로그 조회 API (`GET /api/goals/[id]/logs`)
- [ ] 특정 Task에 대한 로그 연결 및 완료 처리 로직 통합

---

## Phase 2: Recording UI & UX (Feature Layer)

### 2.1 Milestone Recording
- [ ] Task 완료 체크 시 연출 (Confetti 등)
- [ ] 기록 작성 모달 구현
    - [ ] 텍스트 입력창
    - [ ] 이미지 업로드 (Cloudinary/S3 등 연동 필요 시)
    - [ ] 소요 시간 선택 UI

### 2.2 Routine Recording
- [ ] 메인 대시보드 내 루틴 전용 기록 버튼/입력창
- [ ] 간단 기분 선택 (Emoji Picker)

---

## Phase 3: AI Coaching Engine (Feature/Widget Layer)

### 3.1 Feedback Generation Logic
- [ ] 코치 페르소나 프롬프트 템플릿 작성
- [ ] 서버 레이어에서 기록 저장 후 즉시 AI 피드백 요청 로직 (Vercel AI SDK)
- [ ] 스트리밍 대응 UI (로딩 상태)

### 3.2 Daily Briefing Integration
- [ ] 어제의 활동 로그를 바탕으로 한 일일 브리핑 생성 로직 강화

---

## Phase 4: Visualization & Gamification (Widget Layer)

### 4.1 Milestone Map View
- [ ] SVG 혹은 Canvas 기반의 노드-패스 맵 UI 구현
- [ ] 현재 위치(페르소나 아이콘) 애니메이션 연출

### 4.2 Routine Heatmap
- [ ] 달성 빈도 시각화 위젯 구현 (GitHub contribution style)
- [ ] 스트릭(Streak) 카운터 UI

### 4.3 XP & Level System
- [ ] 로그 작성 시 XP 지급 로직 구현 (shared/api/user/updateXp.ts)
- [ ] 레벨 업 시각적 피드백 제공
