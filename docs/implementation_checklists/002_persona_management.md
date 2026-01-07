# 기능 구현 체크리스트: 페르소나 프리셋 관리 (Persona Management)

## 개요
사용자가 단일 페르소나에 국한되지 않고, 상황(Context)에 따라 다른 페르소나(예: '직장인 모드', '자기관리 모드')를 생성하고 전환하여 사용할 수 있도록 합니다.

## 구현 계획

### 1. 데이터 모델링 (DB & Schema)
- [ ] **Schema Update (`shared/api/db/schema.ts`)**
    - [ ] `userPersonas` 테이블 활용 (이미 존재). `isActive`, `name`(프리셋 이름) 필드 확인 필요.
    - [ ] `user.persona` 필드: 현재 활성화된 페르소나 캐싱 용도로 유지하거나, `user.activePersonaId`로 참조 변경 고려. -> **전략**: `user.activePersonaId` 추가하고, `user.persona` 제거.

### 2. 퍼블리싱 (UI)
- [ ] **Components**
    - [ ] `features/onboarding/ui/PersonaCard.tsx`: 리유저블 컴포넌트화 (선택/삭제 액션 props 추가).
    - [ ] `features/profile/ui/PersonaList.tsx`: 보유한 페르소나 목록을 가로 스크롤(Carousel) 혹은 그리드로 노출.
    - [ ] `features/profile/ui/CreatePersonaButton.tsx`: 새로운 페르소나 생성을 위한 진입점 (Onboarding 로직 재사용).

### 3. 비즈니스 로직 & 연동 (Feature)
- [ ] **API (Server Actions)**
    - [ ] `features/profile/api/getPersonas.ts`: 유저의 모든 페르소나 목록 조회.
    - [ ] `features/profile/api/switchPersona.ts`: 활성화된 페르소나 변경. (DB 업데이트 및 Revalidate).
    - [ ] `features/onboarding/api/completeOnboarding.ts`: 수정 -> 기존 데이터를 덮어쓰는 대신 `userPersonas`에 `insert`하고 Active로 설정 로직으로 변경.
- [ ] **Store**
    - [ ] `userStore`: `persona` 상태가 현재 활성화된 페르소나를 가리키도록 유지. `personas` (목록) 상태 추가 고려.

### 4. 페이지 적용
- [ ] `app/settings/profile/page.tsx`: 
    - [ ] `PersonaList` 컴포넌트 배치.
    - [ ] "새 페르소나 만들기" 클릭 시 `/onboarding/test?mode=new` 형태로 진입하여, 기존 온보딩 플로우 재사용하되 완료 시 동작 분기.
- [ ] `app/onboarding/page.tsx` & `result/page.tsx`:
    - [ ] 새로운 페르소나 생성 모드(`mode=new`)일 경우, 결과 페이지에서 "이 페르소나 추가하기" 버튼 동작 확인.

### 5. 검증 (Verification)
- [ ] **DB**: 여러 개의 페르소나 Row가 생성되는지, `isActive` 플래그 관리 확인.
- [ ] **UI**: 프로필 페이지에서 페르소나 스위칭 시 UI 즉시 반영 확인.
- [ ] **Flow**: 새 페르소나 추가 -> 온보딩 -> 결과 -> 프로필 페이지 리다이렉트 흐름 확인.
