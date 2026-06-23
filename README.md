# MissionDesk AI

**AI Service Desk Cockpit** — by [Edward Stone](https://overlord559.github.io/Edward.website/)

MissionDesk AI turns IT support tickets into triage, fixes, SOP drafts, escalation decisions, metrics, and audit trails — built from real Tier 1 workflows across Microsoft 365, Windows, Active Directory, VPN, printers, and knowledge-base operations.

Visual identity aligned with the [Edward Stone portfolio](https://overlord559.github.io/Edward.website/) — dark operator dossier aesthetic, ES monogram nav, dossier section numbering, ember signal accents.

---

## Portfolio card copy

**Project 04 — MissionDesk AI**

AI service-desk cockpit for triaging IT tickets, drafting fixes, generating SOPs, and tracking recurring support issues.

**Tags:** React · TypeScript · Tailwind · AI Triage · IT Support · SOP Automation · Audit Trail

**Short description:** MissionDesk AI turns messy IT tickets into structured triage, resolution steps, escalation decisions, SOP drafts, and support analytics. Built from real Tier 1 workflows: Microsoft 365, Windows troubleshooting, VPN, account access, printer issues, and user support. Every AI recommendation includes a human approval trail.

---

## Portfolio positioning

| Audience | What this demo proves |
|----------|----------------------|
| IT Support Specialist / Technical Support Engineer | Realistic ticket scenarios, escalation logic, SOP thinking |
| AI Automation Intern | Structured AI outputs, confidence scoring, human-in-the-loop audit |
| Support Operations Analyst | Metrics dashboard, audit trails, repeatable workflows |
| Junior Full-Stack Developer | React + TypeScript architecture, component-driven enterprise UI |

**Positioning statement:** MissionDesk AI demonstrates that AI in IT support is not a chatbot — it is an operations cockpit with triage, resolution drafting, SOP generation, escalation routing, analytics, and full auditability.

---

## Features

1. **Ticket Command Center** — three-column layout: queue, ticket detail, AI triage
2. **AI Triage** — category, urgency, affected system, probable cause, confidence score, recommended action
3. **Resolution Draft** — user-facing instructions and technician runbook notes
4. **SOP Builder** — symptoms, resolution steps, escalation trigger, prevention note
5. **Escalation Engine** — Resolve now, Request more info, Escalate to Tier 2, Security review
6. **Support Metrics** — open tickets, resolution time, auto-triage count, escalation rate (mock)
7. **Audit Trail** — ticket received through final action, with human review steps logged

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Build | [Vite 8](https://vite.dev/) |
| UI | [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com/) |
| Data | Local mock data in `src/data/tickets.ts` |

**Not included:** backend, database, auth, payments, API keys, external AI calls.

---

## How to run

```bash
cd C:\dev\missiondesk-ai
npm install
npm run dev
```

Open http://localhost:5173

Select any ticket in the queue — all panels update together.

---

## How to build

```bash
npm run build
```

Production output: `dist/`

Preview production build:

```bash
npm run preview
```

---

## Lint

```bash
npm run lint
```

---

## Mock data only

This demo uses **local mock data only**. All AI triage, resolution drafts, SOPs, escalation recommendations, metrics, and audit events are pre-computed sample content.

- No real user or company data
- No OpenAI, Claude, Supabase, Firebase, or other external services
- No API keys required

A visible trust banner appears in the app UI.

---

## Screenshot checklist

Capture at **1280×800** (desktop) and **390×844** (mobile). Save to `docs/screenshots/`.

| # | Target | DOM anchor / scroll to | Suggested filename |
|---|--------|------------------------|-------------------|
| 1 | Full dashboard (hero + metrics + command center) | `#screenshot-full-dashboard` — scroll to top first | `01-full-dashboard.png` |
| 2 | Hero + trust banner + proof cards | `#screenshot-hero` | `02-hero-trust-proof.png` |
| 3 | Support metrics row | `#screenshot-metrics` | `03-metrics.png` |
| 4 | Selected ticket + AI triage panel | `#screenshot-command-center` — select VPN or MFA ticket | `04-triage.png` |
| 5 | SOP Builder + Audit Trail | `#screenshot-sop-audit` | `05-sop-audit.png` |
| 6 | Mobile stacked layout | 390px viewport, full page scroll | `06-mobile-full.png` |

**Tips:** Select **MFA reset needed** for Security review escalation highlight. Select **Printer offline** for Tier 2 escalation.

---

## Future improvements

- GitHub repo publish and Cloudflare Pages deploy (with approval)
- Portfolio case-study page linking to live demo
- Ticket search and category filters
- Export SOP as markdown
- Simulated re-triage animation for live presentations
- Light/dark theme toggle

---

## License

Portfolio demo — Edward Stone. All company and user names in mock data are fictional.
