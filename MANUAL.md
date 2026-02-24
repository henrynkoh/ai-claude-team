# MANUAL

## 목적

이 문서는 TaskForce Kanban Demo를 실제 운영 환경에서 사용하는 방법을 정의합니다.

핵심 목표:

- 멀티 에이전트 협업을 티켓 중심으로 표준화
- 진행 상황을 대시보드 파일로 즉시 가시화
- 작업 이력(why/how)을 활동 로그로 보존

## 운영 원칙

1. 모든 작업은 티켓으로 시작한다.
2. 티켓 상태는 반드시 `todo -> in_progress -> done` 순서로 이동한다.
3. 주요 작업마다 activity log를 기록한다.
4. 상태 변경 직후 dashboard를 갱신한다.
5. 대시보드는 파생 산출물, 티켓 JSON이 원본 데이터다.

## 폴더 정의

- `taskforce_kanban/todo/`: 미착수 티켓
- `taskforce_kanban/in_progress/`: 진행중 티켓
- `taskforce_kanban/done/`: 완료 티켓
- `taskforce_kanban/logs/`: 보조 로그 (선택)
- `taskforce_kanban/taskforce_dashboard.md`: PM 요약 보드

## 티켓 생성 규칙

권장 파일명: `ticket-XXX.json` (예: `ticket-002.json`)

필수 필드:

- `id`
- `title`
- `description`
- `assignee`
- `status`
- `created_at`
- `updated_at`
- `labels`
- `activity_log_file`

## Claim 규칙

1. `todo`에서 미할당 티켓 선택
2. 티켓과 activity log 파일을 `in_progress`로 이동
3. `assignee`, `status`, `updated_at` 수정
4. `Claimed` 로그 추가
5. dashboard 갱신

## 완료 규칙

1. 산출물/테스트 확인
2. `Completed` 로그 추가
3. 티켓과 activity log를 `done`으로 이동
4. `status = done` 반영
5. dashboard 갱신

## 권장 역할 분리

- PM Lead: 분해, 우선순위, 의존성, 대시보드
- Backend: API/데이터/서버 로직
- Frontend: UI/UX/컴포넌트/상태
- Test QA: 테스트/검증/리스크 보고

## 장애 대응

- 충돌 claim 발생 시: 먼저 claim한 assignee 유지, 중복 작업 티켓 취소
- 장기 blocker 발생 시: PM이 dependency 티켓 생성 후 재배치
- dashboard 불일치 시: `todo/in_progress/done` 재스캔 후 전면 재생성
