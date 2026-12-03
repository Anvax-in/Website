# Context Layer Repositioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the Anvax site around "the context layer for business AI" — new homepage hero, a repositioned `/platform` page with a layered architecture diagram, a merged `/security` page (replacing `/deployment` + `/trust`), a new `/integrations` page, updated nav/footer/sitemap, and eight pages' meta tags — without touching industry pages, compare pages, the Search/Chat/Agents/Governance sub-pages' own content, certification badges, homepage stats, or model wording.

**Architecture:** Next.js App Router, one route per page, CSS Modules co-located with each route (matching the existing `/trust` and `/deployment` pattern), tokens-only styling. Two routes are deleted (`/deployment`, `/trust`) and replaced by 301s to a new merged `/security` route. A new `/integrations` route is added. A shared connector-logo list is extracted so `/platform` and `/integrations` don't duplicate a 70-entry array.

**Tech Stack:** Next.js 15 App Router, React 18, CSS Modules, TypeScript, `next/image`, `next/link`. No new npm dependencies.

**Spec:** the user's pasted brief (branch `context-layer-repositioning`, repositioning around "the context layer for business AI") — reproduced in full in the conversation that produced this plan; there is no separate spec file on disk.

## Global Constraints

- American English, plain and specific, sentence-case headings, in every piece of new or rewritten copy.
- Never use: brain, second brain, enterprise clone, IQ, System of Context, context graph, context warehouse, enterprise context platform. Never mention Onyx. (Verified: none of these currently appear anywhere in `src/`.)
- No raw hex/rgb colour values in new CSS — use `tokens.css` variables. `--radius-*` stays `0` (square corners); do not add `border-radius` to new components.
- No new npm dependencies.
- Do not touch: industry pages (`src/app/industries/**` content), the four `/compare` pages' content (`src/content/compare/*.ts`, `src/app/compare/[slug]/page.tsx` body), the Search/Chat/Agents/Governance sub-page content (`src/app/platform/{search,chat,agents,governance}/page.tsx`), `ComplianceBadgeWall`, homepage stats (`StatsSection`), or any model-name wording.
- Homepage: only `HeroSection.tsx`'s headline, subhead, and primary-button label change. Its secondary button ("Take the product tour" → `/platform`) and tagline stay as-is. Every other homepage section (`StatsSection`, `ProblemSection`, `ProductSection`, `ConnectorsSection`, `DeploymentSection`, `JurisdictionSection`, `PillarsSection`, `FAQSection`, `CtaSection`) keeps its copy; only `href`s that point at `/deployment` or `/trust` are retargeted to `/security`.
- Existing logo images already on disk are reused, not recreated: `/compare/copilot-logo.png`, `/compare/chatgpt-logo.png`, `/compare/claude-logo.png` for Copilot/ChatGPT/Claude.
- `ArchDiagram.tsx` and `ComplianceStrip.tsx` (under `src/components/sections/`) are not imported by any route today (confirmed via repo-wide grep) — they are dead code and out of scope; leave their stale `/trust` links alone.

## Decisions made while turning the spec into tasks (flag if wrong)

- **Nav order:** the spec lists "Product, Integrations, Security, Pricing, Blog, Company, Book a demo" but doesn't mention the existing "Industries" mega-menu or the "Sign in" button. Decision: keep both exactly where they are today (Industries mega-menu stays between Product and the new Integrations link; Sign in stays next to Book a demo). Only the flat link list changes shape/order/labels.
- **Company label:** the spec's nav list says "Company", not the current label "Why Anvax". Decision: rename that nav link's label to "Company" (href stays `/company`).
- **`/security` page composition:** "merge the content of /deployment and /trust ... as they currently appear" is read as: keep every existing section from both pages (Trust's hero, glance stats, six controls, three questions, certifications, six-checkpoint pipeline, AI controls, engineering stats, FAQ, downloads, CTA; Deployment's three tier cards and same-product diagram), in that combined order, with only the jurisdictions/residency part condensed to one line as the spec explicitly requires. One hero is kept (Trust's, since `/security` is conceptually the security page), Deployment's separate hero is dropped to avoid two hero bands back to back.
- **`/platform` repositioning scope:** "reposition the copy around the context layer" is implemented as a rewritten hero + a new diagram section covering Connect → Understand → Serve. The existing capabilities grid, moats grid, and connector wall sections keep their current copy (not mentioned as needing a rewrite, and they already satisfy "make sure /platform links to each [sub-page]").

## Review Focus

- A reader who lands on `/deployment` or `/trust` from an old bookmark, search result, or external backlink must land on a working `/security` page, not a 404 — covered by Task 3's redirect test.
- Clicking "Integrations" in the nav, and every retargeted `/deployment`/`/trust` link across the site (privacy, docs, governance, industries CTA, compare CTA, pricing CTA, footer, Jurisdiction section), must resolve to a real page, not a dead link — covered by Task 6's link-audit step.
- The sitemap must not list a 301'd URL (`/deployment`, `/trust`) alongside its destination (`/security`), which would read as a duplicate-content signal to search engines — covered by Task 3.
- The new `/platform` diagram and `/integrations` logo sections must render with real `next/image` sources that exist on disk (not placeholders) — covered by Tasks 2 and 5, which reuse already-verified file paths.
- `npx tsc --noEmit` and `npm run build` must both still pass after deleting `/deployment` and `/trust` and retargeting their internal links — covered by Task 7.

---

### Task 1: Homepage hero copy

**Files:**
- Modify: `src/components/sections/HeroSection.tsx:87-100`

**Interfaces:** none (leaf component, no new props).

- [ ] **Step 1:** Replace the `<h1>` content (lines 87-89) with:
  ```tsx
  <h1 className={styles.h1}>
    The context layer for business AI.
  </h1>
  ```
  (Drop the `<br />`/`<span className={styles.h1Line}>` split used for the old two-line headline — the new headline is one sentence. If `styles.h1Line` becomes unused as a result, leave the CSS rule in place; do not touch `HeroSection.module.css`.)
- [ ] **Step 2:** Replace the `<p className={styles.lede}>` text (line 90-92) with: `Your teams use Copilot, ChatGPT and Claude. None of them know your business. Anvax connects your systems and gives every AI tool the right answer with sources, under your rules, inside your cloud.`
- [ ] **Step 3:** Replace the primary button's visible text (line 94-96) — change `Book a demo` to `Book a 20-minute walkthrough`, keep `href="/contact"` and the arrow span unchanged.
- [ ] **Step 4:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 5:** Run `npm run dev`, open `localhost:3000`, confirm the hero reads correctly at 1440px and 600px and the secondary button/tagline are untouched.
- [ ] **Step 6: Commit**
  ```bash
  git add src/components/sections/HeroSection.tsx
  git commit -m "Reposition homepage hero around the context layer"
  ```

---

### Task 2: Extract shared connector list; `/platform` repositioning + diagram

**Files:**
- Create: `src/content/connectors.ts` — exports `logoTiles` (the exact array currently at `src/app/platform/page.tsx:70-142`, unchanged values) and a `name`d type `ConnectorLogo = { src: string; name: string; kind: string }`.
- Create: `src/components/platform/ContextLayerDiagram.tsx`
- Create: `src/components/platform/ContextLayerDiagram.module.css`
- Modify: `src/app/platform/page.tsx` (remove the inline `logoTiles` array, import from `@/content/connectors`; replace the hero copy; insert `<ContextLayerDiagram />` after the hero)

**Interfaces:**
- Produces (for Task 5): `src/content/connectors.ts` exports `logoTiles: ConnectorLogo[]`.
- `ContextLayerDiagram` takes no props — it is a static section, self-contained.

- [ ] **Step 1:** Create `src/content/connectors.ts`. Move the `logoTiles` array (and only that array — not `capabilities` or `moats`) out of `src/app/platform/page.tsx:70-142` verbatim, export it as `export const logoTiles: ConnectorLogo[] = [...]` with `export type ConnectorLogo = { src: string; name: string; kind: string }`.
- [ ] **Step 2:** In `src/app/platform/page.tsx`, delete the inline `logoTiles` const and add `import { logoTiles } from '@/content/connectors'` near the other imports. The render code at line ~246 (`logoTiles.map(...)`) is unchanged.
- [ ] **Step 3:** Run `npx tsc --noEmit` — Expected: 0 errors (confirms the extraction alone didn't break anything before the next steps).
- [ ] **Step 4:** Build `ContextLayerDiagram.tsx` as a static server component with this content, reusing existing visual language (dark `ink-950` band, bone-200 borders, square corners — model it on `Deployment.module.css`'s `.diagramCard`/`.diagramNode` pattern rather than inventing a new idiom):
  - Outer wrapper: a dashed-border box (`border: 1px dashed var(--bone-250)` or the nearest existing border token) with a label `Runs inside your cloud` pinned to the top edge (e.g. an absolutely-positioned tab, styled like `.diagramTopLabel`).
  - Top row, three cards, "Your AI tools" visually emphasized (e.g. a `var(--blue-600)` border/background accent the other two don't get):
    - "Anvax Workspace" — sub-copy "Search, chat, assistants"
    - "Anvax Agents" — sub-copy "Recurring work"
    - "Your AI tools" — sub-copy "Copilot, Claude, ChatGPT, via MCP", rendering the three logos with `next/image` from `/compare/copilot-logo.png`, `/compare/claude-logo.png`, `/compare/chatgpt-logo.png`
  - Middle band, labelled "Anvax Context", three cards: "Knowledge" (sub: "Docs, email, tickets"), "Model" (sub: "Entities, relationships"), "Guard" (sub: "Permissions, audit")
  - Bottom row, outside the dashed boundary: a strip of connector logos pulled from `logoTiles` (import from `@/content/connectors`; take a representative slice, e.g. `logoTiles.slice(0, 10)`, not all ~70 — this is a diagram, not the full connector wall which already exists further down the page), each with a short connector line/arrow drawn up into the "Anvax Context" band (a CSS `::before` pseudo-element or a positioned divider is enough; no new SVG library).
- [ ] **Step 5:** In `src/app/platform/page.tsx`, replace the hero `<h1>`/`<p className={styles.heroLede}>` (lines 173-182) with context-layer-framed copy, e.g.:
  ```tsx
  <h1 className={styles.heroH1}>
    How the context layer works.
  </h1>
  <p className={styles.heroLede}>
    Connect your systems, with their permissions intact. Understand how
    documents, people, customers, and work relate. Serve governed context
    to Anvax Workspace, Anvax Agents, and any AI tool your teams already use.
  </p>
  ```
  (Exact wording is the implementer's call within the Connect → Understand → Serve framing; keep `heroEyebrow` as `Platform` unchanged.)
- [ ] **Step 6:** Insert `<ContextLayerDiagram />` immediately after the hero `</section>` and before the "Capability overview grid" `<section>`.
- [ ] **Step 7:** In `src/app/platform/page.tsx`'s `metadata` export, set `title: 'How the Anvax context layer works'` and `description: 'Connect your systems, understand how your business fits together, and serve governed context to Anvax and to the AI tools your teams already use.'`, mirrored into `openGraph.title`/`openGraph.description` and `twitter.title`/`twitter.description` (leave `alternates.canonical` and the OG image logic untouched).
- [ ] **Step 8:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 9:** Run `npm run dev`, visually check `/platform` at 1440 and 600 — the diagram must not overflow or break on mobile; add a `@media (max-width: 760px)` rule in `ContextLayerDiagram.module.css` stacking the three-card rows into one column if the default grid doesn't already reflow.
- [ ] **Step 10: Commit**
  ```bash
  git add src/content/connectors.ts src/components/platform/ContextLayerDiagram.tsx src/components/platform/ContextLayerDiagram.module.css src/app/platform/page.tsx
  git commit -m "Reposition /platform around the context layer and add the architecture diagram"
  ```

---

### Task 3: Merge `/deployment` + `/trust` into `/security`, add redirects

**Files:**
- Create: `src/app/security/page.tsx`
- Create: `src/app/security/SecurityClient.tsx`
- Create: `src/app/security/Security.module.css`
- Delete: `src/app/trust/page.tsx`, `src/app/trust/TrustClient.tsx`, `src/app/trust/Trust.module.css`
- Delete: `src/app/deployment/page.tsx`, `src/app/deployment/Deployment.module.css`
- Modify: `next.config.ts` (add two redirects)
- Modify: `src/app/sitemap.ts` (drop the commented `/deployment` line and the `/trust` line; add `/security`)

**Interfaces:** none consumed; produces the route `/security` that Task 4's nav/link updates point to.

- [ ] **Step 1:** Create `src/app/security/Security.module.css` by concatenating `src/app/trust/Trust.module.css` and `src/app/deployment/Deployment.module.css`. Where both files define the same class name with different rules (check for collisions first with `grep -oE '^\.[a-zA-Z]+' src/app/trust/Trust.module.css src/app/deployment/Deployment.module.css | sort | uniq -d`), rename Deployment's version with a `tier`-prefixed or `dep`-prefixed variant and update the references in Step 2 accordingly so nothing silently overrides the other.
- [ ] **Step 2:** Create `src/app/security/SecurityClient.tsx` as a client component (`'use client'`) combining, in this order: Trust's hero → Trust's glance stats → Trust's six controls → Trust's three questions → Trust's certifications (`<ComplianceBadgeWall />`) → Deployment's three tier cards (section + `tiers` data array) → Deployment's same-product diagram (`productNodes`/`tierCells` data + markup) → a condensed one-line residency/jurisdiction statement (replace Deployment's `jurisdictions` grid + `residencyTags` chip row with one sentence, e.g. "In-region by default across the US, UK/EU, Gulf, Singapore, and India, with ISO 27001 and SOC 2 Type II in progress globally.") → Trust's architecture pipeline (six checkpoints, interactive `useState`) → Trust's AI controls → Trust's engineering stats → Trust's FAQ (keep `id="faq"`) → Trust's downloads (keep `id="downloads"` — `docs/page.tsx` links to `/trust#downloads` and will be retargeted to `/security#downloads` in Task 4) → one CTA band (keep Trust's CTA copy; drop Deployment's duplicate CTA band).
- [ ] **Step 3:** Create `src/app/security/page.tsx`:
  ```tsx
  import type { Metadata } from 'next'
  import SecurityClient from './SecurityClient'

  export const metadata: Metadata = {
    title: 'Security and deployment: Anvax runs inside your cloud',
    description: "Run Anvax in our cloud, your AWS or Azure account, or on-premises. Every source's permissions respected, sensitive data redacted, every query logged.",
    openGraph: { title: 'Security and deployment: Anvax runs inside your cloud', description: "Run Anvax in our cloud, your AWS or Azure account, or on-premises. Every source's permissions respected, sensitive data redacted, every query logged.", url: 'https://www.anvax.in/security' },
    twitter: { card: 'summary_large_image', title: 'Security and deployment: Anvax runs inside your cloud', description: "Run Anvax in our cloud, your AWS or Azure account, or on-premises. Every source's permissions respected, sensitive data redacted, every query logged." },
    alternates: { canonical: 'https://www.anvax.in/security', languages: { 'x-default': 'https://www.anvax.in/security', en: 'https://www.anvax.in/security' } },
  }

  export default function SecurityPage() {
    return <SecurityClient />
  }
  ```
- [ ] **Step 4:** Delete `src/app/trust/` and `src/app/deployment/` directories entirely.
- [ ] **Step 5:** In `next.config.ts`, add to the `redirects()` return array (before the closing `]`):
  ```ts
  { source: '/deployment', destination: '/security', permanent: true },
  { source: '/trust', destination: '/security', permanent: true },
  ```
- [ ] **Step 6:** In `src/app/sitemap.ts`, delete the commented-out `/deployment` line (line 29) and the `/trust` line (line 27); add `{ url: 'https://www.anvax.in/security', lastModified: new Date('2026-11-30'), changeFrequency: 'weekly', priority: 0.8 }` in that position.
- [ ] **Step 7:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 8:** Run `npm run dev`; visit `/security` and confirm every merged section renders, the pipeline step-selector still works, and `/deployment` and `/trust` both 301 to `/security` (`curl -I localhost:3000/deployment` and `curl -I localhost:3000/trust` should show a redirect once `next build && next start`, since `redirects()` isn't applied under plain `next dev` the same way for all cases — verify against a production build in Task 7 if `next dev` doesn't show it).
- [ ] **Step 9: Commit**
  ```bash
  git add src/app/security src/app/trust src/app/deployment next.config.ts src/app/sitemap.ts
  git commit -m "Merge /deployment and /trust into /security with 301 redirects"
  ```

---

### Task 4: New `/integrations` page

**Files:**
- Create: `src/app/integrations/page.tsx`
- Create: `src/app/integrations/IntegrationsClient.tsx`
- Create: `src/app/integrations/Integrations.module.css`

**Interfaces:**
- Consumes: `logoTiles` from `@/content/connectors` (Task 2).

- [ ] **Step 1:** Create `src/app/integrations/IntegrationsClient.tsx` with two sections:
  - Section 1, "Connected business systems": reuse `logoTiles` from `@/content/connectors` in a grid matching `/platform`'s existing `logoGrid`/`logoTile` visual pattern (same tile shape, same `next/image` usage) — co-locate the grid markup in this file or in `Integrations.module.css`, whichever keeps `IntegrationsClient.tsx` under ~150 lines.
  - Section 2, "Works with the AI tools you already use": three cards — Copilot (`/compare/copilot-logo.png`), ChatGPT (`/compare/chatgpt-logo.png`), Claude (`/compare/claude-logo.png`) — each with one line of copy on how Anvax gives that tool company context via MCP (e.g. Copilot: "Microsoft 365 Copilot calls Anvax over MCP to ground its answers in your connected systems, with your permissions respected." — vary the wording per tool, don't repeat the same sentence three times).
- [ ] **Step 2:** Create `src/app/integrations/Integrations.module.css` — a hero band (reuse the lattice/eyebrow/h1/lede pattern from `Platform.module.css`'s hero rules as a reference, don't copy-paste the whole file) plus section/grid rules for the two sections above.
- [ ] **Step 3:** Create `src/app/integrations/page.tsx`:
  ```tsx
  import type { Metadata } from 'next'
  import IntegrationsClient from './IntegrationsClient'

  export const metadata: Metadata = {
    title: 'Integrations: your systems and your AI tools, connected',
    description: 'Connect 180+ business systems and give Copilot, ChatGPT, Claude and Anvax the same governed company context through MCP.',
    openGraph: { title: 'Integrations: your systems and your AI tools, connected', description: 'Connect 180+ business systems and give Copilot, ChatGPT, Claude and Anvax the same governed company context through MCP.', url: 'https://www.anvax.in/integrations' },
    twitter: { card: 'summary_large_image', title: 'Integrations: your systems and your AI tools, connected', description: 'Connect 180+ business systems and give Copilot, ChatGPT, Claude and Anvax the same governed company context through MCP.' },
    alternates: { canonical: 'https://www.anvax.in/integrations', languages: { 'x-default': 'https://www.anvax.in/integrations', en: 'https://www.anvax.in/integrations' } },
  }

  export default function IntegrationsPage() {
    return <IntegrationsClient />
  }
  ```
- [ ] **Step 4:** In `src/app/sitemap.ts`, add `{ url: 'https://www.anvax.in/integrations', lastModified: new Date('2026-11-30'), changeFrequency: 'weekly', priority: 0.8 }` next to the new `/security` entry.
- [ ] **Step 5:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 6:** Run `npm run dev`, check `/integrations` at 1440 and 600.
- [ ] **Step 7: Commit**
  ```bash
  git add src/app/integrations src/app/sitemap.ts
  git commit -m "Add /integrations page"
  ```

---

### Task 5: Nav, footer, and every internal link to `/deployment` or `/trust`

**Files:**
- Modify: `src/components/layout/Nav.tsx:91-96`
- Modify: `src/components/layout/Footer.tsx:9-37`
- Modify: `src/app/privacy/page.tsx:146`
- Modify: `src/app/platform/governance/page.tsx:78,187`
- Modify: `src/app/industries/IndustriesClient.tsx:200`
- Modify: `src/app/docs/page.tsx:83`
- Modify: `src/app/compare/[slug]/page.tsx:227`
- Modify: `src/app/pricing/page.tsx:35`
- Modify: `src/components/sections/JurisdictionSection.tsx:17`

**Interfaces:** none — these are leaf href/label edits.

- [ ] **Step 1:** In `Nav.tsx`, replace the `links` array with:
  ```ts
  const links = [
    { to: '/integrations', label: 'Integrations' },
    { to: '/security',     label: 'Security' },
    { to: '/pricing',      label: 'Pricing' },
    { to: '/blog',         label: 'Blog' },
    { to: '/company',      label: 'Company' },
  ]
  ```
  (Industries mega-menu and the Sign in/Book a demo buttons are untouched, per the decision logged above.)
- [ ] **Step 2:** In `Footer.tsx`, add `{ to: '/integrations', label: 'Integrations' }` to the `product` array (after `/platform/governance`, before `/pricing`), and change the `company` array's `{ to: '/trust', label: 'Security' }` to `{ to: '/security', label: 'Security' }`.
- [ ] **Step 3:** In `src/app/privacy/page.tsx:146`, change `<Link href="/trust">` to `<Link href="/security">`.
- [ ] **Step 4:** In `src/app/platform/governance/page.tsx`, change both `href="/trust"` occurrences (lines 78, 187) to `href="/security"`.
- [ ] **Step 5:** In `src/app/industries/IndustriesClient.tsx:200`, change `href="/deployment"` to `href="/security"`.
- [ ] **Step 6:** In `src/app/docs/page.tsx:83`, change `href="/trust#downloads"` to `href="/security#downloads"`.
- [ ] **Step 7:** In `src/app/compare/[slug]/page.tsx:227`, change `href="/deployment"` to `href="/security"`.
- [ ] **Step 8:** In `src/app/pricing/page.tsx:35`, change `href: '/deployment'` to `href: '/security'`.
- [ ] **Step 9:** In `src/components/sections/JurisdictionSection.tsx:17`, change `href="/trust"` to `href="/security"`.
- [ ] **Step 10:** Run `grep -rn "'/trust\|\"/trust\|'/deployment\|\"/deployment" src/` — Expected: no results outside the known-dead `ArchDiagram.tsx`/`ComplianceStrip.tsx` (unused, out of scope per Global Constraints).
- [ ] **Step 11:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 12: Commit**
  ```bash
  git add src/components/layout/Nav.tsx src/components/layout/Footer.tsx src/app/privacy/page.tsx src/app/platform/governance/page.tsx src/app/industries/IndustriesClient.tsx src/app/docs/page.tsx "src/app/compare/[slug]/page.tsx" src/app/pricing/page.tsx src/components/sections/JurisdictionSection.tsx
  git commit -m "Point nav, footer, and every internal link at /security and /integrations"
  ```

---

### Task 6: Remaining meta titles/descriptions

**Files:**
- Modify: `src/app/page.tsx:15-31` (home metadata)
- Modify: `src/app/pricing/page.tsx:9-10` (the `title`/`description` consts used by its metadata — found when reading Task 5's file)
- Modify: `src/app/company/page.tsx` metadata block
- Modify: `src/app/contact/page.tsx` metadata block
- Modify: `src/app/blog/page.tsx` metadata block

**Interfaces:** none.

- [ ] **Step 1:** In `src/app/page.tsx`, set `title: 'Anvax: the context layer for business AI'` and `description: "Anvax connects your company's systems and gives every AI tool, ours or yours, the right answer with sources, under your rules, inside your cloud."` in the `metadata` export, and mirror the same strings into its `openGraph.title`/`openGraph.description` and `twitter.title`/`twitter.description`.
- [ ] **Step 2:** In `src/app/pricing/page.tsx`, set `title = 'Pricing: one platform licence, not per seat'` and `description = 'One price for the whole company, every seat fully included. Run it in our cloud, your cloud, or on-premises.'`.
- [ ] **Step 3:** In `src/app/company/page.tsx`, set the metadata block's `title: 'About Anvax'`, `description: 'We build the context layer that lets every AI tool understand your business, under your rules and inside your cloud.'`, mirrored into `openGraph`/`twitter`.
- [ ] **Step 4:** In `src/app/contact/page.tsx`, set `title: 'Book a 20-minute walkthrough of Anvax'`, `description: "See how Anvax gives your AI tools the context they're missing, using your own questions."`, mirrored into `openGraph`/`twitter`.
- [ ] **Step 5:** In `src/app/blog/page.tsx`, set `title: 'Anvax blog: context, AI and the enterprise'`, `description: 'Notes on making AI useful and safe inside real companies.'`, mirrored into `openGraph`/`twitter`.
- [ ] **Step 6:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 7: Commit**
  ```bash
  git add src/app/page.tsx src/app/pricing/page.tsx src/app/company/page.tsx src/app/contact/page.tsx src/app/blog/page.tsx
  git commit -m "Update meta titles and descriptions for the context-layer repositioning"
  ```

---

### Task 7: Build verification, link audit, push, open PR (don't merge)

**Files:** none (verification-only task).

- [ ] **Step 1:** Run `npx tsc --noEmit` — Expected: 0 errors.
- [ ] **Step 2:** Run `npm run build` — Expected: build succeeds; fix any errors it surfaces (most likely missing-import or unused-variable lint failures from the `/trust`/`/deployment` deletion) before continuing.
- [ ] **Step 3:** Run `grep -rn "href=\"/deployment\|href='/deployment\|to: '/deployment\|href=\"/trust\|href='/trust\|to: '/trust" src/` — Expected: no results outside `ArchDiagram.tsx`/`ComplianceStrip.tsx`.
- [ ] **Step 4:** Start the production server (`npm run build && npm run start`) and confirm with `curl -sI http://localhost:3000/deployment` and `curl -sI http://localhost:3000/trust` that both return a 308/301 to `/security`.
- [ ] **Step 5:** Run `npm run dev` and manually compare `/`, `/platform`, `/security`, `/integrations` against the spec at 1440 and 600, per the house verification rule.
- [ ] **Step 6:** List every file changed (`git diff --stat main...context-layer-repositioning`) and every redirect added, for the PR description.
- [ ] **Step 7:** Push the branch: `git push -u origin context-layer-repositioning`.
- [ ] **Step 8:** Open a PR with `gh pr create` (title under 70 chars, body listing the summary, file list, and the two redirects added; do not merge).
