# MissionDesk AI — Project Context

**Owner:** Edward Stone  
**Repo:** `C:\dev\missiondesk-ai`  
**Status:** Standalone portfolio demo (v1)

---

## Purpose

MissionDesk AI is a **portfolio-grade AI IT service desk demo** built to prove Edward Stone can deliver practical AI automation for real IT support workflows — not a generic chatbot, but an operations cockpit with triage, resolution drafting, SOP generation, escalation logic, analytics, and audit trails.

---

## Portfolio goal

Demonstrate capability for target roles:

- IT Support Specialist
- Technical Support Engineer
- AI Automation Intern
- Support Operations Analyst
- Junior Full-Stack Developer

Show: product engineering, enterprise SaaS UI thinking, structured IT workflows, and AI-assisted support automation — all with believable mock data.

---

## Core features

| Feature | Description |
|---------|-------------|
| Ticket Command Center | Three-column layout: queue, detail, AI triage |
| AI Triage | Category, urgency, system, cause, confidence, recommended action |
| Resolution Draft | User-facing instructions + technician notes |
| SOP Builder | Symptoms, steps, escalation trigger, prevention |
| Escalation Engine | Resolve / info request / Tier 2 / security review |
| Support Metrics | Believable operational KPIs |
| Audit Trail | Full ticket lifecycle timeline |

---

## Non-goals

- No backend, database, or auth
- No real AI API calls or API keys
- No payments or billing
- No production deployment without approval
- No portfolio repo edits in this phase
- No fake clients, revenue, or testimonials

---

## Tech stack

- Vite
- React 19
- TypeScript
- Tailwind CSS v4
- Local mock data in `src/data/tickets.ts`

---

## Local setup

```bash
cd C:\dev\missiondesk-ai
npm install
npm run dev
```

Open http://localhost:5173

Build:

```bash
npm run build
```

---

## External context sources

Operator Brain:

`C:\dev\operator-brain\BRAIN_INDEX.md`  
`C:\dev\operator-brain\current-state.md`

Stone Industries OS / Stone Command Library:

`C:\dev\stone-industries-os\00_SYSTEM\CANONICAL_SOURCE_OF_TRUTH.md`

SaaS Factory: `C:\dev\priv-saas-factory`

Repo-local Project OS is the source of truth **for this repo**.

Do not commit or stage without operator approval.
