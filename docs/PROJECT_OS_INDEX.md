# Project OS Index — MissionDesk AI

**Router for agents.** Read this file on every serious session, then load only what the task needs.

---

## Mandatory startup

```text
Before editing:
1. Read AGENTS.md
2. Read docs/PROJECT_CONTEXT.md
3. Read this file (docs/PROJECT_OS_INDEX.md)
4. Do not commit/push unless explicitly approved
```

---

## Document map

| File | Purpose |
|------|---------|
| [`AGENTS.md`](../AGENTS.md) | Agent operating contract, hard rules |
| [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) | Product purpose, features, non-goals |
| [`DECISIONS.md`](DECISIONS.md) | Architecture and scope decisions |
| [`VALIDATION.md`](VALIDATION.md) | Build/test commands |
| [`HANDOFF.md`](HANDOFF.md) | Current state, next steps |
| [`LEARNING_LOOP.md`](LEARNING_LOOP.md) | Reusable lessons |

---

## External context

| Source | Path |
|--------|------|
| Operator Brain index | `C:\dev\operator-brain\BRAIN_INDEX.md` |
| Operator Brain state | `C:\dev\operator-brain\current-state.md` |
| Stone Command Library map | `C:\dev\stone-industries-os\00_SYSTEM\CANONICAL_SOURCE_OF_TRUTH.md` |
| Stone Industries OS folder | `C:\dev\stone-industries-os\00_SYSTEM\` |
| SaaS Factory | `C:\dev\priv-saas-factory\MASTER.md` |

Report **Context Conflict Detected** or **Prompt Risk Detected** when appropriate.

---

## Key source paths

| Area | Path |
|------|------|
| Types | `src/types.ts` |
| Mock data | `src/data/tickets.ts` |
| Components | `src/components/` |
| App shell | `src/App.tsx` |

---

## Task routing

| Task type | Load |
|-----------|------|
| UI/feature work | PROJECT_CONTEXT + src/ |
| New ticket/mock data | DECISIONS + src/data/ |
| Handoff / new chat | HANDOFF + PROJECT_CONTEXT |
| Validation | VALIDATION.md |
