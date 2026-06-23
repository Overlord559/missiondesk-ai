# Learning Loop — MissionDesk AI

Track what worked, what to reuse, and what to avoid.

---

## Reusable pattern (promote)

**Standalone product demo first, portfolio integration second.**

Build and polish the full interactive demo in its own repo before touching the portfolio site. Benefits:

- Clean git history and deploy boundary
- Screenshot and demo URL ready before case-study copy
- No portfolio WIP pollution
- Recruiter can evaluate the live app independently of site redesign

Apply this pattern to future portfolio pieces (Opslayer UI exports, BidSignal slices, Stone service demos).

---

## What worked

- **Standalone repo first** — clean scope without portfolio coupling
- **Pre-computed mock AI outputs** — believable demo without API costs or keys
- **Single selected-ticket state** — one `useState` drives all panels; simple and predictable
- **Typed ticket model** — SOP, audit trail, and escalation embedded per ticket
- **PanelCard wrapper** — consistent enterprise dashboard sections
- **Tailwind v4 + Vite plugin** — minimal config, fast setup
- **Post-build polish pass** — hero, trust banner, proof cards, screenshot anchors before GitHub/deploy

---

## Reuse for future demos

- Three-column command center layout (queue | detail | AI output)
- Escalation engine with visual highlight on recommended path
- Audit trail timeline component
- DashboardHero pattern — 10-second value prop + trust note + recruiter proof grid
- Screenshot DOM anchors for portfolio capture workflow
- Project OS doc set (AGENTS.md + docs/*) as repo bootstrap template
- Support metrics bar as operational credibility signal

---

## Avoid

- Generic chatbot UI for IT ops demos — use structured panels instead
- Live API calls in portfolio demos — pre-compute or mock
- Overwriting existing files without inspection on brownfield repos
- Committing without explicit operator approval
- Portfolio integration before demo polish and screenshots

---

## Reason code (polish pass)

`already_covered` — demo-first pattern aligns with Operator Brain and SaaS Factory doctrine; documented explicitly in this file for MissionDesk reuse.
