# MissionDesk AI

Portfolio-grade AI IT service desk cockpit built to demonstrate practical AI automation for IT support workflows.

MissionDesk AI is a standalone demo application showing how AI can assist ticket triage, resolution drafting, SOP generation, escalation routing, support analytics, and audit trails — without a backend or external API calls.

---

## Portfolio purpose

Built by **Edward Stone** to demonstrate capability for:

- IT Support Specialist
- Technical Support Engineer
- AI Automation Intern
- Support Operations Analyst
- Junior Full-Stack Developer

Proves: product engineering, enterprise SaaS UI thinking, structured IT workflows, and AI-assisted support automation.

---

## Features

- **Ticket Command Center** — queue, detail, and AI triage in one view
- **AI Triage** — category, urgency, system, probable cause, confidence, recommended action
- **Resolution Draft** — user-facing instructions and technician notes
- **SOP Builder** — symptoms, resolution steps, escalation trigger, prevention
- **Escalation Engine** — resolve, request info, Tier 2, or security review
- **Support Metrics** — operational KPIs (mock data)
- **Audit Trail** — full ticket lifecycle timeline

---

## Tech stack

- [Vite](https://vite.dev/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- Local mock data only — no backend, database, auth, or API keys

---

## Local setup

```bash
git clone <repo-url>
cd missiondesk-ai
npm install
npm run dev
```

Open http://localhost:5173

---

## Build

```bash
npm run build
```

Output: `dist/`

---

## Lint

```bash
npm run lint
```

---

## Screenshots

<!-- Add screenshots after operator capture -->

| View | Path |
|------|------|
| Desktop dashboard | `docs/screenshots/desktop.png` (pending) |
| Mobile layout | `docs/screenshots/mobile.png` (pending) |

---

## Demo note

This application uses **local mock data only**. All AI triage, resolution drafts, SOPs, and audit events are pre-computed sample content. No OpenAI, Claude, Supabase, Firebase, or other external services are called.

---

## Future improvements

- Ticket search and category filters
- Export SOP as markdown/PDF
- Simulated "re-triage" animation for demo presentations
- Light/dark theme toggle
- Portfolio site integration (link or embedded case study)
- Optional backend for live demo environments (post-portfolio)

---

## License

Portfolio demo — Edward Stone. All company and user names in mock data are fictional.
