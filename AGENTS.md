# AGENTS.md — MissionDesk AI

**Audience:** Cursor, Claude, Codex, and other agents working in this repository.

**Project:** MissionDesk AI — standalone portfolio-grade AI IT service desk demo.

---

## Source of truth (this repo)

1. **`src/`** — runtime behavior wins
2. **Repo-local Project OS** — `AGENTS.md`, `docs/PROJECT_OS_INDEX.md`, `docs/PROJECT_CONTEXT.md`
3. **Operator Brain** — active execution cockpit (`C:\dev\operator-brain`)
4. **Stone Industries OS / Stone Command Library** — master prompts/rules (`C:\dev\stone-industries-os`)
5. **SaaS Factory** — reusable patterns (`C:\dev\priv-saas-factory`)

If docs conflict with code, **code wins**.

---

# Stone Industries Routing

This repo uses the Stone Industries execution hierarchy:

1. Operator Brain = active execution cockpit and current-state memory.
2. Stone Industries OS / Stone Command Library = company-wide prompt/rules/playbook library.
3. Repo-local Project OS = project-specific working memory.
4. SaaS Factory = reusable build/design/prompt factory when relevant.

Read first for serious work:

`C:\dev\operator-brain\BRAIN_INDEX.md`  
`C:\dev\operator-brain\current-state.md`

Company command library:

`C:\dev\stone-industries-os\00_SYSTEM\CANONICAL_SOURCE_OF_TRUTH.md`

Do not copy the full Master Project OS into this repo.

If context conflicts, report: **Context Conflict Detected**  
If prompt scope is too broad/risky, report: **Prompt Risk Detected**

No git commit/push/stage/reset/clean without explicit approval.

---

## Operating rules

- **No backend** — frontend-only demo
- **No API keys** — no OpenAI, Claude, Supabase, Firebase, or external AI calls
- **No auth, database, or payments**
- **Local mock data only** — all ticket/triage content lives in `src/data/`
- **No production deploy** without explicit operator approval
- **No push, no remote origin, no commit** unless Edward explicitly approves
- **Do not touch the portfolio repo** from this project pass
- **Do not fabricate** clients, revenue, contracts, testimonials, or certifications

---

## What this repo is

MissionDesk AI demonstrates practical AI automation patterns for IT support workflows:

- ticket triage
- resolution drafting
- SOP generation
- escalation logic
- support analytics
- audit trails
- enterprise SaaS UI/product thinking

This is a **standalone demo app first**. Portfolio integration comes later.

---

## Validation after code changes

```bash
npm install
npm run dev
npm run build
npm run lint
```

---

## Startup protocol

Before serious edits:

1. Read `docs/PROJECT_OS_INDEX.md`
2. Read `docs/PROJECT_CONTEXT.md`
3. Read `AGENTS.md` (this file)
4. Load only task-specific docs from `docs/`

External context (when available):

- `C:\dev\operator-brain\BRAIN_INDEX.md`
- `C:\dev\operator-brain\current-state.md`

---

## Git safety

- No `git add .`
- Exact-path staging only
- No commit/push unless explicitly approved
