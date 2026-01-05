# Design Reference & Guidelines

**Project**: Dito
**Theme**: Premium, Contextual, Gamified
**Keywords**: `Immersion`, `Growth`, `Clarity`

---

## 1. Design Philosophy (Core Values)

### 1.1 "Your Vibe, Your Goal" (Persona-driven)
- **Concept**: 사용자의 페르소나와 코치 스타일에 따라 **UI의 톤앤매너(Accent Color, Emoji, 말투)가 미묘하게 변화**해야 합니다.
- **Example**:
    - *스파르타 코치*: 강렬한 레드/오렌지 액센트, 굵은 폰트, 직선적 UI.
    - *다정한 코치*: 파스텔/웜톤 액센트, 둥근 모서리, 부드러운 모션.

### 1.2 "Visualizing Growth" (Tangible Achievement)
- **Concept**: 눈에 보이지 않는 '노력'을 **시각적 보상**으로 치환합니다.
- **Reference**:
    - **GitHub**: Contribution Graph (잔디 심기) - *Routine 시각화*
    - **Duolingo**: Progress Path & Streak Fire - *Milestone 로드맵*
    - **Strava**: Activity Map - *내가 걸어온 길을 멋지게 보여줌*

### 1.3 "Premium Utility" (Aesthetics)
- **Concept**: 장난감 같지 않고, **전문적인 도구**를 쓰는 듯한 '신뢰감'과 '세련됨'.
- **Reference**:
    - **Linear**: Dark Mode, Subtle Gradients, Border Dimming.
    - **Cron (Notion Calendar)**: Clean Typography, High Density but Clear.

---

## 2. Color Palette Strategy (Tailwind)

### Base (Neutral)
- **Slate/Zinc**: Main Background & Text. 너무 완전한 Black(#000)보다는 `#09090b` (Zinc-950) 사용.
- **Surface**: Card UI는 Glassmorphism (Background Blur + Opacity) 활용하여 깊이감 부여.

### Semantic Colors (Variable by Persona)
| Role | Color Family | Use Case |
| :--- | :--- | :--- |
| **Primary** | Violet / Indigo | 브랜드 컬러, 주요 버튼, 강조 텍스트. |
| **Success** | Emerald / Teal | 루틴 달성, 목표 완료 (긍정적 피드백). |
| **Warning** | Amber / Orange | 마감 임박, 루틴 깨짐 경고. |
| **Danger** | Rose / Red | 목표 포기, 삭제. |

---

## 3. UI Component Reference

### 3.1 Onboarding (Chat Interface)
- **Style**: **Typeform** + **ChatGPT**
- **Feature**:
    - 한 번에 하나의 질문만 부드럽게 등장 (Fade-in & Slide-up).
    - 사용자가 답변하면 이전 대화는 살짝 흐려짐(Dimmed) 처리하여 현재 질문에 집중.

### 3.2 Roadmap (Timeline View)
- **Style**: **Linear Roadmap** + **Candy Crush Saga (Map)**
- **Feature**:
    - 수직(Vertical) 타임라인이 기본.
    - 현재 위치에 유저 아바타(페르소나) 표시.
    - 완료된 길은 밝게 빛나고, 갈 길은 점선으로 표시.

### 3.3 Dashboard (Bento Grid)
- **Style**: **Apple Control Center** + **Bento**
- **Feature**:
    - 다양한 크기의 위젯(오늘의 할 일, 잔디밭, 응원 메시지)이 격자 형태로 배치.
    - 각 위젯은 Hover 시 Scale-up 되거나 빛나는 효과(Glow) 적용.

---

## 4. Interaction & Motion (Framer Motion)
> *정적인 화면은 지루합니다. 살아있는 듯한 피드백을 줍니다.*

1.  **Micro-interaction**:
    - 버튼 클릭 시: Scale Down (0.95)
    - 투두 체크 시: Confetti(폭죽) 효과 혹은 텍스트에 Strikethrough 애니메이션.
2.  **Page Transition**:
    - 페이지 이동 시 딱딱하게 끊기지 않고 컨텐츠가 자연스럽게 연결(LayoutId Animation).
3.  **Skeleton Loading**:
    - AI 응답 대기 시 단순 스피너 대신, 텍스트 라인이 반짝이는 스켈레톤 UI 제공.

---

## 5. Assets & Typography
- **Font**: `Pretendard` (Korean), `Inter` or `Geist Sans` (English/Numbers).
- **Icons**: `Lucide React` (Clean & Standard), `Phosphor Icons` (More weight options).
- **Avatars**: `Dicebear` (Automatic generation) or Custom 3D Emojis.
