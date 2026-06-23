# Learning Loop — MissionDesk AI

Track what worked, what to reuse, and what to avoid.

---

## What worked

- **Standalone repo first** — clean scope without portfolio coupling
- **Pre-computed mock AI outputs** — believable demo without API costs or keys
- **Single selected-ticket state** — one `useState` drives all panels; simple and predictable
- **Typed ticket model** — SOP, audit trail, and escalation embedded per ticket
- **PanelCard wrapper** — consistent enterprise dashboard sections
- **Tailwind v4 + Vite plugin** — minimal config, fast setup

---

## Reuse for future demos

- Three-column command center layout (queue | detail | AI output)
- Escalation engine with visual highlight on recommended path
- Audit trail timeline component
- Project OS doc set (AGENTS.md + docs/*) as repo bootstrap template
- Support metrics bar as operational credibility signal

---

## Avoid

- Generic chatbot UI for IT ops demos — use structured panels instead
- Live API calls in portfolio demos — pre-compute or mock
- Overwriting existing files without inspection on brownfield repos
- Committing without explicit operator approval

---

## Reason code (this pass)

`already_covered` — patterns align with SaaS Factory dashboard and Operator Brain demo doctrine; no new cross-project lesson required unless operator requests portfolio integration notes.
