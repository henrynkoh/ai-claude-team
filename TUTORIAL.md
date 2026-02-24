# TUTORIAL

## 목표

이 튜토리얼은 TaskForce Kanban 워크플로우를 처음부터 끝까지 1회 실행해보는 실습입니다.

## Step 1. 개발 서버 실행

```bash
npm install
npm run dev
```

`http://localhost:3000` 접속 후 초기 페이지 확인.

## Step 2. Agent Mode 진입

1. Cursor에서 프로젝트 열기
2. Composer 열기
3. Agent Mode 활성화

## Step 3. 보드 초기화 지시

아래와 같이 요청:

```text
Initialize TaskForce Kanban board and create 8 tickets for a Daily Quote app.
```

예상 결과:

- `taskforce_kanban/todo/` 아래 티켓 JSON 생성
- `taskforce_dashboard.md` 업데이트

## Step 4. 역할별 claim 지시

예시:

```text
Backend agent: claim backend tickets.
Frontend agent: claim UI tickets.
Test agent: claim test tickets.
Log each major action.
```

예상 결과:

- 해당 티켓이 `in_progress/`로 이동
- assignee와 상태 값 업데이트
- activity log에 Claimed/Update 기록 생성

## Step 5. 완료 처리

에이전트에게 완료를 지시:

```text
Complete ticket-001 and refresh dashboard.
```

예상 결과:

- 티켓이 `done/`으로 이동
- `Completed` 로그가 추가됨
- dashboard 카운트가 증가함

## Step 6. PM 점검

다음 항목 확인:

- 누락된 티켓 없음
- 중복 claim 없음
- blocked 상태 장기 방치 없음
- dashboard와 실제 폴더 상태 일치

## Step 7. 반복 운영

새 기능 추가 시:

1. ticket 생성
2. claim
3. 작업 및 로그 기록
4. done 이동
5. dashboard 갱신

이 사이클을 반복하면 대규모 프로젝트에서도 작업 흐름이 유지됩니다.
