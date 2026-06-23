# MissionDesk AI

**IT Ticket Resolution Copilot** — paste a ticket, follow a guided troubleshooting path, capture what was tried, and generate ServiceNow-ready resolution notes plus KB drafts.

MissionDesk AI helps IT support specialists turn raw tickets from ServiceNow, Jira, Zendesk, email, or any system into structured triage, step-by-step troubleshooting, action logs, closure notes, and knowledge-base drafts — all running locally with rule-based logic.

**Status:** v2.1 final polish — product meta fixed, resolution grammar improved, generic fallback expanded, shared mailbox sample added. Ready for screenshots and deploy after validation.

**UI direction:** Light enterprise console — product-first header, semantic success/warning/danger colors, no personal portfolio branding in the app shell.

---

## Core workflow

1. **Paste raw ticket** — large intake box for unstructured ticket text
2. **Analyze ticket** — local rule-based parser extracts requester, priority, symptoms, category, and more
3. **Follow resolution path** — guided troubleshooting steps with Worked / Did Not Work / New Info / Skip controls
4. **Build action log** — operator feedback captured automatically
5. **Confirm resolution** — generate ServiceNow resolution note, internal work notes, customer closure note
6. **Export KB draft** — copy/paste-ready knowledge base article

**Ops Dashboard** (secondary tab) preserves the original queue, AI triage, metrics, SOP, escalation, and audit trail views.

---

## Portfolio card copy

**Project 04 — MissionDesk AI**

IT ticket resolution copilot for parsing support tickets, guiding troubleshooting, capturing operator actions, and generating closure notes plus KB drafts.

**Tags:** React · TypeScript · Tailwind · IT Support · Ticket Parser · Troubleshooting · KB Automation

---

## Features

### Resolution Copilot (primary)

- Raw ticket intake with **Load Sample Ticket** (8 IT scenarios)
- Rule-based ticket parser (no external AI)
- Guided troubleshooting path with operator feedback
- Auto-updating action log
- Resolution Builder — ServiceNow note, work notes, closure note, escalation summary
- KB Draft generator with copy buttons

### Operations Dashboard (supporting)

- Ticket Command Center — queue, detail, AI triage
- Resolution Draft, SOP Builder, Escalation Engine, Audit Trail
- Support Metrics (mock KPIs)

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Build | [Vite 8](https://vite.dev/) |
| UI | [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Data | Local mock data + rule-based parser |

**Not included:** backend, database, auth, payments, API keys, external AI calls, ticketing-system integration.

---

## How to run

```bash
cd C:\dev\missiondesk-ai
npm install
npm run dev
```

Open http://localhost:5173

Default view: **Resolve Ticket**. Click **Load Sample Ticket**, then **Analyze Ticket**, mark troubleshooting steps, and **Confirm Resolved**.

---

## How to build

```bash
npm run build
```

---

## Lint

```bash
npm run lint
```

---

## Mock / rule-based demo

- All parsing, troubleshooting plans, resolution notes, and KB drafts are **local rule-based logic**
- Sample tickets include pre-built steps and KB templates for 8 common IT scenarios
- No real user or company data
- No ServiceNow, Jira, or Zendesk API integration
- No OpenAI, Claude, or other external services

---

## Future upgrades

- Optional LLM backend for smarter parsing and step adaptation
- ServiceNow / Jira API integration for live ticket pull/push
- Authenticated user sessions
- Saved resolution history
- Org-specific KB retrieval

---

## Screenshot checklist

| # | Target | DOM anchor |
|---|--------|------------|
| 1 | Hero + copilot positioning | `#screenshot-hero` |
| 2 | Full copilot workflow | `#screenshot-copilot` |
| 3 | Resolution builder | `#screenshot-resolution-builder` |
| 4 | KB draft | `#screenshot-kb-draft` |
| 5 | Ops dashboard | `#screenshot-full-dashboard` |
| 6 | Metrics | `#screenshot-metrics` |

---

## v2.1 polish (2026-06-23)

| Change | Detail |
|--------|--------|
| Product meta | `index.html` title/description/theme-color updated for IT Ticket Resolution Copilot |
| Resolution grammar | `resolutionGenerator.ts` — gerund phrasing, punctuation cleanup, natural closure notes |
| Generic fallback | Unmatched tickets get 5-step category-aware troubleshooting plans |
| Shared mailbox sample | Default sample — Jordan Miles / Accounting shared mailbox sync scenario |
| Validation | `npm run build` and `npm run lint` passing — ready for screenshots/deploy |

---

## License

Portfolio demo — Edward Stone. All company and user names in mock data are fictional.
