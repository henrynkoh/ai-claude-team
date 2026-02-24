# TaskForce Kanban Demo (Next.js)

TaskForce.AI 스타일의 멀티 에이전트 개발 운영 방식을, Cursor + 파일 기반 칸반 구조로 재현한 프로젝트입니다.

## What This Project Does

- 멀티 에이전트 작업을 티켓 단위로 관리합니다.
- `todo -> in_progress -> done` 상태 이동을 파일 시스템으로 영속화합니다.
- 각 티켓의 `activity log`를 남겨 터미널 로그 휘발 문제를 줄입니다.
- PM 관점에서 `taskforce_dashboard.md`만으로 전체 진행 상황을 파악할 수 있습니다.

## Project Structure

- `src/app/page.tsx`: 영상 요약 테이블 UI
- `.cursor/skills/taskforce-kanban/SKILL.md`: TaskForce Kanban 운영 스킬
- `.cursor/agents/*.md`: PM / Backend / Frontend / Test 역할 프롬프트
- `taskforce_kanban/`: 보드 상태와 티켓/로그 저장
- `MANUAL.md`: 운영 매뉴얼
- `TUTORIAL.md`: 단계별 튜토리얼
- `QUICKSTART.md`: 5분 퀵스타트
- `ADS.md`: 채널별 홍보 카피 모음

## Install & Run

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 실행

## Kick-off Prompt (Cursor Agent Mode)

```text
You are coordinating a multi-agent team using the TaskForce Kanban skill.

Project goal: Build a daily quote dashboard app in this repo.
- Fetch random quote from a public API
- Show quote + author
- Add refresh button
- Add tests

Rules:
1) FIRST initialize taskforce_kanban board if missing.
2) Break work into 8-12 tickets and create JSON files in taskforce_kanban/todo/.
3) Refresh taskforce_dashboard.md after every state change.
4) Have role agents claim tickets, log progress, and move tickets to done/.
5) Report dashboard summary every few steps.
```

## Recommended Reading Order

1. `QUICKSTART.md`
2. `TUTORIAL.md`
3. `MANUAL.md`
4. `ADS.md` (배포/홍보용)
