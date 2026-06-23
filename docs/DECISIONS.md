# Decisions — MissionDesk AI

Log of intentional architecture and scope choices.

---

## 2026-06-23 — Initial build

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Repo strategy | Standalone repo first | Portfolio integration deferred; prove demo in isolation |
| Stack | Vite + React + TypeScript + Tailwind CSS v4 | Fast local dev, portfolio-standard frontend stack |
| Data | Local mock data only | No backend, no API keys, no external services |
| Backend | None | Demo scope; all state in React + static JSON |
| AI calls | None | Pre-computed triage/resolution/SOP in mock data |
| Auth | None | Public demo; no user accounts |
| Database | None | Tickets hardcoded in `src/data/tickets.ts` |
| Deploy | Local only until approved | No production deploy without operator sign-off |
| Portfolio | Integration later | Do not edit portfolio repo in this phase |
| UI direction | Palantir / Stripe / ServiceNow-lite ops dashboard | Professional, dense, no chatbot layout |
| Sample tickets | 7 required IT scenarios | Covers email, VPN, AD, MFA, printer, file access, performance |

---

## Escalation mapping (per ticket)

| Ticket | Recommended action |
|--------|-------------------|
| Outlook won't open | Resolve now |
| VPN connection failed | Request more info |
| Account locked | Resolve now |
| MFA reset needed | Security review |
| Printer offline | Escalate to Tier 2 |
| Shared drive access denied | Request more info |
| Laptop running slow | Resolve now |
