# Botric docs: structure and system audit (documentation engineer)

Scope: 42 navigable MDX pages + 1 snippet in `/Users/raiya/Desktop/botric/docs`, plus `docs.json` and `index.mdx` (links only). Read-only audit; no product facts judged. Wording and accuracy are another agent's job. Each "Suggested after" below is a proposal for review, not an applied change.

## Summary (10 lines)

1. The navigation is sound. Every `docs.json` entry has a file, there are no orphan files, there are 0 broken internal links (228 checked), and the nesting is at most 2 deep.
2. **High (1.1):** the in-app **Get Started checklist** (first sidebar item, mentioned on 5 pages) has no page and no anchor. It is described only inside Quickstart §5.
3. **High (3.2 + appendix):** the same facts are copied by hand across pages with no snippets, and the copies already differ. Examples: the roles table (profile and manage-admins), the GEO billing rule (5 pages, 3 callout styles), score bands (×3), prompt caps (×2), feature costs (×2) and widget modes (×2). The only snippet (`coming-soon-badge.mdx`) is never used.
4. **High (6.1):** glossary terms are bold paragraphs with no anchors. Nothing can deep-link a term, and the glossary has 1 inbound link apart from the home page.
5. **Medium:** plan-gating and prerequisites appear in 5 different patterns. Page Agent has both a "Requirements" and an "Availability" section.
6. **Medium:** 9 pages end with unlabelled cards under an unrelated H2. 2 pages are hard dead ends (Contact support, Integrations). Navigating Botric and Troubleshooting have 0 inbound links from content pages.
7. **Medium:** at least 14 links point at a page but mean a section. Several targets sit inside Accordions, so they can't be anchored (Site Audit → AI Crawlability, GEO Audit → Freshness).
8. **Medium:** `sidebarTitle` is used nowhere. Titles like "Deploy", "Channels" and "Prompts" are poor browser-tab and search titles.
9. 35 `IMAGE` placeholders. None has alt text, and there is no `/images` folder yet. 7 pages have no placeholder by design (reference and concept pages).
10. **Counts: 3 high · 16 medium · 29 low.** The heading hierarchy is clean (no body H1s, no skipped levels).

---

## 1. Navigation & IA

Facts checked:
- `docs.json` lists 42 pages. All 42 files exist, and every `.mdx` outside `snippets/` is in the nav, so there are no orphans and no missing files.
- The deepest nesting is group → subgroup → page (AI Visibility (GEO), Chat Agent). That is fine.
- The group order mirrors the app sidebar (per the README and `getting-started/navigation.mdx`). The order inside Account & Billing matches the Settings sidebar list in `navigation.mdx` line 71.

### 1.1 Get Started checklist has no home
- **Severity:** high
- **Page:** docs.json (group "Workspace"); referenced from introduction.mdx, getting-started/quickstart.mdx, getting-started/onboarding.mdx, getting-started/navigation.mdx, workspace/integrations.mdx
- **Before:** `- **Get Started** — the six-task setup checklist` (navigation.mdx line 19) and `## 5. Work the Get Started checklist` (quickstart.mdx line 62). introduction.mdx line 51 `<Step title="Work the Get Started checklist">` has no link.
- **Suggested after:** Pick one:
  - (a) Preferred: add `workspace/get-started.mdx` as the first page of the Workspace group (`"pages": ["workspace/get-started", "workspace/dashboard", ...]`). Move the six-task table there and link it from the 5 mentions.
  - (b) Minimal: keep the content in Quickstart and link every mention to `/getting-started/quickstart#5-work-the-get-started-checklist`.
- **Why:** it is the first item in the app sidebar and the onboarding landing screen (onboarding.mdx line 83), yet the docs have no target for it.

### 1.2 Two "credits" pages overlap
- **Severity:** medium
- **Page:** account/credits.mdx, reference/credits.mdx
- **Before:** both pages contain a feature-cost table (`| **Topic discovery** | 20 credits per run |` and `| Topic discovery | 20 credits per run | Content Agent |`), a "Running out" / "When you run out" section, a refunds section, and the GEO billing Warning.
- **Suggested after:** split by job:
  - `account/credits` covers the **screen**: balance, transaction history, buying packs. It links out for rules.
  - `reference/credits` covers the **rules**: cost table, GEO billing rule, refunds, running out, budgeting.
  - Delete the duplicated sections from `account/credits` and replace them with one sentence plus a card to `/reference/credits#what-costs-what`.
- **Why:** two copies of the cost table will drift, and search returns two near-identical "Credits" hits.

### 1.3 Home and Welcome both sit at the top of Get Started
- **Severity:** low
- **Page:** docs.json
- **Before:** `"pages": [ "index", "introduction", "getting-started/quickstart", ...`
- **Suggested after:** keep `index` (custom landing page) but give `introduction` a distinct role. For example: `sidebarTitle: "What is Botric"`, and make Home → Quickstart the clear path. Alternatively, drop `index` from the sidebar if a preview confirms Mintlify still serves `/` when the page isn't listed. I couldn't verify this offline.
- **Why:** the sidebar now opens with two "welcome" entries ("Home", "Welcome to Botric").

### 1.4 Introduction "organised" table is inconsistent with the nav
- **Severity:** medium
- **Page:** introduction.mdx
- **Before:** `| **Workspace** | Dashboard, Brand Profile, Knowledge Source, Reports, Analytics, Integrations |` (the only row with no links) and `| **Content** | [Blog Agent](/content/blog-agent), [Page Agent](/content/page-agent) |`
- **Suggested after:** `| **Workspace** | [Dashboard](/workspace/dashboard), [Brand Profile](/workspace/brand-profile), [Knowledge Source](/workspace/knowledge-source), [Reports](/workspace/reports), [Analytics](/workspace/analytics), [Integrations](/workspace/integrations) |`. Add `[Content Brain](/content/content-brain)` to the Content row, or a footnote saying Content Brain is reached from Blog Agent.
- **Why:** the table is the site map on the welcome page, and one row is a dead end.

### 1.5 Home page area card count does not match its description
- **Severity:** low
- **Page:** index.mdx
- **Before:** `<span className="bh-desc">Dashboard, Brand Profile, Knowledge Source, Reports, Integrations.</span>` followed by `<span className="bh-mono">6 guides</span>`
- **Suggested after:** `Dashboard, Brand Profile, Knowledge Source, Reports, Analytics, Integrations.` Also consider dropping the hardcoded "N guides" counts, which will drift every time a page is added.
- **Why:** it lists 5 items but claims 6. Hardcoded counts aren't maintained by Mintlify.

### 1.6 Home page has no Reference entry point
- **Severity:** low
- **Page:** index.mdx
- **Before:** the "Browse by area" grid has 6 cards (Workspace … Account & Billing). Reference appears only in the chips and "Popular".
- **Suggested after:** add a 7th area card, `Reference` → `/reference/glossary`, with "Credits, glossary, troubleshooting." Or accept it as is, since 3 of the 5 "Popular" links already point there.
- **Why:** the nav has 8 groups but the landing grid shows 6. Get Started is covered by the Quickstart panel.

### 1.7 Navbar "Support" bypasses the Contact support page
- **Severity:** low
- **Page:** docs.json
- **Before:** `{ "label": "Support", "href": "mailto:support@botric.ai" }`
- **Suggested after:** `{ "label": "Support", "href": "/account/contact-support" }`. That page already lists the email.
- **Why:** the docs explain the in-app ticket flow, but the navbar skips it.

---

## 2. Frontmatter

All 42 pages have `title`, `description` and `icon`. None uses `sidebarTitle`. Description lengths are in characters; the target range is about 50–160.

| Page | Title | Desc len | Icon | Issue |
| --- | --- | --- | --- | --- |
| index.mdx | Home | 104 | house | — (custom mode, OK) |
| introduction.mdx | Welcome to Botric | 137 | hand-wave | — |
| getting-started/quickstart.mdx | Quickstart | 73 | rocket | — |
| getting-started/account-setup.mdx | Account setup | 69 | user-plus | — |
| getting-started/onboarding.mdx | Onboarding | 101 | wand-magic-sparkles | — |
| getting-started/navigation.mdx | Navigating Botric | 64 | compass | — |
| getting-started/core-concepts.mdx | Core concepts | 84 | diagram-project | — |
| workspace/dashboard.mdx | Dashboard | 75 | gauge | — |
| workspace/brand-profile.mdx | Brand Profile | 100 | fingerprint | — |
| workspace/knowledge-source.mdx | Knowledge Source | 86 | book-open | — |
| workspace/reports.mdx | Reports | 78 | file-lines | — |
| workspace/analytics.mdx | Analytics | 68 | chart-line | Title is the same word as the chat agent's analytics page; see 2.2 |
| workspace/integrations.mdx | Integrations | 78 | puzzle-piece | **Icon duplicated** with content-gaps |
| search/site-audit.mdx | Site Audit | 82 | globe | — |
| search/geo-audit.mdx | GEO Audit | 67 | gauge-high | — |
| discoverability/ai-visibility/overview.mdx | AI Visibility overview | 88 | sparkles | Needs `sidebarTitle` (inside "AI Visibility (GEO)" group) |
| discoverability/ai-visibility/prompts.mdx | Prompts | 83 | messages | Generic title |
| discoverability/ai-visibility/content-gaps.mdx | Content gaps | 98 | puzzle-piece | **Icon duplicated** with integrations |
| discoverability/ai-visibility/recommendations.mdx | Recommendations & actions | 70 | list-check | — |
| discoverability/prompt-research.mdx | Prompt Research | 74 | telescope | — |
| discoverability/citations.mdx | Citations | 79 | link | — |
| discoverability/competitors.mdx | Competitors | 66 | swords | — |
| content/content-brain.mdx | Content Brain | 111 | brain | — |
| content/blog-agent.mdx | Blog Agent | 98 | pen-nib | — |
| content/page-agent.mdx | Page Agent | 75 | table-cells | — |
| support/chat-agent/overview.mdx | Chat Agent overview | 61 | robot | Needs `sidebarTitle` |
| support/chat-agent/build.mdx | Build & customize | 87 | palette | Generic title out of context |
| support/chat-agent/channels.mdx | Channels | 106 | plug | Generic title |
| support/chat-agent/deploy.mdx | Deploy | 61 | code | Generic title |
| support/chat-agent/analytics.mdx | Agent analytics | 81 | chart-simple | — |
| support/conversations.mdx | Conversations | 80 | list | — |
| account/profile.mdx | Profile | 44 | id-card | **Description short** |
| account/workspaces.mdx | Workspaces | 62 | grid-2 | — |
| account/manage-admins.mdx | Manage admins | 50 | users | Description borderline |
| account/plans.mdx | Plans | 55 | credit-card | — |
| account/subscription.mdx | Subscription | 64 | receipt | — |
| account/credits.mdx | Credits | 57 | coins | Collides with "How credits work" in search |
| account/invoices.mdx | Invoices | 34 | file-invoice | **Description short** |
| account/contact-support.mdx | Contact support | 69 | life-ring | — |
| reference/credits.mdx | How credits work | 81 | calculator | — |
| reference/glossary.mdx | Glossary | 31 | book | **Description short** |
| reference/troubleshooting.mdx | Troubleshooting | 40 | wrench | **Description short** |

Casing convention (consistent today; write it down in the README): use sentence case, and keep product feature names capitalised ("Brand Profile", "Site Audit", "Content Brain").

### 2.1 Short descriptions (search snippet quality)
These rewrites use only facts already on each page.
- **Severity:** low
- **Page:** reference/glossary.mdx
- **Before:** `description: The terms Botric uses, defined.`
- **Suggested after:** `description: Definitions of the terms Botric uses — GEO, citations, share of voice, content gaps, tracked prompts and credits.`
- **Why:** 31 characters wastes the search-result snippet and says nothing about what is covered.

- **Severity:** low
- **Page:** reference/troubleshooting.mdx
- **Before:** `description: Common problems and how to resolve them.`
- **Suggested after:** `description: Fixes for common Botric problems — sign-in, onboarding, failed runs, credits, the chat agent, integrations and billing.`
- **Why:** it lists the page's own H2s, which helps search matching.

- **Severity:** low
- **Page:** account/invoices.mdx
- **Before:** `description: Your billing history and receipts.`
- **Suggested after:** `description: Your billing history — subscription, proration and credit-pack invoices, their status and PDF downloads.`
- **Why:** too short to show up as a useful result.

- **Severity:** low
- **Page:** account/profile.mdx
- **Before:** `description: Your personal details and organization name.`
- **Suggested after:** `description: Your name, sign-in email, organization name and role — and how to sign out.`
- **Why:** matches the page's sections.

### 2.2 Add `sidebarTitle` and make titles unique
- **Severity:** medium
- **Page:** support/chat-agent/deploy.mdx, channels.mdx, build.mdx, overview.mdx, analytics.mdx; discoverability/ai-visibility/overview.mdx, prompts.mdx
- **Before:** `title: Deploy` / `title: Channels` / `title: Prompts` / `title: Chat Agent overview` / `title: AI Visibility overview`
- **Suggested after:**
  - `title: Deploy your chat agent` + `sidebarTitle: Deploy`
  - `title: Chat agent channels` + `sidebarTitle: Channels`
  - `title: Build and customize a chat agent` + `sidebarTitle: Build & customize`
  - `title: Chat Agent overview` + `sidebarTitle: Overview`
  - `title: Chat agent analytics` + `sidebarTitle: Analytics`
  - `title: AI Visibility overview` + `sidebarTitle: Overview`
  - `title: AI Visibility prompts` + `sidebarTitle: Prompts`
- **Why:** the sidebar already supplies context through the group name, while the browser tab and search results do not. `sidebarTitle` gives both a good title.

### 2.3 Duplicate page icon
- **Severity:** low
- **Page:** workspace/integrations.mdx (and discoverability/ai-visibility/content-gaps.mdx)
- **Before:** `icon: puzzle-piece` (both pages)
- **Suggested after:** keep `puzzle-piece` on Content gaps and give Integrations an unused icon, for example `icon: circle-nodes`. Update the Integrations cards in analytics.mdx and reports.mdx to match.
- **Why:** an icon should identify one page. Today the same icon on a card can lead to either page.

### 2.4 Card icon ≠ target page icon (11 cards)
- **Severity:** low
- **Page:** account/workspaces.mdx, discoverability/prompt-research.mdx, getting-started/core-concepts.mdx, introduction.mdx → `/reference/credits` use `coins` (the page icon is `calculator`, and `coins` is account/credits' icon). Others:
  - navigation.mdx "Account & Billing" `gear` → profile (`id-card`)
  - quickstart.mdx "Deploy a chat agent" `robot` → deploy (`code`)
  - quickstart.mdx "Connect Analytics" `chart-line` → integrations (`puzzle-piece`)
  - knowledge-source.mdx "Build a Chat Agent" `robot` → build (`palette`)
  - introduction.mdx "Measure" / "Fix" / "Convert" cards (intentional theme cards, so these can stay)
- **Before:** `<Card title="Credits reference" icon="coins" href="/reference/credits">`
- **Suggested after:** `<Card title="How credits work" icon="calculator" href="/reference/credits">`. Rule: a card linking to a page uses that page's icon and title.
- **Why:** readers learn icons. Today `coins` leads to two different pages.

---

## 3. Components & callouts

### Usage inventory (counts across 41 content pages)
- CardGroup "Next steps" footers: 37 pages.
- Steps: 22 blocks.
- Tip: 26.
- Note: 27.
- Warning: 10.
- Info: 1.
- AccordionGroup: 9 pages (7 groups on Troubleshooting).
- Check, Frame, Tabs, Tooltip: never used.

### Proposed callout rules (add to README "Conventions")
| Callout | Use for | Not for |
| --- | --- | --- |
| `<Warning>` | Data loss, irreversible actions, unexpected cost | General info |
| `<Info>` | Prerequisites and plan availability (one per page, directly under the intro) | Advice |
| `<Note>` | Extra behaviour the reader should know | Risks |
| `<Tip>` | Recommended practice and judgement calls | Required steps |
| `<Check>` | "You're done when…" at the end of a Steps procedure (optional) | — |

### 3.1 Plan-gating and prerequisites use 5 different patterns
- **Severity:** medium
- **Page:** content/page-agent.mdx (worst case); also blog-agent, prompt-research, conversations (H2 "Availability" at the bottom), support/chat-agent/overview and workspace/integrations (H2 "Plan requirements"), workspace/analytics (`<Note>` at the top), workspace/knowledge-source (`<Note>` mid-page)
- **Before:** page-agent.mdx has both `## Requirements` (line 11) and, at the end, `## Availability` / `Page Agent requires a plan that includes the Content Agent.`
- **Suggested after:** one pattern everywhere. Place an `<Info>` right after the lead paragraph (and after the image):
  ```mdx
  <Info>
    **Before you start:** a completed [Site Audit](/search/site-audit). **Plan:** requires a plan that includes the Content Agent — see [Plans](/account/plans).
  </Info>
  ```
  Then delete the bottom "Availability" sections.
- **Why:** "Can I use this?" should be answered in the same place on every page, before the reader invests time.

### 3.2 GEO billing rule: one fact, three callout styles, five copies
- **Severity:** high (counts together with the snippet appendix as one duplication finding)
- **Page:** account/credits.mdx (Warning), reference/credits.mdx (Warning), discoverability/ai-visibility/prompts.mdx (Note), discoverability/ai-visibility/overview.mdx line 13 (body text), getting-started/core-concepts.mdx line 43 (body text)
- **Before:** prompts.mdx: `<Note>\n  A run bills the full tracked cap plus your add-on prompts, regardless of how many prompts are currently visible.` The account/credits Warning: `A GEO run bills your plan's **full tracked-prompt cap plus your add-on prompts** — not just the prompts you can currently see.`
- **Suggested after:** create `snippets/geo-billing-rule.mdx` containing one `<Warning>` that links to `/reference/credits#the-geo-billing-rule`. Import it where the rule matters (account/credits, prompts, overview "Running an analysis"), and keep the full explanation only on reference/credits.
- **Why:** this is the cost rule the docs say "surprises people", and it is worded 5 ways with 3 different severity signals.

### 3.3 Destructive actions without a Warning
- **Severity:** medium
- **Page:** support/chat-agent/build.mdx
- **Before:** `- **Danger zone** — **Delete this chat agent**. Permanent, and it takes the agent's data with it.`
- **Suggested after:**
  ```mdx
  - **Disable chatbot** — …(unchanged)

  <Warning>
    **Delete this chat agent** (Danger zone) is permanent and takes the agent's data with it. Use **Disable chatbot** if you only need it offline.
  </Warning>
  ```
- **Why:** workspace and site deletion both get a Warning, so agent deletion should match.

- **Severity:** low
- **Page:** account/subscription.mdx
- **Before:** `<Note>\n  Removing your only card while on a paid plan means the next renewal will fail.`
- **Suggested after:** `<Warning>` with the same text.
- **Why:** a failed renewal leads to Payment due and loss of access. That is a risk, not just extra information.

### 3.4 Blog Agent has two overlapping Steps blocks
- **Severity:** medium
- **Page:** content/blog-agent.mdx
- **Before:** `<Step title="Publish and record the URL">` (Generating a blog, step 4) and later `## Closing the loop` → `<Step title="Publish">`
- **Suggested after:** end "Generating a blog" at "Review the audit scores". Make "Closing the loop" the single publish flow:
  1. Publish and record the URL
  2. Confirm crawlability
  3. Re-run AI Visibility
- **Why:** "Publish" is the same step twice on one page.

### 3.5 Accordions hide content that other pages link to
- **Severity:** medium
- **Page:** search/site-audit.mdx (Report tabs), search/geo-audit.mdx (What it scores)
- **Before:** `<Accordion title="AI Crawlability">`. Three pages send readers to "Site Audit → AI Crawlability" (content-gaps.mdx line 51, blog-agent.mdx line 83, troubleshooting.mdx onboarding). citations.mdx links `[freshness risk](/search/geo-audit)`.
- **Suggested after:** turn "Report tabs" and "What it scores" into H3 sections (`### AI Crawlability`, `### Freshness risks`, …). Keep accordions for troubleshooting and FAQ-style content. Then link `/search/site-audit#ai-crawlability` and `/search/geo-audit#freshness-risks`.
- **Why:** accordion bodies can't be anchored, are collapsed on arrival and are harder to scan or find-in-page. They are also the main reference content on these pages.

### 3.6 Unused snippet
- **Severity:** medium
- **Page:** snippets/coming-soon-badge.mdx
- **Before:** `**Coming Soon** — This feature is currently under development and will be available in an upcoming release. Stay tuned for updates.` (imported by 0 pages). Meanwhile, workspace/integrations.mdx `## In development` and support/chat-agent/channels.mdx `## In development` use plain text.
- **Suggested after:** use it or delete it. If kept, rename it to `snippets/in-development.mdx` and make it a list-friendly `<Note>` (for example, "Planned, not yet available: {props.items}"), then import it in both "In development" sections.
- **Why:** an unused snippet signals a convention that nobody follows.

### 3.7 Navigation page uses Accordions for a site map
- **Severity:** low
- **Page:** getting-started/navigation.mdx
- **Before:** `<Accordion title="Overview (untitled group)">`
- **Suggested after:** use one table (`| Sidebar group | Item | Docs page |`) with every item linked to its doc page.
- **Why:** this is a reference map, so it should be visible and clickable. "(untitled group)" reads like a placeholder.

### 3.8 Deploy page: version cards don't lead anywhere
- **Severity:** low
- **Page:** support/chat-agent/deploy.mdx
- **Before:** `<Card title="Widget" icon="comment">` (no href; the same for iframe and Modal)
- **Suggested after:** `<Card title="Widget" icon="comment" href="#widget">` and so on. As an alternative, put the three code blocks in a Mintlify `<Tabs>` with titled code blocks (```` ```html Widget ````).
- **Why:** the cards look like links but go nowhere, and the snippet sections sit just below them.

### 3.9 Diagram and code-block hygiene
- **Severity:** low
- **Page:** getting-started/core-concepts.mdx; getting-started/navigation.mdx; support/conversations.mdx
- **Before:** an ASCII tree in a bare fence starting `Organization  ──  plan, credits, invoices, team`. The deep-link examples are in bare ```` ``` ```` fences.
- **Suggested after:** render the concept diagram with Mintlify's built-in ```` ```mermaid ```` (flowchart TD) and give the deep-link fences a language (```` ```text ````).
- **Why:** box-drawing characters are read out badly by screen readers and break on narrow screens.

### 3.10 "What to test" puts the main content inside a Tip
- **Severity:** low
- **Page:** discoverability/prompt-research.mdx
- **Before:** `## What to test` → `<Tip>\n  Good candidates: …</Tip>` → `Bad candidates: …`
- **Suggested after:** two plain lists ("**Good candidates**", "**Poor candidates**") with no callout.
- **Why:** the section's main content shouldn't look like an aside, and the two halves should be styled the same way.

---

## 4. Page templates (proposed)

Templates are derived from what the best current pages already do. The "deviations" note on each template is the work list.

### A. Feature / screen page
Used for Workspace, Search, Discoverability, Content and Customer Support pages.
```
---
title / description (70–160) / icon / sidebarTitle (if nested)
---
Lead: 1–2 sentences — what the screen is and the question it answers.
<Info> Before you start + plan availability </Info>      ← only if gated
{/* IMAGE: … */}  → <Frame caption="…"><img alt="…" /></Frame>
## Running / Using <feature>        (<Steps> if it's an action)
## Reading the results              (tables for fixed vocab; H3 per tab — not Accordions)
## Managing / Editing               (Warning on any destructive action)
## Troubleshooting                  (optional, AccordionGroup, link to /reference/troubleshooting)
## Next steps                       (CardGroup cols=2, always this exact heading)
```
Deviations:
- No "Next steps" heading: blog-agent, page-agent, prompt-research, conversations, geo-audit, site-audit, chat-agent/analytics, chat-agent/deploy.
- Gating not at the top: see 3.1.
- Tabs in accordions: site-audit, geo-audit, ai-visibility/overview.

### B. How-to / task page
Used for quickstart, account-setup, onboarding, chat-agent/deploy and the integrations connect flows.
```
Lead: outcome in one sentence + time/cost if known
<Info> Before you start </Info>
## <Task>  → <Steps> (one Step = one action, bold UI labels)
<Check> How you know it worked </Check>
## If something goes wrong  (AccordionGroup)
## Next steps
```
Deviations: onboarding uses an H2 per step (`## Step 1 — Website`) while quickstart summarises the same four steps in `<Steps>`. That is acceptable (summary vs detail), but quickstart's numbered H2s (`## 1. Create your account`) and onboarding's `## Step 1 — Website` should share one format. Recommended: `## Step 1: Website`.

### C. Account / settings page
Already the most consistent group.
```
Lead: "**Settings → <Page>** …"   ← all 8 account pages already do this ✔
{/* IMAGE */}
## <Fields | Status>  (table: Field/Status | Meaning)
## <One H2 per action>   (Warning if destructive)
## Next steps
```
Deviations: contact-support has no Next steps (see 5.2).

### D. Reference page
Used for glossary, troubleshooting, reference/credits and core-concepts.
```
Lead: one sentence on what the page covers (glossary & troubleshooting currently start straight with an H2)
Anchorable entries: H3 per term / per problem
No screenshots; Related cards at the end
```

---

## 5. Cross-links & dead ends

Link graph: 228 internal links, 0 broken. Inbound counts below exclude index.mdx and self-links.

| Page | Inbound | Note |
| --- | --- | --- |
| getting-started/navigation | **0** | Orphan in practice |
| reference/troubleshooting | **0** | Only reachable through the nav and the home page |
| introduction | 0 | Expected (entry page) |
| reference/glossary | 1 | Only from introduction |
| getting-started/quickstart | 1 | Only from introduction |
| account/plans | 14 | Hub ✔ |
| search/site-audit | 12 | Hub ✔ |

### 5.1 Pages ending without a "Next steps" heading
- **Severity:** medium
- **Page:** content/blog-agent.mdx, content/page-agent.mdx, discoverability/prompt-research.mdx, support/conversations.mdx (cards under `## Availability`); search/geo-audit.mdx (under `## If a scan fails`); support/chat-agent/analytics.mdx (under `## Message history`); support/chat-agent/deploy.mdx (under `## Troubleshooting`); reference/credits.mdx (under `## Budgeting`); search/site-audit.mdx (under `## From audit to fixes`)
- **Before (geo-audit.mdx):** `## If a scan fails\n\nA network or scan error stops the audit … \n\n<CardGroup cols={2}>`
- **Suggested after:** insert `## Next steps` before every closing `<CardGroup>`. For reference pages, use `## Related`.
- **Why:** without it, the cards look like part of the failure or availability section, and the page's table of contents doesn't show them.

### 5.2 Hard dead ends
- **Severity:** medium
- **Page:** account/contact-support.mdx
- **Before:** the page ends with `<Note>\n  Support tickets raised here are different from …</Note>`
- **Suggested after:** add `## Before you raise a ticket` near the top, linking `/reference/troubleshooting`. End with `## Next steps` cards for Troubleshooting and Subscription.
- **Why:** this gives Troubleshooting its first inbound link and deflects tickets.

- **Severity:** medium
- **Page:** workspace/integrations.mdx
- **Before:** the page ends with `<Info>\n  Looking to put a chat agent on your site? …</Info>`
- **Suggested after:** add `## Next steps` with cards for Analytics (`/workspace/analytics`) and Reports (`/workspace/reports`). After connecting, the reader's next move is to view the data.
- **Why:** the reader has just connected GA4 or GSC and isn't shown where the data appears.

- **Severity:** low
- **Page:** getting-started/core-concepts.mdx, getting-started/navigation.mdx, reference/glossary.mdx
- **Before:** they end on a code fence (core-concepts, navigation) or `**Proration** — The balancing charge …` (glossary)
- **Suggested after:** core-concepts → Next steps: Quickstart and How credits work. navigation → Next steps: Dashboard and Core concepts. glossary → Related: Core concepts and How credits work.
- **Why:** each of these pages currently ends with no way forward.

### 5.3 Get Started pages don't chain in order
- **Severity:** medium
- **Page:** getting-started/account-setup.mdx
- **Before:** the page ends with `<Card title="Profile settings" icon="id-card" href="/account/profile">`
- **Suggested after:** end with `## Next steps` → `<Card title="Onboarding" icon="wand-magic-sparkles" href="/getting-started/onboarding">`. Keep the profile link inline under "Changing your details".
- **Why:** signing up drops the user into onboarding (line 23), so the docs should follow the same path. Onboarding similarly ends on Brand Profile/Site Audit; consider adding Dashboard and Navigating Botric.

### 5.4 Links that should target a section (add anchors)
- **Severity:** medium
- **Page:** several. Anchors follow Mintlify's heading slugs; check them on a preview. Slugs containing `&` or `.` are the riskiest.

| Page | Before (exact) | Suggested after |
| --- | --- | --- |
| reference/troubleshooting.mdx | `See [the GEO billing rule](/reference/credits).` | `(/reference/credits#the-geo-billing-rule)` |
| discoverability/ai-visibility/prompts.mdx | `See [How credits work](/reference/credits).` | `(/reference/credits#the-geo-billing-rule)` |
| getting-started/onboarding.mdx | `See [How credits work](/reference/credits).` | `(/reference/credits#workspace-creation)` |
| getting-started/core-concepts.mdx | `kicks off a Site Audit and a GEO run. See [How credits work](/reference/credits).` | `(/reference/credits#workspace-creation)` |
| account/workspaces.mdx | `<Card title="How credits work" icon="coins" href="/reference/credits">` | `href="/reference/credits#workspace-creation"` |
| support/chat-agent/analytics.mdx | `[Lead Generation channel](/support/chat-agent/channels)` | `(/support/chat-agent/channels#lead-generation)` |
| support/chat-agent/analytics.mdx | `one-minute fix as an [FAQ](/workspace/knowledge-source)` | `(/workspace/knowledge-source#faqs)` |
| support/conversations.mdx | `[Ticket System channel](/support/chat-agent/channels)` | `(…/channels#ticket-system)` |
| support/conversations.mdx | `[Cal.com channel](/support/chat-agent/channels)` | `(…/channels#calcom)` (verify slug) |
| workspace/dashboard.mdx | `[Google Analytics is connected](/workspace/integrations)` | `(/workspace/integrations#connecting-google-analytics)` |
| workspace/reports.mdx | `[Google Search Console connected](/workspace/integrations)` | `(/workspace/integrations#connecting-google-search-console)` |
| getting-started/quickstart.mdx | `[Integrations](/workspace/integrations) → connect GA4` | `(/workspace/integrations#connecting-google-analytics)` |
| index.mdx | `href="/workspace/integrations">Connect GA4` | `href="/workspace/integrations#connecting-google-analytics"` |
| index.mdx | `href="/reference/glossary">What is share of voice?` | `href="/reference/glossary#share-of-voice"` (needs 6.x / 8.1) |
| content-gaps.mdx, blog-agent.mdx, troubleshooting.mdx | `[Site Audit → AI Crawlability](/search/site-audit)` | `(/search/site-audit#ai-crawlability)` (needs 3.5) |
| discoverability/citations.mdx | `[freshness risk](/search/geo-audit)` | `(/search/geo-audit#freshness-risks)` (needs 3.5) |

- **Why:** a link labelled with a section name should land on that section.

### 5.5 Missing links between pages that should know about each other
- **Severity:** medium
- **Page:** getting-started/quickstart.mdx → navigation
- **Before:** `Open **Dashboard** in the workspace sidebar.`
- **Suggested after:** `Open **Dashboard** in the workspace sidebar ([how the sidebar is organised](/getting-started/navigation)).`
- **Why:** this gives Navigating Botric its first inbound link from content.

- **Severity:** low
- **Page:** support/chat-agent/deploy.mdx → reference/troubleshooting
- **Before:** `## Troubleshooting` (three accordions duplicating troubleshooting.mdx "Chat agent")
- **Suggested after:** keep the three accordions and add one line below them: `More fixes: [Troubleshooting → Chat agent](/reference/troubleshooting#chat-agent).` Better still, move the shared accordions into a snippet used by both pages.
- **Why:** the same three problems are written twice, with neither copy linking to the other.

- **Severity:** low
- **Page:** support/chat-agent/analytics.mdx ↔ workspace/analytics.mdx
- **Before:** `the workspace [dashboard](/workspace/dashboard) aggregates across all of them.` There is no link to the workspace Analytics page, and none back.
- **Suggested after:** add one disambiguation line on each page: "Looking for website traffic? See [Analytics](/workspace/analytics)." and its reverse.
- **Why:** two pages are both called "Analytics" in the sidebar.

- **Severity:** low
- **Page:** discoverability/ai-visibility/overview.mdx
- **Before:** `| **Actions** | The prioritised action plan |`
- **Suggested after:** `| **Actions** | The prioritised action plan — see [Recommendations & actions](/discoverability/ai-visibility/recommendations#actions) |`
- **Why:** it is the only tab row without a link, even though its page exists.

- **Severity:** low
- **Page:** support/chat-agent/overview.mdx
- **Before:** `[Build & customize](/support/chat-agent/build) covers the first two and the last; [Channels](/support/chat-agent/channels) and [Deploy](/support/chat-agent/deploy) have their own pages.`
- **Suggested after:** add a "Docs page" column to the six-tab table (Info & Appearance, Knowledge, FAQs, Settings → Build & customize; Channels → Channels; Connect → Deploy) and drop the sentence.
- **Why:** the sentence leaves out FAQs, which build.mdx also covers. A column maps each tab to its page without positional counting.

---

## 6. Headings

- No H1 in any body (✔). No skipped levels (✔). No duplicate headings within a page (✔).
- Generic H2s repeat across pages ("Tabs" ×4, "Availability" ×4, "Deep links" ×2). That's acceptable once 3.1 removes "Availability".

### 6.1 Glossary terms are not headings
- **Severity:** high
- **Page:** reference/glossary.mdx
- **Before:** `**Share of voice** — Of all brand mentions across your tracked prompts, the proportion that were yours.`
- **Suggested after:**
  ```mdx
  ### Share of voice
  Of all brand mentions across your tracked prompts, the proportion that were yours.
  ```
  Do this for every term (about 30). The H2 categories stay.
- **Why:** each term gets an anchor (`#share-of-voice`) that pages and the home-page chip can link to. Terms also show up in the page's table of contents and search.

### 6.2 Competitor heatmap heading level
- **Severity:** low
- **Page:** discoverability/competitors.mdx
- **Before:** `## Competitor heatmap` between `## Benchmark` and `## All competitors`, while the Tabs table lists only Benchmark / All competitors / Deep analysis
- **Suggested after:** if the heatmap belongs to the Benchmark tab, use `### Competitor heatmap` under `## Benchmark`. If not, add it to the tabs table. Content owner to confirm.
- **Why:** H2s on this page otherwise map one-to-one to tabs.

### 6.3 Quickstart's last heading
- **Severity:** low
- **Page:** getting-started/quickstart.mdx
- **Before:** `## 6. Pick your next move`
- **Suggested after:** `## Next steps`, or keep the wording without the number, since it isn't a step.
- **Why:** it is the site-wide footer pattern, and numbering a non-step is misleading.

### 6.4 Pages that open with an H2 and no lead
- **Severity:** low
- **Page:** reference/glossary.mdx, reference/troubleshooting.mdx
- **Before:** frontmatter is followed directly by `## Core terms` / `## Sign-in`
- **Suggested after:** add a one-line lead, for example "Problems grouped by area. If none match, [contact support](/account/contact-support)." for Troubleshooting.
- **Why:** every other page has a lead, and the lead is where the description and context sit for the reader.

### 6.5 Home page heading order (accessibility)
- **Severity:** low
- **Page:** index.mdx
- **Before:** `<h2>Browse by area</h2>` … next section `<h3>From sign-up to your first AI visibility report</h3>` and `<h3>Popular</h3>`
- **Suggested after:** make the split-section headings `<h2>`, adjusting `.bh-quick h3` / `.bh-popular h3` in style.css to keep the look.
- **Why:** screen readers announce these as sub-items of "Browse by area", which they aren't.

### 6.6 Headings with symbols
- **Severity:** low
- **Page:** support/chat-agent/build.mdx (`## Info & Appearance`), support/chat-agent/channels.mdx (`## Cal.com`)
- **Before:** as quoted
- **Suggested after:** no change needed, but verify the generated anchors on a preview before linking to them (see 5.4).
- **Why:** `&` and `.` produce unpredictable slugs.

---

## 7. Image placeholders

There are 35 placeholders, all of the form `{/* IMAGE: … */}`. Each sits between the lead and the first H2, which is a consistent and good pattern. None has alt text yet, and there is no `/images` directory.

Proposed markup when the screenshots exist (Mintlify built-in `Frame`):
```mdx
<Frame caption="Site Audit, Overview tab">
  <img src="/images/search/site-audit-overview.png" alt="Site Audit Overview tab showing the Site Health gauge, category score bars and top priorities" />
</Frame>
```
For light and dark mode: Mintlify supports `className="block dark:hidden"` and `className="hidden dark:block"` image pairs. That matters because `appearance.default` is `system`.

| # | Page | Line | Placed after | Screenshot asked for | Suggested alt text (from page content) | Extra shot worth adding |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | introduction.mdx | 9 | Lead paragraph | Botric workspace dashboard hero | Botric workspace dashboard with Site Health and AI Visibility scores | — (or reuse #12) |
| 2 | getting-started/navigation.mdx | 9 | Lead | Sidebar and top navigation | Workspace sidebar with the workspace switcher and the top bar with breadcrumbs and credit pill | Settings sidebar |
| 3 | getting-started/onboarding.mdx | 9 | Lead | Onboarding wizard, step 1 | Onboarding step 1 with Workspace name, Website URL and Target market fields | Steps 2–4 under each H2 |
| 4 | workspace/dashboard.mdx | 9 | Lead | Workspace dashboard | Workspace dashboard with date range, summary stats, Site Health and AI Visibility cards | — |
| 5 | workspace/brand-profile.mdx | 11 | Second lead paragraph | Brand Profile page | Brand Profile page with brand name, summary, core topics and competitors | Sync result modal |
| 6 | workspace/knowledge-source.mdx | 9 | Lead | Knowledge Source page | Knowledge Source page with Total items, Knowledge sources, Training progress and Linked agents counters | Add item picker |
| 7 | workspace/reports.mdx | 9 | Lead | Reports page | Reports page with site picker and Monthly Reports, GEO history and Site Audit history tabs | — |
| 8 | workspace/analytics.mdx | 9 | Lead | Analytics page, AI Traffic tab | Analytics AI Traffic tab with AI visitors, share of traffic donut and by-platform breakdown | — |
| 9 | workspace/integrations.mdx | 9 | Lead | Integrations page | Integrations page with Google Search Console and Google Analytics tiles | — |
| 10 | search/site-audit.mdx | 11 | Second lead paragraph | Site Audit report, Overview tab | Site Audit Overview tab with the Site Health gauge and category scores | Technical Audit issue expanded |
| 11 | search/geo-audit.mdx | 9 | Lead | GEO Audit report | GEO Audit report with overall citability score, band and section breakdown | Query intent radar |
| 12 | discoverability/ai-visibility/overview.mdx | 9 | Lead | AI Visibility overview, hero score | AI Visibility overview with the GEO score gauge, last scan date and prompts tested | Progress banner mid-run |
| 13 | discoverability/ai-visibility/prompts.mdx | 9 | Lead | Prompts tab | Prompts tab listing prompts with per-platform outcomes and filters | Open answer detail |
| 14 | discoverability/ai-visibility/content-gaps.mdx | 11 | Badge paragraph | Content Gaps tab | Content Gaps tab with gaps ranked by impact | — |
| 15 | discoverability/ai-visibility/recommendations.mdx | 9 | Lead | Recommendations tab | Recommendations tab with impact levels and expected improvement | Actions tab |
| 16 | discoverability/prompt-research.mdx | 9 | Lead | Prompt Research page | Prompt Research with Your topics, Suggested topics and a prompt basket | — |
| 17 | discoverability/citations.mdx | 9 | Lead | Citations page | Citations page with citation domains ranked and classified by type | — |
| 18 | discoverability/competitors.mdx | 9 | Lead | Competitors benchmark | Competitors Benchmark tab comparing GEO score and mentions per competitor | Gap matrix |
| 19 | content/content-brain.mdx | 9 | Lead | Content Brain build screen | Content Brain build screen showing the four signals and their status | — |
| 20 | content/blog-agent.mdx | 9 | Lead | **Content Studio**, Discover tab | Blog Agent Discover tab with ranked topic ideas | Blog audit scores. **Check:** "Content Studio" appears nowhere else in the docs; align it with the UI name |
| 21 | content/page-agent.mdx | 9 | Lead | Page Agent, page list | Page Agent page list with audit score and issue count per page | Fix report |
| 22 | support/chat-agent/overview.mdx | 9 | Lead | Chat agent on a website | Botric chat widget open on a customer website | Agent list |
| 23 | support/chat-agent/build.mdx | 9 | Lead | Chat agent Info & Appearance tab | Info & Appearance tab with the form and live preview side by side | — |
| 24 | support/chat-agent/channels.mdx | 9 | Lead | Channels tab | Channels tab with toggles for Ticket System, Lead Generation, Web Agent, Cal.com and Exit Intent | — |
| 25 | support/chat-agent/deploy.mdx | 9 | Lead | Connect tab with embed code | Connect tab showing the Widget embed snippet and copy button | — |
| 26 | support/chat-agent/analytics.mdx | 9 | Lead | Chat agent analytics | Chat agent analytics with headline metrics and answer quality buckets | — |
| 27 | support/conversations.mdx | 11 | Badge paragraph | Conversations page | Conversations page with Logs, Tickets, Leads and Calls tabs | — |
| 28 | account/profile.mdx | 9 | Lead | Profile settings | Settings → Profile with name, email and organization fields | — |
| 29 | account/workspaces.mdx | 9 | Lead | Workspaces settings | Settings → Workspaces listing workspaces with rename and delete actions | — |
| 30 | account/manage-admins.mdx | 9 | Lead | Manage admins | Settings → Manage Admins member list with roles and statuses | — |
| 31 | account/plans.mdx | 9 | Lead | Plans page | Settings → Plans comparing Free, Bit, Byte and Infinity | — |
| 32 | account/subscription.mdx | 9 | Lead | Subscription page | Settings → Subscription with status, renewal dates and payment method | — |
| 33 | account/credits.mdx | 11 | Credit-pill paragraph | Credits page | Settings → Credits with balance, feature costs and transaction history | — |
| 34 | account/invoices.mdx | 9 | Lead | Invoices page | Settings → Invoices list with date, type, amount and status | — |
| 35 | account/contact-support.mdx | 9 | Lead | Contact support form | Contact Support form with problem type, severity and workspace fields | — |

### 7.1 Placeholders give no alt text, file path or theme guidance
- **Severity:** medium
- **Page:** all 35 above
- **Before:** `{/* IMAGE: Site Audit report, Overview tab */}`
- **Suggested after:** extend the placeholder convention in the README to `{/* IMAGE: path=/images/search/site-audit-overview.png | alt="…" | caption="…" */}` so whoever captures screenshots knows the file name, alt text and caption. Store files under `/images/<group>/`.
- **Why:** alt text written later is usually skipped, which fails the WCAG AA target in the role checklist.

### 7.2 Multi-step and multi-tab pages get one shot
- **Severity:** low
- **Page:** onboarding.mdx, site-audit.mdx, recommendations.mdx (see the "Extra shot" column)
- **Before:** one placeholder at the top
- **Suggested after:** add placeholders inside the relevant H2 or H3 sections (for example, one per onboarding step).
- **Why:** a single wizard screenshot of step 1 doesn't help the reader at step 3.

---

## 8. Glossary links

The glossary is linked from only introduction.mdx and index.mdx. 6.1 is a prerequisite: terms need anchors before pages can link to them. Convention: link the **first use** of a term on each page; don't repeat the link.

### 8.1 Terms used without a link (first occurrence per page)
- **Severity:** medium
- **Page:** listed below
- **Before → Suggested after (examples):**
  - discoverability/competitors.mdx: `**Share of voice** turns raw mentions into proportions` → `[**Share of voice**](/reference/glossary#share-of-voice) turns raw mentions into proportions`
  - discoverability/ai-visibility/overview.mdx: `## The GEO score` section, first sentence `Your headline number, 0–100, on a gauge.` → add `([what GEO means](/reference/glossary#geo-generative-engine-optimization))`
  - discoverability/ai-visibility/content-gaps.mdx: `A content gap is a prompt where the AI had an answer and it wasn't yours.` → keep the definition and add the link: `See also [Positioning gap](/reference/glossary#positioning-gap).`
  - search/geo-audit.mdx: `<Accordion title="Trust stack">`, `**Hallucination bait**`, `**Content decay**` → link each to its glossary anchor after 3.5 turns these into headings
  - discoverability/ai-visibility/prompts.mdx: `- **Tracked prompts** are generated and refilled…` / `- **Add-on prompts** are yours…` → link to `#tracked-prompt` / `#add-on-prompt`
  - workspace/knowledge-source.mdx: `A knowledge source is the material…` → link to `#knowledge-source`
  - account/invoices.mdx: `- **Proration** — the balancing charge…` → link to `#proration`
  - workspace/dashboard.mdx: `the GEO insights section breaks out mention rate` → `[mention rate](/reference/glossary#mention-rate)`
  - content/blog-agent.mdx: `| **Citability** | Would an AI engine quote this as a source? |` → link `#citability`
- **Why:** the glossary exists, but readers never reach it from where the terms appear.

### 8.2 Terms used in the docs but missing from the glossary
- **Severity:** low
- **Page:** reference/glossary.mdx
- **Before:** not present
- **Suggested after:** consider adding these (definitions to come from the content owner, not invented here): Content Agent, Chat Agent, Prompt Explorer, Prompt Research, Priority fixes, Potential gain, Impact level (Critical/High/Medium/Low), SERP Intelligence, Channel, Allowed domains, Get Started checklist, Upgrade badge.
- **Why:** each is used on 2+ pages as a named concept.

### 8.3 Consider Mintlify's `<Tooltip>` for the 5 core terms
- **Severity:** low
- **Page:** introduction.mdx, quickstart.mdx, dashboard.mdx
- **Before:** `- **AI Visibility (GEO)** — 0–100, from the latest GEO run.`
- **Suggested after:** `- <Tooltip tip="Generative Engine Optimization: being named and cited in AI answers.">**AI Visibility (GEO)**</Tooltip> — 0–100, …` (the tooltip text is taken from the glossary)
- **Why:** first-time readers on entry pages get the definition in place without leaving the flow.

### 8.4 Cross-page vocabulary mismatches (hand-off to the wording agent)
- **Severity:** low
- **Page:** discoverability/ai-visibility/prompts.mdx
- **Before:** the filter list includes `…Adjacent, Direct, General.` and the glossary also includes "general", but the `## Intent types` table stops at `| **Direct** | Straightforward product questions |`
- **Suggested after:** add a `| **General** | … |` row (wording for the content owner) or remove "General" from both lists.
- **Why:** the same term lists should match wherever they appear.

---

## Appendix: snippet candidates (Mintlify `/snippets`, imported with `import X from '/snippets/x.mdx'`)

| Snippet | Currently duplicated in | Drift already visible? |
| --- | --- | --- |
| `roles-table.mdx` | account/profile.mdx, account/manage-admins.mdx | **Yes**: `| **Member** | Use the product; no workspace rename or delete |` vs `| **Member** | Full product access; no workspace rename or delete |` |
| `geo-billing-rule.mdx` | account/credits, reference/credits, prompts, overview, core-concepts | **Yes**: 5 wordings, 3 callout types |
| `score-bands.mdx` | workspace/dashboard, search/site-audit, ai-visibility/overview (plus a sentence in the glossary) | Overview adds a column (can be a prop) |
| `tracked-prompt-caps.mdx` | account/plans, reference/credits | Not yet |
| `feature-costs.mdx` | account/credits, reference/credits | Columns differ (2 vs 3) |
| `widget-modes.mdx` | support/chat-agent/build (table), support/chat-agent/deploy (cards) | Same 3 descriptions, verbatim |
| `knowledge-training-states.mdx` | workspace/knowledge-source, support/chat-agent/build | Same 3 banners, different order |
| `ai-platforms.mdx` | ai-visibility/overview, ai-visibility/prompts, glossary ("Answer engine") | Not yet; one list to update when platforms change |
| `chat-widget-troubleshooting.mdx` | support/chat-agent/deploy, reference/troubleshooting | Already worded differently |

*Severity tally: high 3 (1.1, 3.2 + appendix, 6.1) · medium 16 · low 29 (each Before/After block counted once).*
