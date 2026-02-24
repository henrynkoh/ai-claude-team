---
name: taskforce-kanban-manager
description: Manages multi-agent work with a persistent file-based Kanban board, ticket lifecycle, and activity logs. Use when coordinating Agent Teams, parallel agents, or any workflow that needs claim-work-report status tracking and durable history.
---

# TaskForce Kanban Manager

## Purpose

Use this skill to replace volatile terminal-only coordination with durable project tracking files.

It creates and maintains:

- `taskforce_kanban/todo/`
- `taskforce_kanban/in_progress/`
- `taskforce_kanban/done/`
- `taskforce_kanban/logs/`
- `taskforce_kanban/taskforce_dashboard.md`

Each task becomes a JSON ticket plus a markdown activity log.

## When To Apply

Apply immediately when the user asks to:

- run multiple agents in parallel
- coordinate backend/frontend/test roles
- track progress in Kanban form
- preserve history outside terminal output
- use task/ticket claim and status movement workflow

## Canonical Workflow

1. Initialize board structure
2. Break goal into granular tickets
3. Create tickets in `todo/`
4. Agents claim into `in_progress/`
5. Agents log all major actions in activity files
6. Agents mark complete into `done/`
7. Refresh dashboard after every state transition

Never skip dashboard refresh after ticket lifecycle changes.

## Required Directory Layout

```text
taskforce_kanban/
├── todo/
├── in_progress/
├── done/
├── logs/
└── taskforce_dashboard.md
```

## Ticket Schema

Use this JSON shape:

```json
{
  "id": "ticket-001",
  "title": "Implement quote API client",
  "description": "Fetch one random quote and return normalized shape.",
  "assignee": null,
  "status": "todo",
  "created_at": "2026-02-24T00:00:00Z",
  "updated_at": "2026-02-24T00:00:00Z",
  "priority": "high",
  "dependencies": [],
  "labels": ["backend", "api"],
  "activity_log_file": "activity-ticket-001.md"
}
```

Constraints:

- `id`: `ticket-XXX` (3-digit sequence)
- `status`: `todo | in_progress | done`
- `assignee`: null until claimed
- `activity_log_file`: markdown filename for chronological progress

## Initialization Procedure

If board does not exist:

1. Create `taskforce_kanban/` and four subfolders.
2. Create `taskforce_dashboard.md`.
3. Write this skeleton:

```markdown
# TaskForce Kanban Dashboard
Project: <project_name>
Last updated: <iso_time>

## To Do (0)

## In Progress (0)

## Done (0)
```

## Ticket Creation Procedure

When receiving a project goal:

1. Decompose into 5-15 implementation tickets.
2. Keep each ticket small enough for one agent session.
3. Create JSON files in `taskforce_kanban/todo/`.
4. Create one activity log file per ticket in the same status folder.
5. First activity entry must be:

```markdown
## Created
<iso_time> | lead-agent: ticket registered
```

6. Refresh dashboard.

## Claim Procedure

To claim:

1. Select unclaimed ticket from `todo/`.
2. Move JSON file to `in_progress/`.
3. Update:
   - `assignee = "<agent-name>"`
   - `status = "in_progress"`
   - `updated_at = now`
4. Append to activity log:

```markdown
## Claimed
<iso_time> | <agent-name>: claimed ticket and started implementation
```

5. Refresh dashboard.

## Progress Logging Procedure

For every major action (file edits, tests, refactors, API route additions):

```markdown
## Update
<iso_time> | <agent-name>: <one-line summary>
Details:
- changed: <paths or modules>
- reason: <why>
- checks: <test/lint/build result or pending>
```

If blocked:

```markdown
## Blocked
<iso_time> | <agent-name>: blocked by <dependency/context>
Needs:
- <specific unblock request>
```

## Completion Procedure

When a task is complete:

1. Move ticket JSON to `done/`.
2. Update:
   - `status = "done"`
   - `updated_at = now`
3. Append final activity block:

```markdown
## Completed
<iso_time> | <agent-name>: task done
Output:
- <key result>
- <changed files>
```

4. Refresh dashboard.
5. Report completion in team summary.

## Dashboard Format

Always regenerate using this structure:

```markdown
# TaskForce Kanban Dashboard
Project: <project_name>
Last updated: <iso_time>
Total tickets: <n> | Todo: <n> | In Progress: <n> | Done: <n>

## To Do (<n>)
- ticket-001: <title> [labels: a,b]

## In Progress (<n>)
- ticket-002: <title> -> <assignee>

## Done (<n>)
- ticket-003: <title> -> <assignee> (completed <time>)

## Notes
- Track per-ticket logs in status folders via `activity-ticket-*.md`.
```

## Agent Role Guidance

- **Lead/PM agent**: initialize, create tickets, prioritize, resolve dependencies, refresh dashboard.
- **Backend agent**: claim backend/api tickets, log route/service changes.
- **Frontend agent**: claim UI/state/styling tickets, log user-visible changes.
- **Test/QA agent**: claim test/validation tickets, record reproducible checks.

## Trigger Phrases

Respond strongly to:

- "Initialize TaskForce Kanban"
- "Create tickets"
- "Claim ticket"
- "Update ticket"
- "Refresh dashboard"
- "Complete ticket"

## Safety Rules

- Check filesystem state before claiming; never double-claim same ticket.
- Preserve previous activity entries; append only.
- Keep ticket descriptions concise; put detail in activity logs.
- Treat dashboard as derived output from ticket files, not source of truth.
