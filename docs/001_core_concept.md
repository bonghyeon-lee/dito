# AI 기반 페르소나 맞춤형 목표 관리 서비스: Dito (가제)

## 프로젝트 개요

비전: 사용자의 성향(Persona)에 맞춘 최적화된 목표 로드맵을 제공하고, 실행 과정을 기록하여 지속 가능한 성장을 돕는다.

핵심 가치: 
- Contextual Planning: '누가' 하느냐에 따라 달라지는 계획.
- AI Decomposition: 막연한 목표를 바로 실행 가능한 Task로 쪼개기.
- Growth Sharing: 과정 중심의 기록과 소셜 피드백.

## 핵심 사용자 프로세스 (User Flow)

- Step 1: 온보딩 및 기본 페르소나 설정 (Hybrid Approach)
    - **1단계: 심리 테스트 (Psychological Test)**
        - 가벼운 객관식 질문(MBTI 간소화 버전 등)을 통해 사용자의 기본 성향을 빠르게 파악.
        - 결과로 1차 기본 페르소나 추천 (예: "당신은 '열정적인 불도저' 유형이시네요!").
    - **2단계: AI 인터뷰 (Deep Dive)**
        - 추천된 페르소나를 바탕으로 AI가 구체적인 질문을 던져 정교화.
        - 예: "아침형 인간이신가요?", "칭찬을 들으면 더 열심히 하시나요, 아니면 냉철한 피드백을 선호하시나요?"
        - 최종적으로 사용자만의 '맞춤형 페르소나' 완성.
- Step 2: 목표 설정 및 특수 페르소나/코치 매칭
    - 목표 입력: 달성하고자 하는 결과 입력.
    - 페르소나 설정: 해당 목표를 수행할 때의 '나'를 설정. (기본 페르소나 사용 혹은 목표용 신규 페르소나 생성/선택)
    - **코치 페르소나 설정**: 나를 이끌어줄 AI 코치의 성향을 선택.
        - 예: '스파르타 조교', '다정한 선생님', '논리적인 컨설턴트' 등.
    - 예: 평소엔 '느긋한 예술가'지만, '자격증 취득' 목표에서는 '철저한 전략가' 페르소나 사용 + '스파르타 조교' 코치 선택.
- Step 3: 계획 구체화 (Task 유형 분리)
    - AI 로드맵 생성: 목표 달성을 위한 할 일을 두 가지 유형으로 구분하여 제안.
        1. **Milestone Task (달성형 과제)**: 특정 결과물을 내면 종료되는 과제 (예: 책 구매하기, 인강 3강 듣기, 보고서 제출).
        2. **Routine/Habit (반복형 과제)**: 목표 달성 시까지 지속적으로 반복해야 하는 루틴 (예: 매일 아침 30분 독서, 매주 금요일 회고 작성).
    - 검토 및 수정: 사용자가 AI가 제안한 Task의 난이도, 순서, 기간을 직접 조정.
- Step 4: 기록 및 피드백
    - 진척 기록: 시간 흐름에 따른 수행 내용 기록 (텍스트, 사진, 소요 시간 등).
    - AI 피드백: 기록된 내용을 바탕으로 **설정된 코치 페르소나**의 말투에 맞춰 응원이나 따끔한 조언 제공.
    - 공유: 달성 현황 및 기록을 소셜 피드에 발행.

## UX/UI 최적화 전략

- 핵심 전략
    - 상세 내용
    - 기대 효과
    - AI 인터뷰 방식
        - 딱딱한 폼 입력 대신, AI 코치와 대화하며 페르소나와 목표를 설정.
        - 초기 이탈 방지 및 입력 허들 감소
    - 점진적 노출 (Progressive Disclosure)
        - **Phase-dependent View (단계별 뷰 분리)**:
            - **계획(Planning) 모드**: 전체 로드맵의 구조와 흐름을 한눈에 파악하여 맥락 이해.
            - **수행(Execution) 모드**: 현재 수행해야 할 'Next Task'에만 집중하도록 나머지 정보는 최소화(Dimmed/Collapsed).
        - 정보 과부하 방지 및 현재 과업에 대한 몰입도 향상
    - 온보딩 게이미피케이션
        - 심리테스트 결과를 타로카드나 캐릭터 카드처럼 시각화하여 공유 욕구 자극.
    - 기록의 간소화
        - '한 줄 평'과 '이모지'만으로도 기록이 가능하도록 설계.
    - 기록의 지속성 유지
        - 비주얼 프로그레스
        - 페르소나 캐릭터의 성장이나 게이지를 시각적으로 화려하게 연출.
        - 게임화 요소를 통한 동기부여

## 데이터 구조 설계 (초안)
- Users (사용자)
    - user_id, email, nickname, profile_img
- Personas (페르소나)
    - persona_id, user_id, name, traits(성향), tone(말투), availability(가용시간), is_default
- Coach_Personas (코치 페르소나 - System Defined)
    - coach_id, name, description, tone_prompt(프롬프트용 말투 지침), image_url
- Goals (목표)
    - goal_id, user_id, persona_id, coach_id, title, description, start_date, end_date, status
- Tasks (세부 과제)
    - task_id, goal_id, title, description, type('ONE_TIME', 'RECURRING'), is_completed, due_date
    - (반복 과제일 경우) frequency, recurrence_rule
- Routines (반복 습관 - Optional: Task와 분리할 경우)
    - routine_id, goal_id, title, frequency(매일, 매주 등), time_preference
- Logs (활동 기록)
    - log_id, task_id, content, image_url, created_at


## 단계별 개발 로드맵 (MVP)
- Phase 1 (기초): 사용자 가입, 기본 페르소나 설정, 수동 목표 및 Task 생성 기능.
- Phase 2 (AI 연동): OpenAI/Gemini API를 활용한 Task 자동 생성 및 페르소나 기반 피드백 시스템.
- Phase 3 (소셜/공유): 피드 기능, 팔로우, 응원하기(좋아요), 기록 공유 기능.
- Phase 4 (고도화): 통계 대시보드, 위젯 지원, 데이터 분석 기반 리포트 발행.

## 핵심 프롬프트 엔지니어링 (참고)

[Task 분리 프롬프트 예시]
```text
사용자는 [페르소나 성향]을 가진 사람이며, 목표는 [목표 내용]입니다. 이 사용자의 가용 시간과 성향을 고려하여 4주간의 단계별 로드맵을 짜주세요. 각 단계는 구체적인 실행 중심의 Task로 구성되어야 합니다.
```