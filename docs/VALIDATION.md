# Validation — MissionDesk AI

Commands to verify the app builds and runs correctly.

---

## Prerequisites

- Node.js 18+ (20+ recommended)
- npm

---

## Install

```bash
cd C:\dev\missiondesk-ai
npm install
```

---

## Development server

```bash
npm run dev
```

Expected: Vite dev server at http://localhost:5173

Manual checks:

- [ ] Dashboard loads without console errors
- [ ] All 7 tickets visible in queue
- [ ] Selecting a ticket updates detail, triage, resolution, SOP, escalation, audit
- [ ] Escalation highlight changes per ticket
- [ ] Layout readable at desktop (1280px+) and mobile (375px)

---

## Production build

```bash
npm run build
```

Expected: `dist/` folder created with no TypeScript or Vite errors.

---

## Preview production build

```bash
npm run preview
```

---

## Lint

```bash
npm run lint
```

Expected: No ESLint errors.

---

## Git status (post-change)

```bash
git status --short
```

Do not commit unless explicitly approved.
