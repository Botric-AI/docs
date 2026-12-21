# Content review 05 — Workspace

Proposals for the six existing Workspace pages, plus one new page that has already been written (`workspace/ask.mdx`). None of the existing `.mdx` files have been changed.

## Legend

- **[ ] approve / [ ] reject** — tick one per change. Approved changes are applied as find-and-replace: each **Before** block is copied word for word from the current `.mdx` and appears only once in its file. Changes within a page don't overlap.
- **Type** — accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **NEEDS PRODUCT OWNER** — neither the live app nor the code settles it, so the affected text is kept as it is. Approving means "ask the product owner".
- **Source** — `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `W/` = `app/(dashboard)/w/[workspaceId]/`. `MR/` = `app/(dashboard)/monthly-report/_components/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). Where the live app and the code disagree, the live app wins.
- Resolved decisions from live-app-facts.md are applied as final: setup cards replace the Get Started checklist (1); the lowest score band is "Needs improvement" (7); Ask gets its own page (10).

## Summary

- [ ] **36 changes** across 6 pages
  - workspace/dashboard.mdx: 8
  - workspace/brand-profile.mdx: 5
  - workspace/knowledge-source.mdx: 7
  - workspace/reports.mdx: 4
  - workspace/analytics.mdx: 5
  - workspace/integrations.mdx: 7
- [ ] **1 new page:** workspace/ask.mdx (needs adding to `docs.json`, see "New pages")
- [ ] **1 tagged NEEDS PRODUCT OWNER** (brand-profile #2, the "Chat agent theming" cell only)
- Unverified claims left word for word (no change proposed): knowledge-source "Audio/Video — transcribed and indexed"; knowledge-source "Deleting an item also removes its embeddings, so the agent stops answering from it immediately"; knowledge-source auto-generated FAQs "edit, delete or regenerate"; brand-profile "existing reports keep the profile they were run with".

---

## workspace/dashboard.mdx

### 1. Description names what's really on the page  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
description: The single view of your site health, AI visibility, traffic and engagement.
```
- **After:**
```mdx
description: Your workspace at a glance — setup steps, AI mentions, share of voice, fixes, your two scores, AI traffic and chat activity.
```
- **Why:** The dashboard has no "site health" element, and the description left out the setup cards and the top row.
- **Source:** W/dashboard/_components/dashboard-content.tsx:74-180; live app (Dashboard)

### 2. Setup cards replace the date range; the window is fixed at 30 days  — [ ] approve  [ ] reject
- **Where:** Date range
- **Type:** accuracy / missing
- **Before:**
```mdx
## Date range

A selector at the top scopes the time-based cards. Options are **Last 7 days**, **Last 30 days**, **Last 90 days** and **All time**. Score cards compare against the previous audit, run or period — the delta is labelled *vs prev. audit*, *vs prev. run* or *vs prev. period*.
```
- **After:**
```mdx
## Set up your workspace

Until your workspace is fully set up, four cards sit at the top of the dashboard under **Set up your workspace**, with your progress shown as *N of 4 done*:

| Step | Button | What it opens |
| --- | --- | --- |
| See Agents Traffic | **Connect GA4** | The [Google Analytics connection](/workspace/integrations#connecting-google-analytics) |
| Connect Search Console | **Connect GSC** | The [Search Console connection](/workspace/integrations#connecting-google-search-console) |
| Launch Chat Agent | **Launch** | [Chat Agent](/support/chat-agent/overview) |
| Generate a Blog | **Generate** | [Blog Agent](/content/blog-agent) |

**Skip** moves a card to the back of the stack. A step your plan doesn't include shows **Upgrade** instead and opens [Plans](/account/plans). When all four are done, the cards shrink to a one-line **Setup complete** message you can dismiss.

## Time window

The dashboard always shows the last 30 days. There's no date picker. A few figures use their own window, and their labels say so — for example **AI Agent Visits · 7d**. Changes are measured against your previous run or audit, or the previous 7 days for agent visits.

While your first Site Audit and AI Visibility runs are going, the cards show their progress and fill in on their own, usually within a few minutes.
```
- **Why:** There's no date selector: the range is fixed at 30 days. The old Get Started checklist now lives on the dashboard as four setup cards (resolved decision 1), and the docs never described them.
- **Source:** W/dashboard/_components/dashboard-content.tsx:38, 75-76; W/dashboard/_components/setup-deck.tsx:51-94, 147-154, 182-206, 223-231, 321-341; W/dashboard/_components/summary-stats.tsx:339, 419; W/dashboard/_components/visibility-panels.tsx:72-73, 195-206

### 3. The real top row, plus the Site profile card  — [ ] approve  [ ] reject
- **Where:** Summary stats
- **Type:** accuracy / missing
- **Before:**
```mdx
## Summary stats

The top row carries the headline counters: chat sessions, leads, tickets and bookings for the selected range. Chat-related figures appear only on plans that include a chat agent.
```
- **After:**
```mdx
## Top row

The strip across the top gives you the headline numbers:

| Figure | What it shows |
| --- | --- |
| **AI Mention Rate** | How often AI answers mention you in your latest AI Visibility run, and the change since the previous run |
| **AI Agent Visits · 7d** | Visits from AI assistants over the last 7 days, from Google Analytics. Until GA4 is connected, it shows **Connect GA4**. On plans without traffic analytics, it links to **View plans** |
| **Share of Voice** | Your share of all brand mentions in the latest run, your rank (for example *#8 of 11*) and which brand leads |
| **Fixes** | Open issues from your latest Site Audit, split into critical, high and other. **Fix now** opens the audit |
| **Support · 30d** | Chats, leads and tickets from your chat agent, with **Open Chat Agent**. Only on plans that include a chat agent |

## Site profile

**Site profile** shows four numbers for your website: **Domain Authority** (0–100), **Backlinks**, **Organic Traffic** (estimated monthly search visits) and **Referring Domains**. Botric fetches them when the workspace is created, so they appear before your first scan finishes. If there's no data for your domain, the card is hidden.
```
- **Why:** The top row shows mention rate, agent visits, share of voice and fixes, not chat counters. Chats, leads and tickets are one extra cell, and bookings aren't in the top row. The Site profile card wasn't documented.
- **Source:** W/dashboard/_components/summary-stats.tsx:41-47, 301-347, 354-430, 433-533, 536-608, 611-645; W/dashboard/_components/site-profile-card.tsx:9-25, 35-50; live app (Dashboard: top row, Site profile)

### 4. Needs Attention: the card's name and every alert type  — [ ] approve  [ ] reject
- **Where:** Alerts
- **Type:** accuracy
- **Before:**
```mdx
## Alerts

Anything that needs your attention right now — a failed run, a critical audit issue, a knowledge source that didn't train — surfaces here with a link to the page that fixes it.
```
- **After:**
```mdx
## Needs Attention

The **Needs Attention** card lists what needs you now. Each alert has a **View** link to the page that fixes it. Alerts cover:

- Critical issues in your latest Site Audit
- An audit that's overdue
- A low AI visibility score
- Prompts where you lost visibility
- A failed run
- Knowledge source items that failed to train

When there's nothing to fix, the card says **Everything looks good. No alerts right now.**
```
- **Why:** The card is titled "Needs Attention", and the old text listed only three of the six alert types.
- **Source:** W/dashboard/_components/alerts-card.tsx:18-37, 46, 62-67, 109; live app (Needs Attention: "Audit overdue", "Your site has low AI visibility")

### 5. Score cards: AI Visibility first, "Site Audit" not "Site Health", the insight cards below  — [ ] approve  [ ] reject
- **Where:** Site Health; AI Visibility (GEO)
- **Type:** accuracy / missing
- **Before:**
```mdx
## Site Health

Your Site Audit score out of 100, from the most recent completed audit.

| Score | Band |
| --- | --- |
| 90–100 | Excellent |
| 80–89 | Good |
| 70–79 | Fair |
| 0–69 | Needs improvement |

Selecting the card opens the full [Site Audit](/search/site-audit) report.

## AI Visibility (GEO)

Your GEO score out of 100, from the most recent completed GEO run, using the same bands as Site Health. Below it, the GEO insights section breaks out mention rate, the platforms you were tested on, and your most urgent content gaps.

Selecting the card opens [AI Visibility](/discoverability/ai-visibility/overview).

<Tip>
  Both headline cards have a **What is this?** explainer if you're sharing the dashboard with someone new to the terminology.
</Tip>
```
- **After:**
```mdx
## AI Visibility (GEO)

Your AI Visibility score out of 100, from your latest completed run, with its band and how it moved since the last run. Below the score:

- **AI sources cite you** — how many of the sources cited in AI answers mention you, out of all the sources cited.
- **Content gaps** — the [content gaps](/discoverability/ai-visibility/content-gaps) competitors win on.
- **AI engines tested** — how many AI platforms the run asked.

**What moves this score** lists your next actions. Close content gaps opens the [AI Visibility overview](/discoverability/ai-visibility/overview). Get cited by sources that skip you opens [Citations](/discoverability/citations). Prompts tracked each run opens [Prompts](/discoverability/ai-visibility/prompts).

## Site Audit

Your Site Audit score out of 100, from your latest completed audit, with its band and how it moved since the last audit. The card also shows:

- **Category scores** — Indexability, Crawl & Security, AI Crawlability and AI Readiness.
- **Open issues** — critical, high-priority and other issues, each with a **Fix** or **Review** link to the full [Site Audit](/search/site-audit) report.

## Score bands

Both scores use the same bands:

| Score | Band |
| --- | --- |
| 90–100 | Excellent |
| 80–89 | Good |
| 70–79 | Fair |
| 0–69 | Needs improvement |

If your workspace has more than one site, both cards also list your **Other sites** with their scores.

## Top prompts, brand perception and competitors

After your first AI Visibility run finishes, three more cards appear:

- **Top AI Prompts Mentioning You** — the prompts where AI answers name you, tagged by type, for example Branded, Comparison or General.
- **Brand Perception** — how AI engines describe you, including how clear your positioning is. **Edit Brand Profile →** opens your [Brand Profile](/workspace/brand-profile).
- **Where You Rank vs Competitors** — your score next to your competitors', per AI platform.
```
- **Why:** The panel is titled "Site Audit"; nothing on the dashboard says "Site Health". The panels sit GEO first, and the panel itself isn't a link: its rows are. "What is this?" only exists on the Analytics page, so the Tip goes. The figures, category scores and the three insight cards weren't documented. The lowest band stays "Needs improvement" (resolved decision 7). Flag for the product team: the dashboard panel still says "Poor" for 0–69, while AI Visibility says "Needs improvement".
- **Source:** W/dashboard/_components/visibility-panels.tsx:162-193, 288-352, 417-477; W/dashboard/_components/utils.ts:13-18; W/dashboard/_components/geo-insights-section.tsx:142-212; W/geo-agent/_components/top-ai-prompts-card.tsx:51; W/geo-agent/_components/brand-perception/brand-perception-overview.tsx:88, 107, 115; W/geo-agent/_components/competitor-heatmap.tsx:153; W/analytics/_components/analytics-section-parts.tsx:292; live app (Dashboard: AI Visibility card, Site Audit card, Top AI Prompts, Brand Perception; "Poor" vs "Needs improvement")

### 6. AI Traffic card, plus the Blog Agent cards  — [ ] approve  [ ] reject
- **Where:** AI traffic summary
- **Type:** accuracy / missing
- **Before:**
```mdx
## AI traffic summary

Once [Google Analytics is connected](/workspace/integrations), this card shows how much of your traffic arrived from AI assistants — ChatGPT, Perplexity, Gemini and others — and how that share is trending. Without a connection it prompts you to connect GA4.
```
- **After:**
```mdx
## AI Traffic

Once [Google Analytics is connected](/workspace/integrations#connecting-google-analytics), the **AI Traffic** card charts visits from AI assistants — ChatGPT, Perplexity, Gemini and others — over the last 30 days. Beside the chart you see **AI sessions**, **Share of all traffic** and **Top assistant**. **Open Analytics** takes you to the full [Analytics](/workspace/analytics) page.

Without a connection, the card shows **Connect GA4**. On plans without traffic analytics, it's hidden.

## Blog Agent

On plans that include the Content Agent, two cards show your [Blog Agent](/content/blog-agent) work: **Blog Agent · Saved topics** and **Blog Agent · Topic ideas**.
```
- **Why:** These are the card's title and figures. On plans without traffic analytics the card is hidden, not a prompt. The link now lands on the right section. The Blog Agent cards weren't documented.
- **Source:** W/dashboard/_components/ai-traffic-summary-card.tsx:85-106, 134-186, 207-245; W/dashboard/_components/dashboard-content.tsx:105-114; W/dashboard/_components/blog-agent-cards.tsx:156, 206

### 7. Chat and support: the real card list and the locked state  — [ ] approve  [ ] reject
- **Where:** Engagement
- **Type:** accuracy
- **Before:**
```mdx
## Engagement

Present when your plan includes a chat agent:

- **Chat agents** — how many you have and their status.
- **Knowledge sources** — how many items are trained.
- **Sessions trend** — chat sessions per agent over time.
- **Leads trend** — leads captured per day.
- **Tickets and bookings** — support requests and meetings booked.
- **Location usage** — where your visitors are.
- **Most asked questions** — what visitors keep asking, which is the fastest signal for what to add to your knowledge base.
- **Recent conversations** — the latest sessions, with a link into [Conversations](/support/conversations).

<Note>
  On plans without chat agents, the engagement cards are replaced by an upgrade prompt. Site Health, AI Visibility and traffic remain available.
</Note>
```
- **After:**
```mdx
## Chat and support

On plans that include a chat agent, the bottom of the dashboard covers your chat agents and what visitors do with them:

- **Chat Agents** — your agents and their status, or a prompt to create your first one.
- **Sites citing you** — the sites AI assistants cite when they mention you, with a link to [Citations](/discoverability/citations).

Once you have a chat agent, these cards follow:

- **Chat Sessions Trends** — chat sessions per agent over time.
- **Conversation Trends** — questions asked across all your chat agents.
- **Leads Trend** — contacts captured in chat.
- **Tickets & Bookings** — requests handed to your team or meetings booked in chat.
- **Visitor Distribution by Country** — where your visitors are.
- **Conversation Categories** — what visitors ask about.
- **Most Asked Questions** — what visitors keep asking. It's the fastest signal for what to add to your [knowledge base](/workspace/knowledge-source).
- **Recent Conversations** — the latest sessions, with a link into [Conversations](/support/conversations).

<Note>
  On plans without a chat agent, these cards are blurred behind **Unlock Chat & Content Agent analytics**, with an **Upgrade to unlock** button. Your scores, alerts and traffic stay available.
</Note>
```
- **Why:** The Knowledge sources card is switched off in the code, the other card names were out of date, and Sites citing you and Conversation Categories were missing. Until the first agent exists only the top two cards show. The locked state now uses the app's labels.
- **Source:** W/dashboard/_components/dashboard-content.tsx:56-59, 116-179; W/dashboard/_components/chat-agents-card.tsx:53; W/dashboard/_components/citations-card.tsx:82-103; W/dashboard/_components/sessions-trend-chart.tsx:87; W/dashboard/_components/conversation-trends.tsx:72-75; W/dashboard/_components/leads-trend-chart.tsx:43-44; W/dashboard/_components/engagement-chart.tsx:63-64; W/dashboard/_components/location-usage-card.tsx:34; W/dashboard/_components/conversation-categories.tsx:73-74; W/dashboard/_components/most-asked-questions.tsx:43; W/dashboard/_components/recent-conversations.tsx:49; W/dashboard/_components/locked-analytics.tsx:38-57

### 8. Next steps: no "Site Health" score  — [ ] approve  [ ] reject
- **Where:** Next steps (Site Audit card)
- **Type:** consistency
- **Before:**
```mdx
    Dig into the technical issues behind your Site Health score.
```
- **After:**
```mdx
    Dig into the technical issues behind your Site Audit score.
```
- **Why:** Matches the panel name used everywhere else on the page (change 5).
- **Source:** W/dashboard/_components/visibility-panels.tsx:437

---

## workspace/brand-profile.mdx

### 1. Description lists every field  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** missing
- **Before:**
```mdx
description: The brand context every Botric agent reads — name, summary, topics, market, colours and competitors.
```
- **After:**
```mdx
description: The brand context every Botric agent reads — name, market, prompt language, summary, topics, colours, other names and competitors.
```
- **Why:** Prompt language and other names are on the page but weren't in the description.
- **Source:** W/brand-profile/_components/brand-profile-client.tsx:901-1020; live app (Brand Profile fields)

### 2. Field table: real labels, two missing fields, no topic weights  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (Brand Colors "Used by" cell only)
- **Where:** What it contains; Topic weights; Target market
- **Type:** accuracy / missing
- **Before:**
```mdx
## What it contains

| Field | Used by |
| --- | --- |
| **Brand name** | Mention matching in AI answers, prompt phrasing |
| **Brand summary** | Brand perception scoring — what the models *should* be saying |
| **Core topics** (up to 5, weighted) | Prompt generation, competitor discovery, content topics |
| **Target market** | Which country's AI results are measured |
| **Brand colours** | Chat agent theming |
| **Competitors** | Benchmarking, share of voice, gap analysis |

### Topic weights

Each core topic carries a weight, and the weights always total 100%. Add a topic and it's seeded from the average of your existing weights, then the whole set is renormalised — the first topic absorbs any rounding difference. Weights let you tell Botric that one line of business matters more than another.

### Target market

A single country. It anchors competitor discovery and prompt generation, and your GEO scores are reported for that market. Change it and re-run AI Visibility to see results for the new market.
```
- **After:**
```mdx
## What it contains

| Field | Used by |
| --- | --- |
| **Brand/Website Name** | Mention matching in AI answers, prompt phrasing |
| **Where are your customers** | Which country's AI results are measured |
| **Prompt language** | The language your prompts are written in |
| **Summary** | Brand perception scoring — what the models *should* be saying |
| **Topics** (up to 5, at least 1) | Prompt generation, competitor discovery, content topics |
| **Brand Colors** (Primary, Secondary, Accent) | Chat agent theming |
| **Other names you're known by** (optional, up to 10) | Mention matching — an AI answer that uses one counts as mentioning you |
| **Competitors** | Benchmarking, share of voice, gap analysis |

### Where are your customers

A single country. It anchors competitor discovery and prompt generation, and your GEO scores are reported for that market. Change it and re-run AI Visibility to see results for the new market.

### Prompt language

Botric writes your prompts in this language, so AI engines answer in it too. A change applies from the next run. Locked and add-on prompts keep their wording.

### Topics

Botric generates your customer intents from your topics. You can have up to five, and you need at least one to save. Botric balances your topics against each other automatically.

### Other names you're known by

Add the short forms, abbreviations and former names people actually write. When an AI answer uses any of them, Botric counts it as a mention of you. Leave it empty if your full name is the only one you go by.
```
- **Why:** These are the labels on screen ("Brand Colors" keeps the app's US spelling as a UI label). Prompt language and Other names you're known by were missing. Topic weights are worked out in the background, and nothing on the page shows or edits them, so readers can't use them to "tell Botric" anything. The heading "Target market" becomes the field's real label. **NEEDS PRODUCT OWNER:** the "Chat agent theming" cell is kept word for word. In the frontend, the chat agent's colour defaults to #2662D9 and never reads the brand profile, so this may be wrong. Please confirm what Brand Colors are used for.
- **Source:** W/brand-profile/_components/brand-profile-client.tsx:67, 150-173, 266, 901-1020; lib/brand-aliases.ts:14; lib/brand-aliases-field.tsx:33, 53-60; W/chat-agent/[chatbotId]/_components/info-appearance-tab.tsx:107, 200; live app (Brand Profile fields)

### 3. "Save changes", the unsaved-changes bar and competitor edits  — [ ] approve  [ ] reject
- **Where:** Editing
- **Type:** accuracy
- **Before:**
```mdx
Change any field and choose **Save**. Changes take effect on the next run — existing reports keep the profile they were run with.
```
- **After:**
```mdx
Change any field and choose **Save changes**. Until you save, a bar at the top reads **You have unsaved changes**, with **Discard** to undo them. Competitor edits are held the same way and saved together with everything else. Changes take effect on the next run — existing reports keep the profile they were run with.
```
- **Why:** The button is **Save changes**. The page didn't say that competitor edits wait for the same save.
- **Source:** W/brand-profile/_components/brand-profile-client.tsx:879-886, 1048-1074; W/brand-profile/_components/competitors-section.tsx:47-51; live app (Brand Profile buttons)

### 4. Business Profile Sync saves straight away; real result messages  — [ ] approve  [ ] reject
- **Where:** Sync from your website
- **Type:** accuracy
- **Before:**
```mdx
## Sync from your website

**Sync** re-reads your live website and proposes an updated profile. The result modal tells you:

- Whether a **new** profile was created or an existing one updated.
- **Which fields changed** — brand name, summary, core services, website.
- Whether the **competitor list was refreshed**.

Sync is the right move after a rebrand, a repositioning, or a significant site rewrite.
```
- **After:**
```mdx
## Sync from your website

**Business Profile Sync** re-checks your live website for changes. Confirm with **Sync** — it can take a few minutes. If your business has changed, Botric updates and saves your profile straight away and refreshes your competitors to match your topics. Your countries, prompt language and brand colours are kept, and so are competitors you added yourself.

The result tells you one of two things:

- **Profile updated** — with **What changed** (for example Brand name, Summary, Core services or Website) and whether your competitors were refreshed.
- **Nothing new detected** — your profile is already up to date.

Sync is the right move after a rebrand, a repositioning, or a significant site rewrite.
```
- **Why:** The button is **Business Profile Sync**. It saves the new profile rather than proposing one. Countries, language, colours and hand-added competitors survive it. These are the dialog's real titles.
- **Source:** W/brand-profile/_components/brand-profile-client.tsx:129-134, 687-718, 866-878, 1036-1044, 1081-1134; live app (Brand Profile buttons)

### 5. Competitors: real controls; no Regenerate button  — [ ] approve  [ ] reject
- **Where:** Competitors
- **Type:** accuracy
- **Before:**
```mdx
The competitors section lists everyone you're benchmarked against.

- **Add** a competitor by name and website. Manually added competitors are marked and survive a sync or regenerate — Botric won't replace them with freshly generated ones.
- **Remove** any competitor you no longer care about.
- **Regenerate** to have Botric find a fresh set from your current topics. Your manual entries are kept and the list is de-duplicated by name and domain.
```
- **After:**
```mdx
The **Competitors** section lists everyone you're benchmarked against.

- **Add competitor** — enter a name and website. If you have more than one topic, also pick the topic it **Competes on**. Competitors you add yourself are kept when you sync — Botric won't replace them with freshly generated ones.
- **Remove** a competitor with the **×** on its chip.
- **Fetch competitors** appears when the list is empty. It finds a fresh set from your current topics without re-reading your site.

Duplicates (same name and website) are dropped. Competitor changes are saved when you choose **Save changes**.
```
- **Why:** There's no Regenerate button. **Fetch competitors** only shows on an empty list. The add form asks for a topic when you have several, and nothing on screen marks a competitor as manual.
- **Source:** W/brand-profile/_components/competitors-section.tsx:60-64, 99-130, 151-224; W/brand-profile/_components/brand-profile-client.tsx:102-119, 728-760; live app (Competitors: "Add competitor")

---

## workspace/knowledge-source.mdx

### 1. Counters in the app's order; one card per knowledge source  — [ ] approve  [ ] reject
- **Where:** The page at a glance
- **Type:** accuracy
- **Before:**
```mdx
## The page at a glance

Four counters sit at the top: **Total items**, **Knowledge sources**, **Training progress** and **Linked agents**. Below them, each source type has its own list.
```
- **After:**
```mdx
## The page at a glance

The page is headed **Knowledge Sources**. Once you have a source, four counters sit at the top: **Knowledge Sources**, **Total Items**, **Training Progress** (items trained out of the total) and **Linked Agents**.

Below them, each knowledge source has its own card. The card shows how many items of each type it holds, its size, when it last synced and how many chatbots use it. Open the card to see its **Knowledge Items**, grouped by type.
```
- **Why:** The counters come in a different order and casing. Items belong to a named knowledge source, not to one list per type.
- **Source:** W/knowledge-source/_components/knowledge-source-client.tsx:244-248, 364-426, 748-803; live app (Knowledge Source)

### 2. Plan gates: knowledge sources need a paid plan; audio and video need Byte or Infinity  — [ ] approve  [ ] reject
- **Where:** Source types (Note)
- **Type:** missing
- **Before:**
```mdx
<Note>
  **Audio** and **Video** require a plan with video/audio knowledge. On plans without it, those tiles show an upgrade badge.
</Note>
```
- **After:**
```mdx
<Note>
  Creating a knowledge source needs a paid plan. On Free, **Add Knowledge Source** shows an upgrade badge. **Audio** and **Video** need the Byte or Infinity plan. On other plans, those tiles show an upgrade badge.
</Note>
```
- **Why:** The paid-plan gate on the main button wasn't documented. The plan table names the plans with video/audio knowledge.
- **Source:** W/knowledge-source/_components/knowledge-source-client.tsx:123-124, 752-769; live app (Plans table: Video/Audio Knowledge — Byte, Infinity)

### 3. Steps start by creating a knowledge source  — [ ] approve  [ ] reject
- **Where:** Adding a source
- **Type:** missing / clarity
- **Before:**
```mdx
<Steps>
  <Step title="Choose Add item">
    Pick a source type from the picker.
  </Step>
  <Step title="Provide the content">
    Enter a URL, paste text, write a Q&A pair, or drag files onto the drop zone.
  </Step>
  <Step title="Wait for training">
    Each item is chunked and embedded. Training progress is shown per item; large files and long media take longer.
  </Step>
</Steps>
```
- **After:**
```mdx
<Steps>
  <Step title="Create a knowledge source">
    Choose **Add Knowledge Source**. Give it a **Name** and, if you like, a **Description**, then choose **Create**.
  </Step>
  <Step title="Choose Add Item">
    On the source's card, choose **Add Item** and pick a type: Website, Text, FAQ, File, Audio or Video.
  </Step>
  <Step title="Provide the content">
    Enter a URL, paste text, write question-and-answer pairs, or drag files onto the drop zone.
  </Step>
  <Step title="Wait for training">
    Botric reads and indexes each item. The **Training Progress** counter shows how many items are done. Large files and long media take longer.
  </Step>
</Steps>
```
- **Why:** Items live inside a named knowledge source, so a new user couldn't follow the old steps. "Chunked and embedded" is developer jargon.
- **Source:** W/knowledge-source/_components/knowledge-source-client.tsx:74-84, 116, 514-566, 617, 767, 786-790; live app (Knowledge Source: "Add Knowledge Source", "Add Item")

### 4. Per-type details: Fetch Links, limits, and the missing Text and media types  — [ ] approve  [ ] reject
- **Where:** Websites; FAQs; Files
- **Type:** accuracy / missing
- **Before:**
```mdx
### Websites

Give Botric a URL and it crawls and indexes the page. Use your most authoritative pages — product, pricing, docs, policies.

### FAQs

The most precise source type. If a specific question keeps coming up in [Conversations](/support/conversations), write it as an FAQ and the agent will answer it consistently.

### Files

Drag and drop, or browse. Supported: PDF, DOCX, PPTX, TXT and MD.
```
- **After:**
```mdx
### Websites

Enter a URL and choose **Fetch Links**. Botric finds the pages on that site and suggests a selection. Pick the ones to add — up to 100 per website. Use your most authoritative pages — product, pricing, docs, policies.

Each website shows how many of its pages are **Synced**, **In Progress** or **Failed**.

### Text

Paste up to 25,000 characters of plain text — useful for policies or answers that don't live on a web page.

### FAQs

The most precise source type. Add question-and-answer pairs; each answer can be up to 1,000 characters. If a specific question keeps coming up in [Conversations](/support/conversations), write it as an FAQ and the agent will answer it consistently.

### Files

Drag and drop, or browse. Supported: PDF, DOCX, PPTX, TXT and MD, up to 25 MB in total per upload.

### Audio and video

Audio (MP3 or WAV) and video (MP4, MOV or WEBM) files can be up to 100 MB.
```
- **Why:** A website crawl covers many pages, up to 100, not one page. Users hit the size and character limits with no warning. Text, Audio and Video had no subsections. The `#faqs` heading is kept for inbound links.
- **Source:** W/knowledge-source/_components/add-website-inline.tsx:26, 158-167, 200-207; W/knowledge-source/_components/ksource-websites-list.tsx:236-238; W/knowledge-source/_components/add-text-inline.tsx:11; W/knowledge-source/_components/add-qa-inline.tsx:12; W/knowledge-source/_components/utils.ts:5; W/knowledge-source/_components/add-item-inline.tsx:101; W/knowledge-source/_components/media-utils.ts:3-11; live app (Websites table columns)

### 5. Items are view and delete only; edit the source from its menu  — [ ] approve  [ ] reject
- **Where:** Managing sources
- **Type:** accuracy
- **Before:**
```mdx
## Managing sources

Every list supports **view**, **edit** and **delete**. Deleting an item also removes its embeddings, so the agent stops answering from it immediately.
```
- **After:**
```mdx
## Managing sources

Each item has a **view** and a **delete** button, and shows its training status: **Synced**, **Pending** or **Failed**. Items can't be edited — to change one, delete it and add it again. Deleting an item also removes its embeddings, so the agent stops answering from it immediately.

To rename a knowledge source or change its description, open the **⋯** menu on its card and choose **Edit**. **Details** in the same menu shows its training progress, a content breakdown and when it was created, last modified and last trained.
```
- **Why:** Item rows only have view and delete icons. Editing happens on the source, not the item. The embeddings sentence is kept word for word because the code can't confirm or rule it out.
- **Source:** W/knowledge-source/_components/ksource-websites-list.tsx:25-45, 289-303; ksource-files-list.tsx:170, 180; ksource-qa-list.tsx:146, 155; ksource-training-text-list.tsx:147, 156; ksource-audio-video-list.tsx:190, 200; knowledge-source-client.tsx:313-355, 937-984, 1041-1145

### 6. Chat agent banners: real titles, no per-item retry  — [ ] approve  [ ] reject
- **Where:** Linking to a chat agent
- **Type:** accuracy
- **Before:**
```mdx
Knowledge sources live at the workspace level; a chat agent selects the ones it should use in its **Knowledge** tab. One source can feed several agents.

The chat agent surfaces training state directly:

- **Training underway** — indexing in progress.
- **Some items failed to train** — retry those items.
- **Knowledge sources are empty** — the agent has nothing to answer from.
```
- **After:**
```mdx
Knowledge sources live at the workspace level; a chat agent selects the ones it should use in its **Knowledge** tab. One source can feed several agents, and each source's card shows how many chatbots use it.

The chat agent shows a banner when its knowledge needs attention, for example:

- **Training underway** — items are still being processed. The agent can't answer until training completes.
- **Some knowledge source items failed to train** — failed items are skipped, and the agent answers from the rest. Choose **Manage Sources** to fix them.
- **Knowledge sources are empty** — the agent has nothing to answer from.

See [Build & customize](/support/chat-agent/build) for every banner.
```
- **Why:** There's no per-item retry: failed items are skipped. The banner title was wrong. The full banner list belongs on one page, so this one links to it.
- **Source:** W/chat-agent/[chatbotId]/_components/knowledge-status-banner.tsx:88-173; W/knowledge-source/_components/knowledge-source-client.tsx:392-402

### 7. Most Asked Questions shows demand, not unanswered questions  — [ ] approve  [ ] reject
- **Where:** Auto-generated FAQs (Tip)
- **Type:** accuracy
- **Before:**
```mdx
  Feed the knowledge base from real demand. The dashboard's **Most asked questions** card and the Conversations **Logs** tab show exactly which questions your agent couldn't answer.
```
- **After:**
```mdx
  Feed the knowledge base from real demand. The dashboard's **Most Asked Questions** card and the Conversations **Logs** tab show what visitors ask most.
```
- **Why:** The card is titled "Most Asked Questions" and lists repeat questions. Nothing on it marks a question as unanswered.
- **Source:** W/dashboard/_components/most-asked-questions.tsx:43, 83

---

## workspace/reports.mdx

### 1. Name the tabs; the picker only appears with several sites  — [ ] approve  [ ] reject
- **Where:** Site picker
- **Type:** accuracy
- **Before:**
```mdx
## Site picker

One picker at the top scopes all three tabs to a site. Workspaces with a single site default to it.
```
- **After:**
```mdx
## Tabs and site picker

The page has three tabs: **Monthly Reports**, **AI Visibility (GEO)** and **Site Audit**. If your workspace has more than one site, a picker beside the tabs chooses which site all three show.
```
- **Why:** The tabs weren't named anywhere, and the picker only shows when there's more than one site.
- **Source:** W/reports/_components/reports-tabs-client.tsx:22-26, 59-65, 113-128; live app (Reports tabs)

### 2. Monthly report: today's sections, month picker, Download PDF, when it arrives  — [ ] approve  [ ] reject
- **Where:** Monthly Reports
- **Type:** accuracy
- **Before:**
```mdx
A generated summary of the month's performance, designed to be shared with people who don't log in. It covers:

| Section | Contents |
| --- | --- |
| **Site Health** | Score and movement over the month |
| **AI Visibility** | GEO score and per-platform visibility |
| **AI Prompts You Win** | Prompts where an AI recommends you, and the platforms doing it |
| **Prompt Movement** | Prompts gained, held and lost |
| **Prompt Mention Trend** | Mention rate across the month's runs |
| **Google Search Console** | Clicks, impressions, CTR, average position, top queries, pages, countries and devices |
| **Domain Authority Growth** | Authority score over time |
| **Backlink Profile** | Backlinks and referring domains, with gained and lost |
| **Google Ranking Improvements** | Keywords tracked and position changes |

Reports can be downloaded as PDF. Your first monthly report appears once there's a full month of data to summarise.

<Note>
  Search Console sections need [Google Search Console connected](/workspace/integrations). Without it, those panels are omitted.
</Note>
```
- **After:**
```mdx
A summary of the month's performance, designed to be shared with people who don't log in. Each report is titled by month, for example *November 2026 report*, and walks through:

| Part | Sections |
| --- | --- |
| **AI visibility** | AI visibility score, key insights, performance by AI engine (mentions, citation rate, position, sentiment and visits sent), top AI prompts, share of voice, AI engine performance, your most cited pages, and mentions and citations per scan |
| **Site health** | Technical SEO health and important fixes |
| **Google Search** | How Google sent people to your site, including **Close to page one** |
| **Website traffic** | Traffic channels, visits from AI engines, audience, most viewed pages and where AI visitors land |
| **Blog performance** | Your most read posts |
| **Botric agents** | Recent activity |

Use the month picker to open an earlier month, and **Download PDF** to save a copy.

Botric writes each report when the month closes and emails it to you. Until your first report is ready, the tab shows how much of this month's data has been collected so far.

<Note>
  Google Search needs [Search Console connected](/workspace/integrations#connecting-google-search-console), and Website traffic needs [Google Analytics connected](/workspace/integrations#connecting-google-analytics). Without them, the report shows **Google Search isn't connected** or **Website traffic isn't connected**, with a button to connect.
</Note>
```
- **Why:** The old table describes the previous report layout. The month picker and the email weren't documented. Missing connections get a card instead of being left out, and Google Analytics feeds the report too.
- **Source:** W/reports/_components/reports-list-content.tsx:56-107; W/reports/_components/reports-empty-state.tsx:547-589; MR/human/report-human.tsx:43-54; MR/human/search.tsx:13-27; MR/human/traffic.tsx:13-28; live app (Reports: Monthly report sections, "Download PDF", month picker)

### 3. Histories: trend chart, rows and downloads; open old runs from their own page  — [ ] approve  [ ] reject
- **Where:** AI Visibility (GEO) history; Site Audit history; Tip
- **Type:** accuracy
- **Before:**
```mdx
## AI Visibility (GEO) history

Every GEO run for the selected site, newest first — score, date and status. Open any run to read the report exactly as it was, or compare it against another run.

## Site Audit history

Every Site Audit run for the selected site — overall score, issue count, date and status, with the same open-and-compare behaviour.

<Tip>
  Run history is how you prove impact. Publish a fix, re-run, and compare the two reports side by side.
</Tip>
```
- **After:**
```mdx
## AI Visibility (GEO) history

Your AI Visibility runs for the selected site, newest first, under a chart of your score over time. Each row shows the date, which agents completed, the score out of 100 and the status. Use the download button to save a finished run as PDF or JSON.

## Site Audit history

Your latest 50 Site Audit runs for the selected site, under a score trend chart. Each row shows how many pages were analysed, the date, the score out of 100 and the status, with the same PDF or JSON download.

To open an older run in full, use **Report History** on the AI Visibility page or **Audit History** on the [Site Audit](/search/site-audit) page.

<Tip>
  Run history is how you prove impact. Publish a fix, re-run, and watch the score trend on these tabs.
</Tip>
```
- **Why:** The Reports tabs can't open or compare runs: their rows have no View button. Rows show pages analysed, not an issue count. The audit list stops at 50.
- **Source:** W/reports/_components/geo-history-tab.tsx:44-57; W/reports/_components/site-audit-history-tab.tsx:15, 50-63; W/site-audit/_components/audit-history.tsx:34-38, 105-168; W/site-audit/_components/report-download-button.tsx:152-162; W/geo-agent/_components/geo-agent-report-history.tsx:166-172, 236-299; live app (AI Visibility: "Report History"; Site Audit: "Audit History")

### 4. Next steps: both connections feed the report  — [ ] approve  [ ] reject
- **Where:** Next steps (Integrations card)
- **Type:** accuracy
- **Before:**
```mdx
    Connect Search Console to enrich monthly reports.
```
- **After:**
```mdx
    Connect Search Console and Google Analytics to fill in your monthly report.
```
- **Why:** Google Analytics feeds the Website traffic part of the report as well.
- **Source:** MR/human/traffic.tsx:13-28

---

## workspace/analytics.mdx

### 1. Plain lead, and a pointer to chat agent analytics  — [ ] approve  [ ] reject
- **Where:** Lead paragraph
- **Type:** clarity / missing
- **Before:**
```mdx
Analytics answers the commercial question behind everything else: is any of this bringing people to the site? Three data sources sit behind one sticky tab bar.
```
- **After:**
```mdx
Analytics answers the commercial question behind everything else: is any of this bringing people to the site? It has three tabs, one per data source.

Looking for your chat agent's numbers instead? See [Agent analytics](/support/chat-agent/analytics).
```
- **Why:** "Sticky tab bar" is UI jargon. Two pages are both called "Analytics" in the sidebar, so each should point to the other (engineer.md 5.5).
- **Source:** W/analytics/_components/analytics-content.tsx:39-43; engineer.md 5.5

### 2. Real tab names, 7-day range, Sync and the plan gate  — [ ] approve  [ ] reject
- **Where:** Tabs
- **Type:** accuracy / missing
- **Before:**
```mdx
| Tab | Source | Needs |
| --- | --- | --- |
| **AI Traffic** | Referrals identified as AI assistants | Google Analytics connected |
| **GA4** | Google Analytics 4 | Google Analytics connected |
| **GSC** | Google Search Console | Search Console connected |

A date-range control (30, 60 or 90 days) scopes every chart, and each metric is charted against the previous period so you can see direction, not just level.

<Note>
  Analytics is a paid-plan feature. Without a connection, each tab shows a **Connect Google Analytics** / **Connect Google Search Console** prompt that links to [Integrations](/workspace/integrations).
</Note>
```
- **After:**
```mdx
| Tab | Source | Needs |
| --- | --- | --- |
| **AI Traffic** | Visits from AI assistants, found in your Google Analytics data | Google Analytics connected |
| **Google Analytics** | Google Analytics 4 | Google Analytics connected |
| **Google Search Console** | Google Search Console | Search Console connected |

Choose a range of **7d**, **30d** (the default), **60d** or **90d**. It applies to every tab. Where Botric has enough history, figures are compared with the previous period of the same length.

The top bar shows whether **GA4** and **GSC** are connected. **Sync** pulls fresh data from both in the background — refresh in a few minutes to see it. Next to it, *Last synced* tells you how fresh the open tab is.

<Note>
  Analytics needs a paid plan. On Free, each tab shows **Available on paid plans**. Without a connection, a tab shows **Connect Google Analytics** or **Connect Google Search Console**, which opens [Integrations](/workspace/integrations).
</Note>
```
- **Why:** These are the exact tab labels. There's also a 7-day range, and the comparison only shows when there's history. Sync and the connection status weren't documented. The plan gate now uses the app's label.
- **Source:** W/analytics/_components/analytics-content.tsx:29-43, 146-147, 174-194, 206-249, 297-331; W/analytics/_components/ai-traffic-section.tsx:66-71, 344-377; W/analytics/_components/analytics-section-parts.tsx:132; W/analytics/_components/search-intel/search-intel-section.tsx:81-114; live app (Analytics tabs, Sync, ranges)

### 3. AI Traffic: the real figures and cards  — [ ] approve  [ ] reject
- **Where:** AI Traffic
- **Type:** accuracy
- **Before:**
```mdx
The tab that matters most for GEO work.

- **AI Visitors** — sessions that arrived from an AI assistant.
- **Share of all traffic** — AI referrals as a proportion of total sessions, shown as a donut.
- **AI-driven traffic trend** — AI sessions over time.
- **By platform** — ChatGPT, Perplexity, Gemini and other assistants, broken out separately.
- **AI landing pages** — which of your pages AI assistants actually send people to.

<Tip>
  Cross-reference AI landing pages with your [Citations](/discoverability/citations). Pages that get cited but receive no traffic usually have a positioning problem; pages that get traffic but aren't cited are worth reinforcing.
</Tip>
```
- **After:**
```mdx
The tab that matters most for GEO work. Botric sorts out visits from ChatGPT, Perplexity, Gemini, Claude, Copilot and other assistants automatically.

- **AI Traffic**, **AI Visitors**, **Engagement Rate** and **Share of All Traffic** — sessions from AI assistants, the people behind them, how engaged they were, and their share of all your site visits.
- **One card per assistant** — select one to filter the whole tab to that assistant.
- **AI Traffic over Time** — AI sessions per assistant over the range.
- **AI Traffic by Assistant** — each assistant's share, as a donut.
- **Pages receiving AI traffic** — which of your pages AI assistants send people to, with their engagement rate. Clicks and impressions appear once Search Console is connected.
- **By AI assistant** — visits, visitors and new visitors per assistant.

<Tip>
  Cross-reference **Pages receiving AI traffic** with your [Citations](/discoverability/citations). Pages that get cited but receive no traffic usually have a positioning problem; pages that get traffic but aren't cited are worth reinforcing.
</Tip>
```
- **Why:** AI Visitors counts people, not sessions. The donut splits traffic by assistant, not AI vs all traffic. The card and table names were out of date, and the per-assistant filter wasn't documented.
- **Source:** W/analytics/_components/ai-traffic-section.tsx:66-115, 117-120, 221, 340-342, 369, 432-472; W/analytics/_components/ai-trend-chart.tsx:345; W/analytics/_components/ai-share-donut.tsx:46; W/analytics/_components/ai-pages-card.tsx:264, 320-327; live app (Analytics: AI Traffic sections)

### 4. Google Analytics tab: real summary and breakdown  — [ ] approve  [ ] reject
- **Where:** GA4
- **Type:** accuracy
- **Before:**
```mdx
## GA4

Your complete Google Analytics picture:

- **Summary** — active users, new users, sessions, engagement rate, average engagement time and bounce rate, each against the previous period.
- **Channel mix** — sessions by channel, with a filter to focus on one.
- **Traffic acquisition** — every source / medium bringing visitors.
- **Pages** — performance for every tracked page and path.
- **Countries** — an interactive map and the full ranked country list.
- **Devices** and **Events** — every tracked interaction and its audience.
```
- **After:**
```mdx
## Google Analytics

Your Google Analytics picture:

- **Summary** — **Active Users**, **New Users**, **Sessions** and **Engagement Rate**, compared with the previous period when there's enough history.
- **Sessions by channel** and **Top channels** — where your visits come from.
- **Traffic acquisition** — every source / medium bringing visitors.
- **Pages** — views, users and bounce rate for each page.
- **Countries** — visitors by country.
- **Events** — every tracked interaction and how many users triggered it.
```
- **Why:** The tab is called "Google Analytics". It has no average engagement time, no summary bounce rate and no Devices section. No other page links to the old `#ga4` anchor.
- **Source:** W/analytics/_components/analytics-content.tsx:41; W/analytics/_components/ga4-summary.tsx:54-78; W/analytics/_components/ga4-tables.tsx:366-485, 714, 745-824

### 5. Google Search Console tab: the new layout  — [ ] approve  [ ] reject
- **Where:** GSC
- **Type:** accuracy
- **Before:**
```mdx
## GSC

Google Search Console, for the classic-search half of the picture:

- **Summary** — clicks, impressions, average CTR and average position, against the previous period.
- **Trend** — clicks and impressions over time, with a metric selector.
- **Queries** — the searches you appear for.
- **Pages** — which pages earn the clicks.
- **Countries** — a map plus the ranked list.
```
- **After:**
```mdx
## Google Search Console

Google Search Console, for the classic-search half of the picture:

- **This month in search** and **Search health score** — a short summary of how search is going.
- **Clicks**, **Non-brand clicks**, **Impressions**, **Avg position**, **Question-style impr.** and **Pages on page 1**.
- **Performance** — total clicks, impressions, average CTR and average position over time, broken down by queries, pages, countries, devices and dates.
- **Daily trend, annotated** and **Where impressions really come from**.
- **What changed** and **Long questions you show up for**.
- **Page health** and **Indexing hygiene**.
- **Ranking, not clicked** and **Striking distance** — queries worth working on.
```
- **Why:** The old GSC tab has been replaced by a new one (marked **New** in the app), so none of the old cards exist as described. No other page links to the old `#gsc` anchor. The Note below about empty periods still holds ("No Search data for this period … Try a wider date range"), so it stays.
- **Source:** W/analytics/_components/analytics-content.tsx:42, 376-378; W/analytics/_components/search-intel/search-intel-section.tsx:138-219; brief-card.tsx:26; health-card.tsx:12; kpi-row.tsx:31-73; performance-card.tsx:23-36, 118; breakdown-card.tsx:30-34; daily-trend-card.tsx:123; impression-sources-card.tsx:51; movers-card.tsx:19; questions-card.tsx:39; page-health-card.tsx:16; hygiene-card.tsx:54; opportunity-cards.tsx:14, 74; live app (Analytics: "Google Search Console (New)")

---

## workspace/integrations.mdx

### 1. Both connections feed reports and the dashboard  — [ ] approve  [ ] reject
- **Where:** Available now
- **Type:** accuracy
- **Before:**
```mdx
Both feed the [Analytics](/workspace/analytics) page, and Search Console also enriches your [monthly reports](/workspace/reports).
```
- **After:**
```mdx
Both feed the [Analytics](/workspace/analytics) page and your [monthly reports](/workspace/reports). Google Analytics also powers the **AI Agent Visits** and **AI Traffic** cards on your [Dashboard](/workspace/dashboard).
```
- **Why:** Google Analytics feeds the report's Website traffic part too, and drives two dashboard cards.
- **Source:** MR/human/traffic.tsx:13-28; W/dashboard/_components/summary-stats.tsx:354-430; W/dashboard/_components/ai-traffic-summary-card.tsx:85-186

### 2. Search Console steps: real buttons and the no-match screen  — [ ] approve  [ ] reject
- **Where:** Connecting Google Search Console
- **Type:** accuracy
- **Before:**
```mdx
<Steps>
  <Step title="Choose Connect">
    Select **Google Search Console** and authorise Botric with the Google account that owns the property.
  </Step>
  <Step title="Match the property">
    Botric matches your workspace domain to a verified Search Console property. If nothing matches, you're told which domain it looked for — verify that property in Search Console and retry.
  </Step>
  <Step title="Confirm">
    Once connected, the GSC tab in Analytics fills in. Use **Sync now** to pull fresh data on demand.
  </Step>
</Steps>
```
- **After:**
```mdx
<Steps>
  <Step title="Choose Connect">
    Select the **Google Search Console** tile, then **Connect Google Search Console**. Sign in with the Google account that owns the property.
  </Step>
  <Step title="Match the property">
    Botric matches your workspace's website to its verified Search Console property automatically. If that account has none, you see **No property found** with the domain Botric looked for. Use **Open Search Console** to add and verify it, or choose **Try a different account**.
  </Step>
  <Step title="Confirm">
    Once connected, the **Google Search Console** tab in Analytics fills in after the first sync. Use the sync button to pull fresh data on demand.
  </Step>
</Steps>
```
- **Why:** These are the dialog's real labels and options. The Analytics tab is called "Google Search Console". The sync control is an icon button (its tooltip reads "Sync now").
- **Source:** W/integrations/_components/gsc-connection-dialog.tsx:226-254, 278-293, 351-371; W/analytics/_components/analytics-content.tsx:42

### 3. Google Analytics as numbered steps; setup card replaces the checklist  — [ ] approve  [ ] reject
- **Where:** Connecting Google Analytics
- **Type:** accuracy / structure
- **Before:**
```mdx
Authorise Botric with the Google account that has access to the GA4 property, then select the property to link. A connection can sit in a pending state until a property is chosen — the page tells you when that's the case.

<Tip>
  The **See Agents Traffic** task on your Get Started checklist links straight here with GA4 pre-selected.
</Tip>
```
- **After:**
```mdx
<Steps>
  <Step title="Choose Connect">
    Select the **Google Analytics** tile, then **Continue with Google**. Sign in with the Google account that has access to your GA4 property. Botric gets read-only access: it can see and download your Analytics data, but can't change anything in your account.
  </Step>
  <Step title="Choose the property">
    Pick the property that tracks your site, listed under **Matches your site**. Botric only offers properties for your workspace's domain. If there are none, you see **No matching Analytics property** — choose **Try a different account**.
  </Step>
  <Step title="Confirm">
    Once connected, the **AI Traffic** and **Google Analytics** tabs in Analytics fill in after the first sync.
  </Step>
</Steps>

Until you choose a property, the connection shows **Choose a property**.

<Tip>
  The **See Agents Traffic** card on your [Dashboard](/workspace/dashboard) opens this connection directly — choose **Connect GA4**.
</Tip>
```
- **Why:** Two similar tasks were written in two formats. These are the dialog's labels, and only matching properties are offered. Get Started is retired: the setup card links here instead (resolved decision 1).
- **Source:** W/integrations/_components/ga4-connection-dialog.tsx:76-85, 213-283, 398-403, 523-587; W/dashboard/_components/setup-deck.tsx:52-62; W/integrations/_components/integrations-client.tsx:395-404

### 4. Manage screen, and what Disconnect really does  — [ ] approve  [ ] reject
- **Where:** Managing connections
- **Type:** accuracy
- **Before:**
```mdx
## Managing connections

Each connected integration shows its status and offers **Sync now** and **Disconnect**. Disconnecting stops data collection immediately; historical data already pulled stays in your reports.
```
- **After:**
```mdx
## Managing connections

A connected tile shows how many accounts are connected, for example **1 connected**. Select it (**Manage**) to see:

- Its status: **Connected**, **Revoked** or **Error**. Google Analytics can also show **Choose a property**.
- When it last synced, and a sync button to pull fresh data.
- **Reconnect**, if Botric lost access.
- **Change property** (Google Analytics only).
- **Disconnect** and **View analytics**.

<Warning>
  Disconnecting removes data from Botric. Disconnecting **Google Search Console** stops search-performance tracking for this workspace and clears its cached data. Disconnecting **Google Analytics** removes your Analytics data from Botric; your Google Analytics account isn't affected. If you reconnect Google Analytics later, Botric re-imports the last 30 days.
</Warning>
```
- **Why:** Both confirm dialogs say data is cleared or removed, the opposite of "historical data stays". The statuses and other buttons weren't documented. Disconnecting deletes data, so it gets a Warning.
- **Source:** W/integrations/_components/gsc-connection-dialog.tsx:82-89, 278-347, 378-383; W/integrations/_components/ga4-connection-dialog.tsx:76-85, 550-599; W/integrations/_components/integrations-client.tsx:214-218, 232-234; live app (Integrations: "N connected", "Manage")

### 5. Plan requirements: the real locked tile and banner  — [ ] approve  [ ] reject
- **Where:** Plan requirements
- **Type:** accuracy
- **Before:**
```mdx
## Plan requirements

Integrations are gated by plan. Google Analytics shares the Search Console entitlement. When your plan doesn't include an integration, its tile shows an **Upgrade** badge linking to [Plans](/account/plans).
```
- **After:**
```mdx
## Plan requirements

Integrations need a paid plan. Google Analytics and Search Console share one entitlement. When your plan doesn't include an integration, its tile reads **Upgrade to unlock** and can't be opened. A banner at the top, **Integrations are available on paid plans**, links to [Plans](/account/plans) with **Upgrade Plan →**.
```
- **Why:** A locked tile is disabled and has no link; the link is in the banner.
- **Source:** W/integrations/_components/integrations-client.tsx:182-193, 226-235, 400-401, 428-443, 453-454

### 6. Gmail is also coming soon; label casing  — [ ] approve  [ ] reject
- **Where:** In development
- **Type:** accuracy
- **Before:**
```mdx
Zoho CRM, HubSpot, WhatsApp Business and Google Calendar appear on the page marked **Coming soon**. They can't be connected yet.
```
- **After:**
```mdx
Gmail, Zoho CRM, HubSpot, WhatsApp Business and Google Calendar appear on the page marked **Coming Soon**. They can't be connected yet.
```
- **Why:** Gmail was missing, and the badge reads "Coming Soon".
- **Source:** W/integrations/_components/integrations-client.tsx:130-167, 209-212, 228; live app (Integrations: Coming Soon)

### 7. End with next steps  — [ ] approve  [ ] reject
- **Where:** End of page
- **Type:** structure
- **Before:**
```mdx
<Info>
  Looking to put a chat agent on your site? That's not an integration — it's a script tag. See [Deploying your chat agent](/support/chat-agent/deploy).
</Info>
```
- **After:**
```mdx
<Info>
  Looking to put a chat agent on your site? That's not an integration — it's a script tag. See [Deploying your chat agent](/support/chat-agent/deploy).
</Info>

## Next steps

<CardGroup cols={2}>
  <Card title="Analytics" icon="chart-line" href="/workspace/analytics">
    See the traffic and search data your connections bring in.
  </Card>
  <Card title="Reports" icon="file-lines" href="/workspace/reports">
    Monthly reports that include your Google data.
  </Card>
</CardGroup>
```
- **Why:** The page ended without showing where the new data appears (engineer.md 5.2).
- **Source:** n/a (docs structure, engineer.md 5.2)

---

## New pages

### workspace/ask.mdx  — [ ] approve  [ ] reject
- **Status:** written to `/Users/raiya/Desktop/botric/docs/workspace/ask.mdx`. **Not yet in `docs.json`**: add `"workspace/ask"` to the Workspace group, straight after `"workspace/dashboard"`, to match the app's sidebar order (Dashboard · Ask · Brand Profile · Knowledge Source).
- **Type:** Reference and how-to (what Ask is, how to ask, chats, cost, plans).
- **Covers:** opening Ask (the main sidebar folds away); asking a question (box placeholder, 4,000-character limit, Send, follow-up questions, connect prompts); suggested questions; Copy / Regenerate / Good answer / Bad answer; **Chats** (Today / This week / Older, Show older, delete, New chat); cost; plans; Next steps.
- **Key facts and sources:**
  - Ask is read-only — W/ask/_lib/follow-ups.ts:24-27 ("All of them are read-only").
  - Cost: 5 credits + 2 per data lookup, up to 30; 30 set aside up front, then settled; at least 30 needed to send, otherwise **Buy credits** — W/ask/_components/composer-bar.tsx:11-16, 38-49; W/ask/_components/ask-layout.tsx:126-134, 368-376. History entries "Ask Question" of about 7–30 credits, refunded on failure — live app (Credits history).
  - Plan: Byte and Infinity; upgrade screen with **Byte and up** and **Upgrade to Byte** — W/ask/_components/upgrade-state.tsx:15-41; live app (Plans table: Ask AI).
  - Suggested questions — W/ask/_lib/starters.ts:2-34; live app (Ask). "Give me an overview of my data" was seen in the live app but isn't in the starters code. It's included because the live app outranks the code.
  - Chats list, groups, Show older, delete dialog — W/ask/_components/history-panel.tsx:112-116; W/ask/_components/thread-list.tsx:53, 63-167; W/ask/_lib/thread-groups.ts:1-14.
  - New chat / Chat history buttons, placeholder, footnote — W/ask/_components/ask-layout.tsx:240-251; composer-bar.tsx:31; ask-conversation.tsx:316.
  - Answer actions — W/ask/_components/answer-actions.tsx:89-100, 163-166, 356, 398-399, 423, 447; W/ask/_lib/feedback-loop.ts:32.
  - Connect prompt — W/ask/_blocks/connect-block.tsx:10. Follow-ups (up to 3) — W/ask/_lib/follow-ups.ts:4, 105-111.
- **Icon:** `comment-dots` (not used by any other page).
- **Inbound links to add later (not in this review):** introduction.mdx and getting-started/navigation.mdx list "Ask (Beta)" without a link because the page didn't exist. Once this page is live, link both to `/workspace/ask`.
