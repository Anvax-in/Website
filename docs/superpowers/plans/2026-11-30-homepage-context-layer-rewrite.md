# Homepage Context-Layer Rewrite Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rewrite seven homepage sections (hero visual, problem, product, deployment/jurisdiction/pillars, stats, FAQ, final CTA) per the pasted spec, plus a site-wide "180 connectors" → "80+ connectors" sweep, on branch `context-layer-repositioning`.

**Architecture:** Mostly content/markup rewrites of existing section components, each independent. Two structural changes: (1) `DeploymentSection` + `JurisdictionSection` + `PillarsSection` are deleted and replaced by one new `CloudRulesSection`; (2) the hero's particle animation + search-screenshot mock are deleted and replaced by a new `HeroChatDemo` client component built on the existing shared `ChatWindowMock`.

**Tech Stack:** Next.js 15 App Router, React 18, CSS Modules, TypeScript. No test framework exists in this repo (confirmed: no jest/vitest/playwright configs, no `*.test.*` files). Verification is `npx tsc --noEmit` (strict — `noUnusedLocals`/`noUnusedParameters` are on, so stray imports/dead code fail it) + `npm run build` + manual visual check, per `CLAUDE.md`. Each task below substitutes a `tsc --noEmit` pass for the usual "run the test" step; the final task adds the build + visual check.

**Spec:** the pasted spec in the conversation (not a separate file — reproduced faithfully across the tasks below; where the spec left a detail open, the exact copy/decision chosen is pinned in that task so there's nothing left to invent).

**Working directory:** `/Users/yogesh/Desktop/anvax-website/.worktrees/context-layer-repositioning` (git worktree, branch `context-layer-repositioning`). Run every command from here, not the main repo root.

## Global Constraints

- Tokens only, no raw hex/rgb/px colour in any `*.module.css` — reuse existing tokens from `src/styles/tokens.css`; none of this work needs a new token.
- Square corners — `border-radius` stays `0` except circles (`50%`) and pills (`var(--radius-pill)`). (The one exception already on this branch is `PlatformDiagram.module.css`, which is out of scope for this plan — leave it untouched.)
- No new npm dependencies.
- Leave unchanged: the hero `<h1>`/subhead copy itself (already edited earlier on this branch), the `PlatformDiagram` section, `ConnectorsSection`'s layout/structure (only its "180" text changes), `Nav`, `Footer`.
- Don't commit anything until asked — this matches the house convention on this branch so far.

## Review Focus

- **`CtaSection`'s default props are also used by `/pricing`.** Pricing overrides `title`/`body`/`primary` but *not* `secondary` — changing the component's default `secondary` would silently change pricing's CTA too. The spec's new `secondary` ("Request the security pack" → `/security`) is byte-identical to the current default, so there is no actual change here, but Task 7 must verify this rather than assume it.
- **`ConnectorsSection`'s "+N more" chip is a hardcoded string, not computed from array length.** Changing the headline "180" to "80" without also changing `+ 158 more` to `+ 58 more` leaves `22 shown + 158 more = 180` on screen next to text that now says "80 connectors" — an internally inconsistent page. Task 2 must change both numbers together.
- **`HeroChatDemo`'s auto-cycle timer must respect `prefers-reduced-motion` and must not leak.** `StatsSection.tsx:28` is the only existing precedent in this codebase (`window.matchMedia('(prefers-reduced-motion: reduce)').matches`); nothing else here currently guards motion. Task 8 must not start the `setInterval` at all when reduced motion is requested, and must clear it on unmount and whenever a user click resets it (no stacked intervals).
- **Deleting `DeploymentSection`/`JurisdictionSection`/`PillarsSection` must not leave orphaned imports.** `tsconfig.json` has `noUnusedLocals: true`, so a stale import in `page.tsx` fails `tsc --noEmit` — this is good, it makes the "test" for this task self-enforcing, but Task 5's steps must actually run `tsc` to catch it rather than eyeballing the diff.
- **The spec's "Ask" card says it "links to the Search and Chat pages" (plural) — two destinations, one card.** This is pinned in Task 4 as two small inline links ("Search" → `/platform/search`, "Chat" → `/platform/chat`) rather than left for the implementer to invent a one-link compromise that silently drops a destination the spec asked for.

---

## Task 1: Browser title

**Files:**
- Modify: `src/app/page.tsx:14,16`

**Interfaces:** none (leaf change, no other task depends on it).

- [ ] **Step 1: Change the title strings**

In `src/app/page.tsx`:
- Line 14: `ogImageUrl` currently interpolates the literal string `'Governed AI Workspace'` — change it to `'The context layer for business AI'` so the OG image text matches the new title.
- Line 16 area, `metadata.title`: change `'Anvax | Governed AI Workspace'` to `'Anvax: the context layer for business AI'`.
- Also update `metadata.openGraph.title` and `metadata.twitter.title` (same object, a few lines down) to the same new string, for consistency — they currently duplicate the old title.

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "Update homepage title to match context-layer positioning"
```

---

## Task 2: Stats numbers + site-wide "180 connectors" → "80+"

**Files:**
- Modify: `src/components/sections/StatsSection.tsx:8`
- Modify: `src/components/sections/ConnectorsSection.tsx:33,56`
- Modify: `src/app/security/SecurityClient.tsx:130`
- Modify: `src/app/integrations/page.tsx:6-8`
- Modify: `src/app/integrations/IntegrationsClient.tsx:51`

**Interfaces:** none (all independent text edits; no shared state).

- [ ] **Step 1: `StatsSection.tsx`**

Change the second entry of the `stats` array (line 8) from `{ value: '180+', label: 'Enterprise connectors in the catalogue' }` to `{ value: '80+', label: 'Enterprise connectors in the catalogue' }`. Leave the other three entries and the label text as-is — they already match the spec's wording.

- [ ] **Step 2: `ConnectorsSection.tsx`**

- Line 33: `Browse all 180 connectors` → `Browse all 80 connectors`.
- Line 56: `+ 158 more` → `+ 58 more` (the `featured` array has 6 logos + the `more` array has 16 chips = 22 shown; 22 + 58 = 80, matching the new total). Leave the `featured`/`more` arrays themselves and the section's layout untouched — only these two numbers change.

- [ ] **Step 3: `SecurityClient.tsx:130`**

Change `sub: '180+ enterprise sources'` to `sub: '80+ enterprise sources'`.

- [ ] **Step 4: `integrations/page.tsx:6-8`**

In the `metadata` object, change `description`, `openGraph.description`, and `twitter.description` — each currently reads `"Connect 180+ business systems..."` — to `"Connect 80+ business systems..."` (keep the rest of each sentence as-is).

- [ ] **Step 5: `IntegrationsClient.tsx:51`**

Change `lede="60 of the 180+ systems Anvax connects to, shown here. ..."` to `lede="60 of the 80+ systems Anvax connects to, shown here. ..."` (keep the rest of the string). If the actual integrations grid on that page shows more than 80 logos today, flag it rather than silently leaving a "60 of 80" claim that undercounts what's on screen — check the logo count rendered on that page before finalizing this string.

- [ ] **Step 6: Confirm no other "180" survived**

Run: `grep -rn "180" src/app src/components --include="*.tsx" --include="*.ts"`
Expected: no remaining hits that reference the connector count (the only acceptable survivors are unrelated numbers, e.g. a literal animation-duration constant — inspect any hit before accepting it).

- [ ] **Step 7: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 8: Commit**

```bash
git add src/components/sections/StatsSection.tsx src/components/sections/ConnectorsSection.tsx src/app/security/SecurityClient.tsx src/app/integrations/page.tsx src/app/integrations/IntegrationsClient.tsx
git commit -m "Update connector count from 180+ to 80+ site-wide"
```

---

## Task 3: Rewrite "The problem" section

**Files:**
- Modify: `src/components/sections/ProblemSection.tsx` (full rewrite of the `problems` array and the headline/subhead JSX, lines 3-20 and the `<h2>`/lede markup)
- Modify: `src/components/sections/ProblemSection.module.css:42-46,81-89` (`.cards` grid)

**Interfaces:** none.

- [ ] **Step 1: Replace the `problems` array (currently 4 items, lines 3-20) with exactly these 3:**

```ts
const problems = [
  { title: 'Knowledge in silos', body: "Spread across dozens of systems, with no single place that knows what's true." },
  { title: 'AI without context', body: 'Every tool answers from its own training, so you get generic or wrong answers about your business.' },
  { title: 'No record', body: 'No trail of what any AI tool saw, said, or did with your data.' },
]
```

- [ ] **Step 2: Replace headline and subhead JSX**

Keep the eyebrow (`"The problem"`) unchanged. Replace the `<h2>` text with `Your knowledge is in silos. Your AI has no context.` and the subhead `<p>` (the `lede`) with `Your people use several AI tools, and each one sees a different slice of the business, or none of it.`

- [ ] **Step 3: Update the CSS grid for 3 cards**

In `ProblemSection.module.css`, change `.cards` (line 42) from `grid-template-columns: repeat(4, minmax(0, 1fr))` to `repeat(3, minmax(0, 1fr))`. In the `@media (max-width: 600px)` block (line ~81) change the 2-column rule to `repeat(3, minmax(0, 1fr))` is too cramped for 3 cards at 600px — use a single column there instead (delete the 2-column rule, let the existing `@media (max-width: 480px) { .cards { grid-template-columns: 1fr } }` cover both breakpoints, or set both breakpoints to `1fr` directly — either is fine, the requirement is just "all 3 cards fit legibly in one column below 600px, in a single row above it").

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.
Then visually confirm at 1440px (3 cards in a row) and 600px (stacked, legible) per the Task 9 screenshot method — can be deferred to Task 9's full pass if doing these tasks back-to-back in one sitting.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/ProblemSection.tsx src/components/sections/ProblemSection.module.css
git commit -m "Rewrite problem section around silos and missing AI context"
```

---

## Task 4: Replace "One workspace..." with Ask / Delegate / Connect any AI

**Files:**
- Modify: `src/components/sections/ProductSection.tsx` (delete the entire current body — the `SearchMock`, `ChatMock`, `AgentsMock` functions and the three alternating copy/mock rows — and replace with a 3-card grid; keep the file name and default export name unchanged since `page.tsx` imports it by that name)
- Modify: `src/components/sections/ProductSection.module.css` (delete the mock-specific rules that only supported the deleted markup; add a simple 3-card grid, modelled on `ProblemSection.module.css`'s `.cards`/`.card` pattern)

**Interfaces:**
- Produces: `ProductSection` keeps its existing default export signature (`export default function ProductSection()`, no props) — `page.tsx:5` imports it unchanged, no edit needed there for this task.

- [ ] **Step 1: Replace the component body**

Delete everything in `ProductSection.tsx` except the file's import of its own CSS module. Replace with a `cards` data array and a render matching `ProblemSection`'s card-grid shape (eyebrow + `<h2>` + lede + 3-card grid), using exactly:

```ts
const cards = [
  {
    title: 'Ask',
    body: 'Search and chat with cited answers, grounded in your own systems.',
    links: [{ label: 'Search', href: '/platform/search' }, { label: 'Chat', href: '/platform/chat' }],
  },
  {
    title: 'Delegate',
    body: 'Agents that do recurring work under policy, with the same guardrails as everything else.',
    links: [{ label: 'Agents', href: '/platform/agents' }],
  },
  {
    title: 'Connect any AI',
    body: 'Your context inside Copilot, ChatGPT and Claude, through MCP.',
    links: [{ label: 'Integrations', href: '/integrations' }],
  },
]
```

Headline: `One workspace. Ask, delegate, connect.` Keep whatever eyebrow text the section currently uses if it still reads sensibly standalone (e.g. "Product" or similar — check the current file for it before deciding whether to keep or drop; the spec doesn't mention the eyebrow, so a reasonable choice is fine as long as it's short and not left as "TBD").

Each card renders its `title`, `body`, then its `links` as a small row of inline text links (reuse the arrow-chevron SVG pattern already used elsewhere in this file, e.g. `ConnectorsSection.tsx`'s `browseLink` arrow icon, for visual consistency — a fresh inline `<svg>` copy is fine, this codebase doesn't share one).

- [ ] **Step 2: Clean up the CSS module**

In `ProductSection.module.css`, delete every rule that only existed to style the removed `SearchMock`/`ChatMock`/`AgentsMock` markup (the mock panels, not `.mockPanel`/`.sources`/`.tags`/etc. — those live in the *shared* `ChatWindowMock.module.css` and must not be touched). Add a `.cards`/`.card` grid matching `ProblemSection.module.css`'s pattern (3 columns desktop, 1 column ≤600px) plus a small `.links`/`.link` style for the inline link row.

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors (this also confirms nothing else in the codebase imported `SearchMock`/`ChatMock`/`AgentsMock` — they were local to this file per the earlier research, but `noUnusedLocals` plus a clean build is the actual proof).

Run: `grep -rn "SearchMock\|ChatMock\|AgentsMock" src/`
Expected: no hits outside this task's own deleted code (i.e., zero hits at all).

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/ProductSection.tsx src/components/sections/ProductSection.module.css
git commit -m "Replace workspace feature mocks with Ask/Delegate/Connect any AI cards"
```

---

## Task 5: Merge Deployment + Jurisdiction + Pillars into "Your cloud, your rules"

**Files:**
- Create: `src/components/sections/CloudRulesSection.tsx`
- Create: `src/components/sections/CloudRulesSection.module.css`
- Modify: `src/components/ui/ComplianceBadgeWall.tsx` (add an `oneLine?: boolean` prop)
- Modify: `src/components/ui/ComplianceBadgeWall.module.css` (add a one-line modifier class)
- Delete: `src/components/sections/DeploymentSection.tsx`, `DeploymentSection.module.css`
- Delete: `src/components/sections/JurisdictionSection.tsx`, `JurisdictionSection.module.css`
- Delete: `src/components/sections/PillarsSection.tsx`, `PillarsSection.module.css`
- Modify: `src/app/page.tsx` (swap the three old imports/renders for one `CloudRulesSection`)

**Interfaces:**
- Consumes: `ComplianceBadgeWall` (existing, `src/components/ui/ComplianceBadgeWall.tsx`) — after this task's prop addition, call it as `<ComplianceBadgeWall oneLine />` from `CloudRulesSection`; its other existing caller (`SecurityClient.tsx`) keeps calling it with no props, unaffected since `oneLine` defaults to `false`.
- Produces: `export default function CloudRulesSection()` (no props) for `page.tsx` to import and render in place of the three deleted sections.

- [ ] **Step 1: Add the `oneLine` prop to `ComplianceBadgeWall`**

In `ComplianceBadgeWall.tsx`, add `{ oneLine = false }: { oneLine?: boolean } = {}` as the function's param, and render the root `<div>`'s className as `` `${styles.badgeGrid} ${oneLine ? styles.oneLine : ''}` ``. In `ComplianceBadgeWall.module.css`, add:

```css
.oneLine {
  grid-template-columns: repeat(5, 1fr);
}
```

(5 columns because `frameworks` has exactly 5 entries today — this is deliberately a literal count, not computed, matching the existing array.) Leave the existing `.badgeGrid` (3-col) and its `@media (max-width: 680px)` 2-col rule untouched — `SecurityClient.tsx`'s usage must render exactly as it does today.

- [ ] **Step 2: Write `CloudRulesSection.tsx`**

```ts
const tiers = [
  { kicker: 'Fastest to deploy', title: 'Shared cloud', body: 'Fully managed by Anvax in your region, data isolated to your environment.' },
  { kicker: 'Your cloud. Your control.', title: 'Sovereign / private cloud', body: 'Deployed into your own AWS, Azure or GCP, or an approved sovereign provider.' },
  { kicker: 'Runs entirely inside your facility', title: 'On-prem / air-gapped', body: 'Runs entirely inside your facility, with no dependency on Anvax-hosted services.' },
]

const bullets = [
  'Permissions inherited from every source.',
  'PII redacted before any model sees it.',
  'Policy guardrails on every answer.',
  'Every query logged.',
]
```

Render: eyebrow `"Your infrastructure"`, `<h2>Your cloud, your rules.</h2>`, lede `"Capability doesn't degrade as you move down the tiers."`, a 3-column row of `tiers` (reuse `DeploymentSection`'s existing `icon` SVGs for each tier — copy them over from the file before deleting it, matched by `title`), a 4-item bullet list (plain list, not cards — simplest legible presentation, e.g. an icon or checkmark + text per line, consistent with `--positive`/tick patterns already used in `PlatformDiagram.module.css` if a visual marker is wanted, or plain text bullets if not — either is fine, the four strings above are the fixed requirement, not their exact visual treatment), then `<ComplianceBadgeWall oneLine />` below that. Do **not** include "immutable audit chain" or "four structural moats" anywhere in this file — those phrases must not survive from the deleted `PillarsSection`.

- [ ] **Step 3: Write `CloudRulesSection.module.css`**

Base the `.section`/`.inner`/`.head`/`.eyebrow`/`.h2`/`.lede` rules on `DeploymentSection.module.css`'s existing equivalents (copy and adapt before deleting that file) so the section's outer rhythm matches its homepage neighbors. Add a `.tiers` 3-column grid (collapsing to 1 column ≤600px, matching the pattern used elsewhere on this page) and a `.bullets` list style.

- [ ] **Step 4: Delete the three old files and update `page.tsx`**

Delete `DeploymentSection.tsx`/`.module.css`, `JurisdictionSection.tsx`/`.module.css`, `PillarsSection.tsx`/`.module.css` (confirmed via grep in the research pass: no other file imports any of the three). In `src/app/page.tsx`, remove the three corresponding imports and `<DeploymentSection />`/`<JurisdictionSection />`/`<PillarsSection />` renders, replacing them with a single `import CloudRulesSection from '@/components/sections/CloudRulesSection'` and `<CloudRulesSection />` at the same position in the render order (where `<DeploymentSection />` currently sits — i.e., right before where `<JurisdictionSection />` was, so `<PillarsSection />`'s old slot is simply gone).

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit`
Expected: no errors — this is the step that actually proves no orphaned import survived in `page.tsx` (per the Review Focus item above).

Run: `grep -rn "immutable audit chain\|four structural moats" src/`
Expected: no hits.

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/CloudRulesSection.tsx src/components/sections/CloudRulesSection.module.css src/components/ui/ComplianceBadgeWall.tsx src/components/ui/ComplianceBadgeWall.module.css src/app/page.tsx
git rm src/components/sections/DeploymentSection.tsx src/components/sections/DeploymentSection.module.css src/components/sections/JurisdictionSection.tsx src/components/sections/JurisdictionSection.module.css src/components/sections/PillarsSection.tsx src/components/sections/PillarsSection.module.css
git commit -m "Merge deployment, jurisdiction and pillars sections into Your cloud, your rules"
```

---

## Task 6: Rewrite the homepage FAQ

**Files:**
- Modify: `src/components/sections/FAQSection.tsx:4-25` (the `faqs` array only — `faqJsonLd` and the render are derived automatically and need no edit)

**Interfaces:** none — confirmed in research that FAQ content is per-page (`IndustryFaq` is only the shared presentational accordion), so this cannot affect `/pricing` or `/trust`.

- [ ] **Step 1: Replace the `faqs` array with exactly these 4 entries, in this order:**

```ts
const faqs = [
  {
    q: 'Do we have to replace Copilot or ChatGPT?',
    a: "No. Anvax gives the tools you already use the context they're missing.",
  },
  {
    q: 'Where does our data go?',
    a: 'In your tenancy. Documents, embeddings, and inference traces are written to storage you own, in the region you choose. Anvax has no shared data plane and no cross-tenant index.',
  },
  {
    q: 'Which models can we use?',
    a: 'Open-weight models self-hosted alongside the workspace, or your own commercial gateway if you already hold that contract. Model access is gated per role.',
  },
  {
    q: 'How long does a pilot take?',
    a: 'One team and one workflow, live in a few weeks.',
  },
]
```

(The data/models answers are carried over verbatim from the current Q1/Q2 — only their questions were shortened. The other two answers are the spec's own exact wording.)

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/sections/FAQSection.tsx
git commit -m "Rewrite homepage FAQ to four context-layer questions"
```

---

## Task 7: Final CTA copy

**Files:**
- Modify: `src/components/sections/CtaSection.tsx:16-19` (the default props only)

**Interfaces:** none — `secondary` default is unchanged (verified identical to spec), `/pricing`'s own call (`page.tsx` under `src/app/pricing/`) overrides `title`/`body`/`primary` already and is unaffected by this task.

- [ ] **Step 1: Change two of the four defaults**

```ts
title = 'Give your AI the context it\'s missing.',
body = 'We will run the demo on your corpus, in your tenancy, with the audit trail switched on. Forty-five minutes.',
primary = { label: 'Book a 20-minute walkthrough', href: '/contact' },
secondary = { label: 'Request the security pack', href: '/security' },
```

(`body` and `secondary` are unchanged from today — listed in full here only so the diff is unambiguous. If `body`'s current wording about "the demo" reads oddly next to the new "walkthrough" button label, a light edit is reasonable, e.g. swap "the demo" → "the walkthrough" — not specified by the spec, use judgement, but don't leave it contradicting the button text.)

- [ ] **Step 2: Confirm `/pricing` is unaffected**

Read `src/app/pricing/page.tsx`'s `<CtaSection .../>` call and confirm it still passes its own `title`, `body`, and `primary` (it does, per the research pass) — if so, no edit needed there. If it does *not* override all three, stop and flag it rather than assuming.

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/CtaSection.tsx
git commit -m "Update final CTA to context-layer messaging"
```

---

## Task 8: Hero chat demo (replaces particle animation + search screenshot)

**Files:**
- Create: `src/components/hero/HeroChatDemo.tsx`
- Create: `src/components/hero/HeroChatDemo.module.css`
- Modify: `src/components/sections/HeroSection.tsx` (delete lines 1-76's `navItems`/`connectors`/`results` data arrays and the `import SilkFlock`; delete the `.mockWrap` block, lines 112-230; replace the `.animSlot` block, lines 107-109, with the new component)
- Modify: `src/components/sections/HeroSection.module.css` (delete `.mockWrap` through `.mockFade`, lines 138-504, and their references inside the two responsive blocks at lines ~515-564; rename/repurpose `.animSlot`/`.anim`, lines 34-44, into a slot sized for the chat demo instead of `SilkFlock`)
- Modify: `src/components/ui/ChatWindowMock.module.css` (add a `prefers-reduced-motion` guard on the `.crBubble`/`.crPill`/`.crStep`/`.crAnswer` reveal animations — a shared, backward-compatible fix; the industries pages that also use `ChatWindowMock` benefit too, nothing regresses since it only changes behavior under that media query)

**Interfaces:**
- Consumes: `ChatWindowMock` (existing, `src/components/ui/ChatWindowMock.tsx`), called as `<ChatWindowMock label={...} question={...} answer={...} sources={...} key={prompt.chip} />` — the `key` prop forces a remount on every prompt change, which re-triggers `ChatWindowMock`'s own `IntersectionObserver`-driven `.playing` class, replaying its reveal animation per prompt (confirmed: the hero is above the fold at load, so the observer's `threshold: 0.2` fires immediately on (re)mount).
- Produces: `export default function HeroChatDemo()` (no props) for `HeroSection.tsx` to import and render inside the slot that replaces `.animSlot`.

- [ ] **Step 1: Write the prompt data and cycling logic in `HeroChatDemo.tsx`**

```ts
'use client'
interface Prompt { chip: string; question: string; answer: string[]; sources: { n: number; title: string; system: string }[] }

const PROMPTS: Prompt[] = [
  {
    chip: 'Sales',
    question: 'What did we agree in our last enterprise renewal?',
    answer: [
      "The current renewal is a 3-year term with volume-based pricing, locked at last year's rate for the first 12 months.",
      'Support SLA was upgraded to priority tier at no additional cost, and renewal auto-notice is set 90 days out.',
    ],
    sources: [
      { n: 1, title: 'Renewal opportunity', system: 'Salesforce' },
      { n: 2, title: 'Negotiation email thread', system: 'Gmail' },
      { n: 3, title: 'Signed order form', system: 'PDF' },
    ],
  },
  {
    chip: 'Ops',
    question: 'Why did dispatch slip last week?',
    answer: [
      "Dispatch slipped because a routing change wasn't reflected in the tracker until two days after it went live.",
      'Three orders were held for manual confirmation while the new route was validated.',
    ],
    sources: [
      { n: 1, title: 'Order record', system: 'ERP' },
      { n: 2, title: 'Dispatch thread', system: 'Slack' },
      { n: 3, title: 'Delivery tracker', system: 'Excel' },
    ],
  },
  {
    chip: 'People',
    question: "What's our travel policy for client visits?",
    answer: [
      'Client-visit travel requires manager approval above economy class and must be booked through the approved travel partner.',
      'Same-day return is expected within a 150km radius unless the client meeting runs past 6pm.',
    ],
    sources: [
      { n: 1, title: 'Travel & expense policy', system: 'SharePoint' },
      { n: 2, title: 'Approved grade and route', system: 'Workday' },
    ],
  },
]
```

No real or fictional company names appear anywhere above — confirmed, this is a hard spec requirement.

- [ ] **Step 2: Implement the component**

`export default function HeroChatDemo()`:
- `const [active, setActive] = useState(0)`.
- One `useEffect` that, unless `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`, starts a `setInterval` (e.g. 7000ms) advancing `active` to `(active + 1) % PROMPTS.length`; clears the interval on unmount. (Use a ref or the functional form of `setActive` so the effect doesn't need `active` in its dependency array and doesn't restart the interval on every tick.)
- A click handler on each chip button that calls `setActive(i)`; because the interval reads `active` via the functional updater rather than closing over it, a click simply changes which prompt is current without needing to manually reset a timer — the next scheduled tick continues advancing from the new position. (If implemented with a plain closure instead, explicitly clear and restart the interval in the click handler so clicking doesn't still jump away after a stale delay — either approach is acceptable as long as there is no doubled/stacked interval.)
- Render: a row of 3 chip `<button>`s (label = `PROMPTS[i].chip`, active one visually marked), then a row containing `<ChatWindowMock key={PROMPTS[active].chip} label="Anvax · workspace chat" question={PROMPTS[active].question} answer={PROMPTS[active].answer} sources={PROMPTS[active].sources} />` beside a small side panel.
- The side panel: a `<div>` titled `This answer` containing exactly the text `Permissions checked · 1 identifier redacted · logged` (static, same for all three prompts — this is the spec's exact content, not per-prompt data).

- [ ] **Step 3: Write `HeroChatDemo.module.css`**

Chip row: small pill buttons (`var(--radius-pill)`), active state using existing token colors (e.g. `var(--blue-600)` background + `var(--paper)` text for active, `var(--border)` outline for inactive — match the project's existing chip/pill conventions, don't invent new colors). Chat + side-panel row: flex, chat column `flex: 1 1 360px`, side panel `flex: 0 0 180px` (or similar — the only hard requirement is the chat window reads as the primary element and the panel as a clearly secondary small aside), `flex-wrap: wrap` so the panel drops below the chat window if the container gets too narrow before the hero's own mobile breakpoint kicks in.

- [ ] **Step 4: Add the `prefers-reduced-motion` guard to `ChatWindowMock.module.css`**

After the existing `.playing .crBubble, ...` rule block (around line 230-233), add:

```css
@media (prefers-reduced-motion: reduce) {
  .crBubble, .crPill, .crStep, .crAnswer { animation: none !important; opacity: 1 !important; }
}
```

(Matches the pattern already used in `PlatformDiagram.module.css`'s own reduced-motion block.)

- [ ] **Step 5: Wire it into `HeroSection.tsx`**

Delete the `navItems`, `connectors`, and `results` arrays (lines 4-76) and the `import SilkFlock from '@/components/hero/SilkFlock'` line — nothing else in the file uses them once the mock markup below is gone. Delete the entire `{/* ── Product mock ── */}` block (lines 112-230). Replace:

```tsx
<div className={styles.animSlot}>
  <SilkFlock className={styles.anim} />
</div>
```

with:

```tsx
<div className={styles.demoSlot}>
  <HeroChatDemo />
</div>
```

and add `import HeroChatDemo from '@/components/hero/HeroChatDemo'` at the top. Do not delete `SilkFlock.tsx`/`silk-flock.ts` themselves in this task unless a grep confirms nothing else imports them — check with `grep -rn "SilkFlock" src/` before removing the files; if something else still renders it, leave the files in place and only stop using it here.

- [ ] **Step 6: Update `HeroSection.module.css`**

- Delete `.mockWrap` through `.mockFade` (lines 138-504) in full.
- Rename `.animSlot` → `.demoSlot` and `.anim` → drop (no longer needed, `HeroChatDemo` sizes itself) — `.demoSlot` keeps the same desktop rules as old `.animSlot` (`flex: 1 1 auto; min-width: 0; display: flex; justify-content: center; align-items: center`) but give its child a sensible max-width (e.g. `width: 100%; max-width: 560px` on `.demoSlot`'s direct child, or set it directly on `HeroChatDemo.module.css`'s own root class — either file is fine, pick one so it isn't set in both).
- In the `@media (max-width: 760px)` block: remove the now-dead `.mockGrid`/`.mockRight`/`.mockWrap`/`.mockFade` rules; keep `.top { flex-direction: column; ... }` and `.copy { max-width: none; flex: none; }` (these are what makes the demo stack below the hero text on mobile — confirmed already-correct DOM order, `.copy` before `.demoSlot/.animSlot` inside `.top`); change `.animSlot { flex: none; }` / `.anim { max-width: 360px; margin: 24px auto 0; }` to the equivalent `.demoSlot` rule.
- In the `@media (max-width: 520px)` block: remove the now-dead `.mockGrid`/`.mockSidebar`/`.mockWrap` rules (nothing of theirs survives at this breakpoint either).

- [ ] **Step 7: Verify**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `grep -rn "mockWrap\|mockGrid\|mockRight\|mockSidebar\|mockFade\|SilkFlock" src/components/sections/HeroSection.tsx src/components/sections/HeroSection.module.css`
Expected: no hits (confirms the old mock is fully gone, not just visually hidden).

- [ ] **Step 8: Commit**

```bash
git add src/components/hero/HeroChatDemo.tsx src/components/hero/HeroChatDemo.module.css src/components/sections/HeroSection.tsx src/components/sections/HeroSection.module.css src/components/ui/ChatWindowMock.module.css
git commit -m "Replace hero particle animation and search mock with chat demo"
```

---

## Task 9: Full build + visual verification

**Files:** none (verification only).

- [ ] **Step 1: Type check**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 2: Build**

Run: `npm run build`
Expected: build succeeds, no new warnings beyond the pre-existing blog meta-description ones already present on this branch.

- [ ] **Step 3: Start the dev server and screenshot at 1440 and 600**

```bash
lsof -ti:3000 -sTCP:LISTEN | xargs -r kill 2>/dev/null
npm run dev &
for i in $(seq 1 40); do curl -sf http://localhost:3000 >/dev/null && echo READY && break; sleep 1; done
```

Use a headless-Chromium screenshot (Playwright, as already set up earlier in this session at `/tmp/pwshot`) at both widths, covering: hero (chat demo cycles, chips clickable, no broken images, stacks below hero text at 600px), problem section (3 cards), product section (Ask/Delegate/Connect any AI, all links present), the new `CloudRulesSection` (3 tiers in a row, 4 bullets, badges in one line at 1440px — allowed to wrap at 600px), stats row (80+ / 4.2M / 9 / 0), connectors section ("80 connectors" text, "+ 58 more" chip), FAQ (4 questions), final CTA (new title + "Book a 20-minute walkthrough" button). Check `console --errors` / browser console for any runtime errors, and confirm no broken `<img>`s.

- [ ] **Step 4: Stop the dev server**

```bash
lsof -ti:3000 -sTCP:LISTEN | xargs -r kill 2>/dev/null
```

- [ ] **Step 5: Report**

List what changed per the original 8 spec items, in the same format as the summary given after the earlier `PlatformDiagram` install on this branch (what was built, any spec ambiguities that required a judgement call and what was chosen, anything deferred or flagged).
