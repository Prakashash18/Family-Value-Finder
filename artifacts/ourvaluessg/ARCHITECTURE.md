# OurValuesSG — Architecture

## What this app is
A mobile-first web app that helps a parent and child discover where they'd react
differently to an online risk BEFORE harm happens, talk it through, and agree one
shared family rule. It is a conversation tool, not a quiz or a filter. Core
principle in code and copy: surface DIFFERENCE, never grade right/wrong.

## Stack
- React + Vite + TypeScript
- Tailwind CSS for styling (design tokens in `src/styles/theme.css`)
- **wouter** for navigation (same hook API as react-router-dom; swap-safe later)
- State: React Context + localStorage. NO backend yet. All "AI" and "API" calls go
  through a service layer (see below) so they can be swapped for real endpoints
  later without touching screens.

## Folder structure
```
src/
  main.tsx              app entry
  App.tsx               router + providers
  routes/               ONE file per screen, each owns its UI
    HomeScreen.tsx
    ScenarioScreen.tsx
    CustomCheckScreen.tsx
    ParentTurnScreen.tsx
    PassPhoneScreen.tsx
    ChildTurnScreen.tsx
    RevealScreen.tsx
    SoloRevealScreen.tsx
    TalkScreen.tsx
    RuleScreen.tsx
    DoneScreen.tsx
    InsightsScreen.tsx
    not-found.tsx
  components/           reusable presentational pieces
    Button.tsx
    ImagePlaceholder.tsx
    LangToggle.tsx
    SettingsMenu.tsx
    FacilitatorOverlay.tsx
    Wordmark.tsx
  context/
    SettingsContext.tsx  language (en/zh) + facilitator mode — single source
    SessionContext.tsx   current run: scenario, parent answer, child answer, mode
  data/
    scenarios.ts        all scenario content (EN + ZH), typed
    pathways.ts         IMDA action pathways: Stop / Think / Check / Talk
  services/             <-- the swap layer. Screens NEVER call APIs directly.
    safety.ts           safetyCheck(input) — MOCKED now, real moderation+OCR later
    matcher.ts          matchToScenario(text) — MOCKED now, SEA-LION/LLM later
    storage.ts          read/write localStorage (saved rules)
    insights.ts         append events + derive anonymized aggregates
  types/
    index.ts            shared TypeScript types (Scenario, Answer, Pathway, Rule,
                        SessionState, Mode, Lang)
  styles/
    theme.css           CSS variables for the design tokens
  lib/
    i18n.ts             EN/ZH translation strings (imported by SettingsContext)
    facilitatorScript.ts  run-sheet copy for facilitator overlay
    utils.ts            shadcn utility (cn)
```

## Design tokens (single source of truth in `src/styles/theme.css`)
Never hardcode hex in components — use the CSS variables:
- `--bg`     `#211F1A`   dark warm charcoal app background
- `--card`   `#F1ECE0`   cream surface
- `--ink`    `#2E2A22`   primary text on card
- `--muted`  `#6B6457`   secondary/muted text
- `--accent` `#A8843A`   honey — emphasis, active state, key numbers ONLY
- Fonts: `'Playfair Display'` (serif headings/statements), `'Public Sans'` (sans UI/body)
- Radius: 24px on cards, 48px minimum tap target, pill buttons (rounded-full)

## The golden rule: services are mocked, not missing
Every external capability is a typed function in `src/services/` with a real
signature and a `// TODO` marker for the real implementation:

- **safety.ts** → `safetyCheck(input, type): Promise<SafetyResult>`
  Real version: content moderation + OCR for screenshots.
- **matcher.ts** → `matchToScenario(text): Promise<Scenario>`
  Real version: SEA-LION / LLM classification into the closest scenario.

Screens import from `services/` only. This keeps UI stable when real APIs land.

## Data flow for one session
1. User picks a scenario (or pastes/uploads → `safety.ts` → `matcher.ts`).
2. Parent answers, then child answers — both stored in `SessionContext`, hidden from
   each other.
3. Reveal compares the two answers (match vs differ).
4. Talk → Rule: child types one shared rule.
5. `storage.ts` saves the Rule; `insights.ts` later derives anonymized aggregates.

## Privacy rules (enforce in code)
- Never persist raw pasted messages or uploaded images beyond the live session.
- Insights store ONLY anonymized signals: misalignment rate, most-common-gap
  scenario id, rules-agreed count. Never answers, never message text.

## Conventions
- TypeScript strict. Every scenario/answer/rule is typed in `src/types/index.ts`.
- All user-visible copy supports EN and ZH via `lib/i18n.ts` + `SettingsContext`.
- No emojis, no gradients. Calm, editorial tone in both UI and microcopy.
- Components are presentational; logic lives in `context/` and `services/`.
- Back-nav buttons use `py-3 -mx-2 px-2` for 48px hit area without visual change.
