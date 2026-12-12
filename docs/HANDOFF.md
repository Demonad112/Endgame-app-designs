# Handoff: PoE2 Companion landing page, 3 premium directions

Status as of 2026-12-12. **Step 1 of 7 is done** (scaffold, tokens, materials, shared primitives; primitives sheet rendered). No page composition exists yet.

## 1. Goal
Redesign the PoE2 Companion landing page so it looks like a premium, crafted game-companion instrument, not a template. Build **3 bold directions (O, P, Q)** at desktop 1440 and phone 390, plus today's L for comparison. Render each in a real browser, critique it against the six points, iterate, and present only once every point scores 4 or more out of 5.

**The six "less basic" points:**
1. **Depth:** 3–4 surface levels, inner top highlights, warm tight shadows.
2. **Materials:** brushed and engraved gold, grain, etched dividers, filigree.
3. **Data as graphics:** readiness ring, meters, seals with weight and light.
4. **Type hierarchy:** display face, tabular numbers, tight scale, deliberate breaks.
5. **Motion:** staggered reveals, count-ups, hover lift, parsing shimmer; all off under reduced motion.
6. **A crafted background** in place of the starfield.

## 2. References
| What | Where |
|---|---|
| Design canvas | https://claude.ai/artifact/UHTMUMpQR6FpzR4BtXCzLJ (slug `dcf2e27d-9316-42d3-92e6-fbd5e31e43db`). **G "side rail" is the preferred layout**, L is its closest advanced version, Import-States shows the paste box states |
| Design system | https://claude.ai/artifact/Br4dRWWZjVDKYkiK7TUJdz (slug `57d51130-ae9d-41f7-8535-b26baef6d75d`): README + tokens.json |
| Repo | `Demonad112/Endgame-app-designs` (the static site snapshot is in `site/`) |
| Branch | `claude/exciting-turing-pnu900` |
| Draft PR | see the PR opened from this branch (link in the session summary; `gh api repos/Demonad112/Endgame-app-designs/pulls?head=Demonad112:claude/exciting-turing-pnu900`) |
| Approved plan (v2) | the "Plan" section below summarises it; the original is in the previous session's plan file |
| Repo skills to load | `ui-depth-and-wow`, `ui-design-critique-loop`, `ui-type-and-space`, `site-ui-rules`, `site-verify-ship`; also `web-artifacts-builder`, `dataviz`, `interaction-design`, `accessibility-audit` |

## 3. User rules
- **GitHub: draft PR only.** No merge, no ready-for-review. Earlier rule was fully read-only; it was relaxed to "a draft is fine now".
- The palette may evolve within the design system's spirit, but **propose before any big swap** (the surface ladder below is a proposal, behind a toggle).
- Render and look at screenshots; never judge from code.
- Preference style: TLDR first, terse, best option first, no yes-manning.

## 4. The user's canvas comments to honour
- Title **centred** ("like the photos").
- Phone H: **keep the progression line** ("i like this alot").
- Phone E: the cards it sits on are **too dark**.
- Phone F: the character visual should be **more wow**.
- Home: drop the "where are you now" bit. Ideas for other things to do here.
- Damage and defence blocks: make them visually nicer and more compact, maybe gold. More visual ideas for defence.
- An older note asked to keep the atlas stars background. The brief now says to **replace the starfield** with something crafted, and the brief wins; mention this when presenting.

## 5. Directions
| | O · Forged Instrument | P · Atlas Codex | Q · Reliquary Console |
|---|---|---|---|
| Base | L evolved | progression-first | data-first |
| Signature | the paste socket: a sunken well in an L3 framed plate with filigree, foil sweep on load, lit bezel on focus, shimmer while parsing | a gold progression thread linking folio nodes I–IV down the page (Up next → Character → Tools); ledger rows, leaf shadows, big old-style "9" | a 236px engraved Defence ring (84%, A pin at 70, S pin at 85, count-up) with seals stamped beneath it, satellites on either side |
| Background | static engraved compass rose | about 22 dim CSS ember motes | astrolabe rotating once per 240s |
| Totals | strip | colophon line under the socket | band |

## 6. Design decisions (locked)
- **Surface ladder (proposal):** L0 `#08080a`, L1 `#0f0e12`, L2 `#17161b`, L3 `#201e24`, well `#050506`. `data-pal="orig"` restores the original. This answers "too dark".
- **Radius 0** everywhere. Inter stays for body text. Centring applies only to the hero title. Filigree only on the signature panel. Shadows are warm and tight, never halo glows.
- **Materials:** `--brush` hairline gradient over the gold gradient; engraved clip-text; etched double hairline with a diamond; feTurbulence grain on L0 only.
- **Data honesty:**
  - No sparkline: there is no time series, so it would mean inventing data.
  - The readiness ring shows 1/4 with hatched pending arcs.
  - Q's ring uses the real Defence 84%, not an invented readiness %.
  - The invented checklist subline was removed.
  - All copy and numbers come verbatim from canvas Home L (`src/data.ts`). The one new line is the invalid-paste copy, which is a proposal: "That isn't a Path of Building code or a supported link."
- **Fonts:** self-hosted woff2 from `site/_next/static/media`, inlined with Parcel `data-url:`. This works only in the Parcel bundle, not Vite dev. Cinzel is a trial behind a toggle, not the default.
- **Responsive:** container queries (`container-name: lp`, ≤760px is the phone layout), so a 390 frame inside the harness matches a real 390 viewport.
- **Motion:** gated by `prefers-reduced-motion: no-preference` and `[data-motion="on"]`.
- **The impeccable hook** flags gradient text. It is marked intentional in `mockups/landing-lab/.impeccable/config.json`, because the design system mandates it.

## 7. What's built (`mockups/landing-lab/`)
- Vite + React + TS + Tailwind + shadcn scaffold, from `web-artifacts-builder`'s `init-artifact.sh`.
- `src/data.ts`: all copy and numbers.
- `src/index.css`: @font-face for 4 fonts, radius-0 reset.
- `src/styles/landing.css`: 20 sections:
  - tokens and palette toggle
  - shell
  - plates `.pl-1/2/3`, `.framed`, `.well`
  - materials
  - buttons and chips
  - rail and readiness
  - hero, socket and states
  - seals, segments, trough
  - totals, cards, tools
  - backgrounds
  - P and Q skins, L flat overrides
  - motion keyframes
  - the `@container` phone rules
- `src/components/primitives.tsx`: `CountUp`, `Filigree`, `Etched`, `HexMark`, `Seal`/`SealTrio`, `Segments`, `Trough`, `ReadinessRing`, `MiniDial`, `ReliquaryRing`.
- `src/App.tsx`: a **temporary primitives sheet**, the step-1 gate. It gets replaced by Harness + Page.

**Build:**
```
cd mockups/landing-lab
pnpm install
bash <web-artifacts-builder skill dir>/scripts/bundle-artifact.sh   # → bundle.html (gitignored)
```

## 8. Verified rendered vs not
| Item | Status |
|---|---|
| Bundle builds (Parcel), single 476 KB HTML | ✅ verified |
| Primitives sheet at 1200px, DPR 1: zero console errors; EB Garamond, Inter and Geist Mono loaded | ✅ verified, screenshot `docs/landing-lab/primitives-sheet.png` |
| Plates L1/L2/L3 read as distinct levels; seals look bevelled and lit; segment meter and trough read clearly | ✅ looked at |
| `tsc` typecheck | ❌ not run cleanly: the scaffold's `tsconfig.app.json` uses the removed `baseUrl` option (TS5102). Parcel ignores this |
| Cinzel font in the bundle | ⚠️ not seen loaded on the sheet (only used under the `tf=cinzel` toggle, which isn't built yet) |
| Any page (O/P/Q/L), the phone layout, backgrounds, the paste socket state machine, motion, reduced motion, contrast, 44px targets, focus | ❌ not built, not rendered |

## 9. Open issues seen on the sheet
1. **A blue square outline** shows around the `ReadinessRing` and `ReliquaryRing` SVG boxes. The source is unknown: probably a Tailwind/shadcn base style or a default outline on an SVG wrapper. Inspect with computed styles and kill it.
2. **The `ReliquaryRing` needs a fixed size** (the plan says 236px); unsized, it fills its parent. The A and S pin labels sit inside the arc and should move outside or onto the bezel.
3. **The `ReadinessRing` reads small at 76px**: check it in the rail context before resizing.
4. **The CountUp number has no type style** on the sheet (expected, since the sheet has no `.n` context). Check it on the totals.
5. `tsconfig.app.json`: remove `baseUrl` (keep `paths`).

## 10. Next steps (plan v2, steps 2–7)
1. Fix issues 1, 2 and 5 above. Re-render the sheet to pass the gate: the seals and ring must look lit and engraved at 1×.
2. **Write `src/components/backgrounds.tsx`:**
   - Compass: SVG viewBox -500..500 with circles, 128 ticks, 32 rays, an 8-point star and NESW letters.
   - Embers: 22 deterministic motes using the CSS vars `--sz --c --o --d --dl --dx`.
   - Astrolabe: rings, ticks, roman numerals I–XII and a rete; `.bg-astro.spin svg`.
3. **Write `src/components/PasteSocket.tsx`:**
   - States: empty → typing → valid / invalid → parsing (about 1.4s, progress bar and steps) → success.
   - Success shows 44px mini seals, "Martial Artist, level 90: A, B, A.", "Physical hits kill you first." and an "Open the analysis" button.
   - Valid input: pobb.in, maxroll.gg, poe2db.tw, pastebin.com or rentry.co, or a base64-ish string of 40+ characters.
   - Accepts a forced-state prop.
4. **Write `src/components/Page.tsx`:**
   - Shared pieces: Rail (Lucide icons with square caps; P uses roman numerals), TopBar, TabBar, Hero, Totals, CharacterCard, UpNext, Tools, ReadySection.
   - The O, P, Q and L compositions per §5.
5. **Write `src/Harness.tsx`** and the new `App.tsx`:
   - A shadcn toolbar, with state in the URL hash:
     - `d` = o / p / q / l
     - `v` = desktop / phone / split / bare
     - `s` = auto / empty / typing / valid / invalid / parsing / success
     - `m` = on / off
     - `pal` = new / orig
     - `tf` = garamond / cinzel
   - A replay key. `v=bare` is for Playwright.
6. **Run Playwright on each direction at 1440 and 390:**
   - Full-page screenshots.
   - Motion frames at 0, 300, 900 and 1500 ms.
   - Reduced motion: `getAnimations()` is empty and count-ups show final values.
   - All 6 socket states.
   - Overflow: `scrollWidth <= innerWidth`.
   - Console errors.
   - A contrast walker (4.5:1, or 3:1 at 24px and up).
   - 44px targets.
   - Visible focus rings.
   - A state-machine test: a pobb.in URL reaches success; junk reaches invalid.
7. **Critique round 1:** score 1–5 on the six points plus the squint, scan, consistency, contrast, robustness and restraint checks. Fix, then run round 2. Present only when every point scores 4 or more.
8. **Present:**
   - 6 screenshots at DPR 2, the score table and a recommendation (best first, with the reason).
   - Ask yes or no: adopt the surface-ladder palette? Use Cinzel for the title?
   - Publish the bundle as a **private** claude.ai artifact (read the artifacts `guide` pages topic first).
9. After the user picks: port the winner to the canvas as **additive** artboards Home O/P/Q and Phone O/P/Q, using `x-import Poe2.Button/Input`. Touch no existing artboard or note.
10. Commit on `claude/exciting-turing-pnu900` and push to the existing draft PR. Never merge it or mark it ready.

## 11. Ready-to-paste first prompt for a fresh session
```
Continue the PoE2 Companion landing redesign. Read docs/HANDOFF.md on branch
claude/exciting-turing-pnu900 first; it is the source of truth (goal, references,
my comments, locked decisions, what's verified, open issues, next steps).

Start at "Next steps" step 1: fix the open issues on the primitives sheet and
re-render it, then build backgrounds, PasteSocket, Page (O/P/Q/L) and Harness in
mockups/landing-lab, bundle with the web-artifacts-builder script, and run the
Playwright checks. Render and look at every screenshot; critique against the six
points and iterate until each scores ≥4 before showing me.

Rules: draft PR only (push to the existing draft PR on this branch; never merge or
mark ready). Propose before any big palette swap. Keep copy verbatim from canvas
Home L. Load the repo skills ui-depth-and-wow, ui-design-critique-loop,
ui-type-and-space, site-ui-rules and site-verify-ship as each step needs them.
```
