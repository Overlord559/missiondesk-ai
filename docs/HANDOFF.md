# Handoff — MissionDesk AI

**Last updated:** 2026-06-23  
**Branch:** main  
**Version:** v2.1 + GitHub Pages deploy fix  
**Build status:** passing (`npm run build`, `npm run lint`)

---

## Current app status

MissionDesk AI **v2.1** — **IT Ticket Resolution Copilot** ready for screenshots and deploy after operator validation.

| Area | Status |
|------|--------|
| Resolution Copilot (primary) | Complete — paste, parse, troubleshoot, action log, resolution notes, KB draft |
| Rule-based ticket parser | Complete — label extraction + 8 sample matchers + improved generic fallback |
| Sample tickets | Complete — 8 scenarios (shared mailbox default) with raw text, steps, KB templates |
| Resolution grammar | Complete — gerund phrasing, punctuation cleanup, ServiceNow-ready notes |
| Product meta | Complete — `index.html` title/description/theme-color product-first |
| Ops Dashboard (secondary) | Preserved — queue, triage, metrics, SOP, escalation, audit |
| Enterprise UI | Complete — light console, semantic colors, product-first header |
| External integrations | None — mock/rule-based only |
| GitHub / deploy | GitHub Actions workflow added — live URL pending Pages source switch |

---

## GitHub Pages white-page fix (2026-06-23)

**Symptom:** https://overlord559.github.io/missiondesk-ai/ showed a white/blank page.

**Cause:** GitHub Pages was configured to deploy from **main / root**, which served Vite source files instead of the built `dist/` production bundle. Asset paths also failed without the correct Vite `base`.

**Fix applied:**

| Change | Path |
|--------|------|
| Vite base path | `vite.config.ts` → `base: '/missiondesk-ai/'` |
| CI deploy workflow | `.github/workflows/deploy.yml` — build with `npm ci` + `npm run build`, upload `dist/` artifact |

**Operator browser step (required once):**

1. Open https://github.com/Overlord559/missiondesk-ai/settings/pages
2. **Build and deployment → Source** → select **GitHub Actions** (not *Deploy from branch*)
3. After push to `main`, verify https://github.com/Overlord559/missiondesk-ai/actions
4. Smoke-test https://overlord559.github.io/missiondesk-ai/

**If still blank:** check browser console for asset 404s, Actions deploy logs, and confirm Pages Source is GitHub Actions.

---

| Item | Change |
|------|--------|
| Product meta | Title: *MissionDesk AI — IT Ticket Resolution Copilot*; description and `#f4f7fb` theme-color |
| Resolution grammar | `normalizeSentence`, `actionToGerund`, `cleanPunctuation`, `formatTopic` in `resolutionGenerator.ts` |
| Generic fallback | 5-step category-aware plans for unmatched tickets (Email, VPN, AD, Printer, MFA, Drive, Performance) |
| Shared mailbox sample | Default **Load Sample Ticket** — Jordan Miles / Accounting / shared mailbox sync |
| Docs | README + HANDOFF updated |

---

## v2 direction

MissionDesk AI shifted from a **static AI service desk cockpit** to an **interactive IT ticket resolution copilot**:

- Paste raw ticket → analyze → guided troubleshooting → action log → resolution notes + KB
- Client-side React state only (no persistence yet)
- Rule-based parser and generators (no LLM, no API keys)

---

## Primary workflow

1. **Raw Ticket Intake** — paste box + Analyze + Load Sample
2. **Parsed Ticket Panel** — structured fields from parser
3. **Resolution Path** — steps with Worked / Did Not Work / New Info / Skip
4. **Action Log** — auto-updated from step feedback
5. **Resolution Builder** — ServiceNow note, work notes, closure note, escalation summary + copy
6. **KB Draft** — full KB article + Copy KB Draft

View toggle in header: **Resolve Ticket** | **Ops Dashboard**

---

## Sample tickets (8)

| Sample | Category |
|--------|----------|
| Shared mailbox not updating *(default)* | Email & Collaboration |
| Outlook won't open | Email & Collaboration |
| VPN connection failed | Network Access |
| Account locked | Identity & Access |
| MFA reset needed | Security & Identity |
| Printer offline | Hardware & Peripherals |
| Shared drive access denied | File Access & Permissions |
| Laptop running slow | Endpoint Performance |

Data: `src/data/copilotSamples.ts` + existing `src/data/tickets.ts` for dashboard queue.

---

## Key files

| Path | Purpose |
|------|---------|
| `index.html` | Product-first browser meta |
| `src/components/CopilotWorkspace.tsx` | Primary workflow orchestration |
| `src/components/TicketIntake.tsx` | Paste + analyze + sample loader |
| `src/components/ParsedTicketPanel.tsx` | Structured parser output |
| `src/components/TroubleshootingPath.tsx` | Guided steps + operator controls |
| `src/components/ActionLog.tsx` | Action log display |
| `src/components/ResolutionBuilder.tsx` | Generated closure notes |
| `src/components/KBDraft.tsx` | KB article draft |
| `src/components/CopyButton.tsx` | Clipboard copy helper |
| `src/utils/ticketParser.ts` | Rule-based parser + generic fallback |
| `src/utils/resolutionGenerator.ts` | Notes + KB generator (grammar helpers) |
| `src/data/copilotSamples.ts` | 8 sample raw tickets + steps + KB |

---

## How to run

```bash
cd C:\dev\missiondesk-ai
npm install
npm run dev
```

Open http://localhost:5173 — default **Load Sample Ticket** loads the shared mailbox scenario.

---

## Validation

```bash
npm run build
npm run lint
```

---

## Next steps (ordered)

1. **Screenshot capture** — copilot workflow (shared mailbox default) + ops dashboard
2. **Operator UI review** — desktop + mobile
3. **GitHub + deploy** — with explicit approval
4. **Optional v2.2** — persist session to localStorage
5. **Optional v3** — LLM backend behind feature flag (with approval)
6. **Portfolio integration** — case study linking to live demo

---

## Do not (unless approved)

- Push to GitHub
- Deploy to production
- Add backend or API keys
- Claim ServiceNow/Jira integration
- Edit portfolio repo
