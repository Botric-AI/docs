# Content review 03 — Visibility

Proposals only. Nothing in the docs has changed yet.

## Legend

- **[ ] approve / [ ] reject**: tick one per change. Approved changes are applied as find-and-replace. Each **Before** block is copied word for word from the current `.mdx` and appears only once in its file.
- **Type**: accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **NEEDS PRODUCT OWNER**: neither the live app nor the code settles this, so the **After** keeps the current claim. Approving means "ask the product owner".
- **Source**: `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `GEO/` = `app/(dashboard)/w/[workspaceId]/geo-agent/_components/`, `PG/` = `app/(dashboard)/w/[workspaceId]/playground/_components/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). The live app overrides the code where they disagree.
- Resolved decisions followed: 3 (Content Gaps has no tab; the page stays and explains where gaps show now), 5 (engines per plan from the plans table) and 7 (lowest band is "Needs improvement").
- Terminology: the Prompt Explorer UI says **Fixed prompts**, and the live plans table says **Addon prompts**. These pages use the UI label and mention the plan-table name once.

## Summary

- [ ] **35 changes** across 7 pages
  - discoverability/ai-visibility/overview.mdx: 8
  - discoverability/ai-visibility/prompts.mdx: 7
  - discoverability/ai-visibility/content-gaps.mdx: 3
  - discoverability/ai-visibility/recommendations.mdx: 3
  - discoverability/prompt-research.mdx: 7
  - discoverability/citations.mdx: 3
  - discoverability/competitors.mdx: 4
- [ ] **1 tagged NEEDS PRODUCT OWNER** (prompt-research #1: which plans include Prompt Research)

---

## discoverability/ai-visibility/overview.mdx

### 1. Say where the page is  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** missing
- **Before:**
```mdx
AI Visibility runs your tracked prompts across the AI platforms on your plan, reads every answer, and scores how your brand shows up. It's the core report in Botric.
```
- **After:**
```mdx
AI Visibility runs your tracked prompts across the AI platforms on your plan, reads every answer, and scores how your brand shows up. It's the core report in Botric. Open **AI Visibility (GEO)** under **Visibility** in the sidebar.
```
- **Why:** The sidebar group is VISIBILITY, and the page never said where to find the report.
- **Source:** lib/workspace-nav.ts:86-96; live app (Sidebar)

### 2. Running an analysis: cost tooltip, real stage order, failure state  — [ ] approve  [ ] reject
- **Where:** Running an analysis
- **Type:** accuracy
- **Before:**
```mdx
**Run Analysis** starts a scan. The button shows the credit cost before you commit — a run bills for your plan's full tracked-prompt cap plus any add-on prompts, because the tracked set is refilled to the cap on every run.

While it runs, a progress banner reports the stage:

| Stage | What's happening |
| --- | --- |
| Identifying questions your customers ask AI | Intent generation |
| Clustering what your market asks about | Grouping topics |
| Looking up who else sells what you sell | Finding competitors |
| Querying your plan's AI engines | Running prompts |
| Pulling competitor names from AI responses | Identifying competitors in answers |
| Indexing pages and mapping your content | Content coverage |
| Mapping every mention back to source domains | Citations |
| Scoring tone for each mention | Sentiment analysis |
| Computing share-of-voice across LLMs | Benchmarking |
| Compiling the final report | Finalising |

The top bar shows **Scanning…**, then **Scan Complete**. If a run fails, the page explains why and offers **Retry Analysis**.
```
- **After:**
```mdx
**Run Analysis** starts a scan. Hover over it to see the credit cost. A run bills your full tracked-prompt cap plus your fixed prompts, because Botric refills the tracked set to the cap on every run. See [the GEO billing rule](/reference/credits#the-geo-billing-rule).

While it runs, a progress banner steps through ten stages:

| Stage | What's happening |
| --- | --- |
| Reading website | Indexing pages and mapping your content |
| Finding rivals | Looking up who else sells what you sell |
| Topics | Clustering what your market asks about |
| Buyer questions | Identifying questions your customers ask AI |
| LLM prompts | Querying your plan's AI engines |
| Citations | Mapping every mention back to source domains |
| Competitors | Pulling competitor names from AI responses |
| Sentiment | Scoring tone for each mention |
| Competitive analysis | Computing share-of-voice across LLMs |
| Report | Compiling the final report |

Some stages run at the same time, so the banner can show more than one at once. The top bar shows **Scanning…**, then **Scan Complete**. If a run fails, the page shows **Analysis failed** with the reason, and a **Retry Analysis** button.
```
- **Why:** The cost only shows in a hover tooltip. The old table was in the wrong order and put the descriptions in the wrong column ("Indexing pages…" is the first stage, not content coverage, which now runs after the report). The failure banner is titled "Analysis failed". "Add-on prompts" becomes the UI's "fixed prompts".
- **Source:** GEO/geo-agent-actions.tsx:72-101; GEO/geo-agent-site-context.tsx:197-201; GEO/geo-agent-stages.ts:1-84; GEO/geo-agent-progress-banner.tsx:424-434, 560; app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/layout.tsx:56-66, 180-201

### 3. Five engines, by plan  — [ ] approve  [ ] reject
- **Where:** AI platforms
- **Type:** accuracy
- **Before:**
```mdx
Depending on your plan, prompts are run across ChatGPT, Gemini, Claude, Perplexity, Copilot, Grok, DeepSeek, Meta AI, Mistral, Poe and Google's AI Overview. Results are broken out per platform throughout the report.
```
- **After:**
```mdx
Botric runs your prompts on up to five AI platforms. Your plan sets which ones:

| Plan | Platforms |
| --- | --- |
| Free | ChatGPT |
| Bit | ChatGPT, AI Overview |
| Byte | ChatGPT, AI Overview, Perplexity |
| Infinity | All five: ChatGPT, AI Overview, Perplexity, Claude, Gemini |

**AI Overview** means Google AI Overviews. Results are broken out per platform throughout the report. See [Plans](/account/plans).
```
- **Why:** The live app tests 5 platforms. Copilot, Grok, DeepSeek, Meta AI, Mistral and Poe aren't GEO engines (Grok, DeepSeek and the others are only recognised in AI-traffic analytics).
- **Source:** live app (AI Visibility: "25 prompts tested across 5 platforms"; Plans table, Engines row); GEO/llm-config.ts:79-82, 178-194

### 4. Define the score and describe the real score card  — [ ] approve  [ ] reject
- **Where:** The GEO score
- **Type:** missing / accuracy
- **Before:**
```mdx
Your headline number, 0–100, on a gauge.

| Score | Band | What it means |
| --- | --- | --- |
| 90–100 | **Excellent** | Highly visible across AI platforms. Keep scanning to hold the position. |
| 80–89 | **Good** | You show up well. Closing the remaining content gaps pushes you higher. |
| 70–79 | **Fair** | Needs attention. Targeted content improvements lift mention frequency. |
| 0–69 | **Needs improvement** | AI platforms rarely surface you. Work the action plan. |

Under the score: the date of the last scan, how many prompts were tested and across how many platforms.
```
- **After:**
```mdx
Your headline number, 0–100, on a gauge in the **AI Visibility** card. It combines two parts:

- **Visibility** (up to 80 points): how often and how well AI answers recommend you. An answer that recommends you and links to you earns the most.
- **Reach** (up to 20 points): the share of engines and topics that recommended you at least once.

Select the help icon next to the card title to open **How your GEO score works**.

| Score | Band | What it means |
| --- | --- | --- |
| 90–100 | **Excellent** | Highly visible across AI platforms. Keep scanning to hold the position. |
| 80–89 | **Good** | You show up well. Closing the remaining content gaps pushes you higher. |
| 70–79 | **Fair** | Needs attention. Targeted content improvements lift mention frequency. |
| 0–69 | **Needs improvement** | AI platforms rarely surface you. Work the action plan. |

Above the card you see the date of the last scan, how many prompts were tested and across how many platforms. Under the gauge is the change since your previous scan. Beside it, **AI platforms** gives each engine's mentions and score. **This scan** gives the raw counts: **AI Mentions**, **Citations**, **AI Mention Rate**, **Sentiment** and, once it's ready, **Content Coverage**.

<Note>
  The [Prompts](/discoverability/ai-visibility/prompts) page shows the same number as a **Visibility Score**, on five levels from **Unseen** to **Authority**.
</Note>
```
- **Why:** The page never said what the score measures, although the app has an explainer for it. The bands are confirmed, and "Needs improvement" follows decision 7. The second column (per-engine) and third column (raw counts), and the change since the last scan, weren't documented.
- **Source:** GEO/geo-score-explainer.tsx:249-253, 420-448, 487-493, 504-571; GEO/geo-hero-score-card.tsx:21-52, 132-196, 202-240, 281, 319; app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/overview/page.tsx:160-174, 261-267; GEO/visibility-score-card.tsx:95-98

### 5. Tabs are Overview, Recommendations, Actions  — [ ] approve  [ ] reject
- **Where:** Tabs
- **Type:** accuracy
- **Before:**
```mdx
| Tab | Contents |
| --- | --- |
| **Overview** | Score, history, competitor charts, citations, priority cards |
| **Prompts** | Every prompt and how each platform answered it — see [Prompts](/discoverability/ai-visibility/prompts) |
| **Content Gaps** | Prompts where you lose — see [Content gaps](/discoverability/ai-visibility/content-gaps) |
| **Recommendations** | Ranked fixes — see [Recommendations & actions](/discoverability/ai-visibility/recommendations) |
| **Actions** | The prioritised action plan |
```
- **After:**
```mdx
| Tab | Contents |
| --- | --- |
| **Overview** | Score, brand perception, top prompts, fixes, competitor charts and report history |
| **Recommendations** | What to change, with impact and effort — see [Recommendations & actions](/discoverability/ai-visibility/recommendations) |
| **Actions** | Expected impact, top priorities and implementation phases — see [Recommendations & actions](/discoverability/ai-visibility/recommendations#actions) |

Prompts, citations and competitors each have their own page under **Visibility** in the sidebar: [Prompts](/discoverability/ai-visibility/prompts), [Citations](/discoverability/citations) and [Competitors](/discoverability/competitors). Content gaps no longer have a tab. See [Content gaps](/discoverability/ai-visibility/content-gaps) for where they show now.
```
- **Why:** The Prompts and Content Gaps tabs are gone (Prompts is now a sidebar item). The old Recommendations and Actions rows said the same thing, and Actions had no link (engineer.md 5.5).
- **Source:** live app (AI Visibility tabs: Overview · Recommendations · Actions; Sidebar); app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/overview/page.tsx:176-183; GEO/geo-agent-action-plan-tab.tsx:606-619

### 6. Overview tab cards, in the order they appear  — [ ] approve  [ ] reject
- **Where:** What's on the Overview tab
- **Type:** accuracy
- **Before:**
```mdx
<AccordionGroup>
  <Accordion title="Brand perception">
    Whether the models describe your brand the way you actually position it. Visibility tells you if they mention you; perception tells you whether what they say is *right*.

    - How every engine describes your brand, best understanding first — open a card for the full answer.
    - Where the models diverge from your [brand profile](/workspace/brand-profile).
    - Statements that are wrong or missing, ranked by how much they cost your positioning score.
  </Accordion>
  <Accordion title="Score history">
    Your GEO score across every run, so you can tie movements to the work you shipped.
  </Accordion>
  <Accordion title="Prompt and mention summary">
    Prompts tested, AI mentions, mention rate, intents analysed and per-platform statistics.
  </Accordion>
  <Accordion title="Priority fixes and critical gaps">
    The highest-impact recommendations and the most damaging gaps, each with a link to the full tab.
  </Accordion>
  <Accordion title="Top competitors">
    Your GEO score and mentions against your benchmarked competitors, per platform.
  </Accordion>
  <Accordion title="Competitor heatmap">
    You and each competitor scored on every platform in one grid — it makes platform-specific weaknesses obvious.
  </Accordion>
  <Accordion title="Top cited sources and citation domains">
    Which URLs and domains the answers pulled from, including YouTube and Reddit citations, with a link into [Citations](/discoverability/citations).
  </Accordion>
  <Accordion title="Report history">
    Your three most recent runs, with a link to the full history in [Reports](/workspace/reports).
  </Accordion>
</AccordionGroup>
```
- **After:**
```mdx
From top to bottom. The competitor charts average over the scans you pick in the top bar's scan window (**Latest scan**, **Last 4 scans** or **Last 8 scans**). The score always shows the scan on screen.

<AccordionGroup>
  <Accordion title="Fastest path to a better score">
    A banner with the number of high-impact fixes, the content opportunities they may unlock, and the estimated GEO points you could gain. **See Recommendations** opens the Recommendations tab, and **View Priority Fixes** opens Actions. It only appears when the report finds a measurable gain.
  </Accordion>
  <Accordion title="AI Visibility">
    The score card described in [The GEO score](#the-geo-score).
  </Accordion>
  <Accordion title="Brand Perception">
    Whether the models describe your brand the way you actually position it. Visibility tells you whether they mention you; perception tells you whether what they say is right.

    - **Positioning clarity**: the share of checks the engines got right, scored against your [brand profile](/workspace/brand-profile).
    - One summary per engine, best understanding first. Select **See details** for the full answer.
    - **What each AI gets right about you**: each fact from your profile, with a check or a cross per engine.
  </Accordion>
  <Accordion title="Top AI Prompts Mentioning You">
    Up to five prompts where you were named or cited, best result first. Select a row to read the answers, or **View All** to open [Prompts](/discoverability/ai-visibility/prompts).
  </Accordion>
  <Accordion title="Fixes">
    Two groups: **Brand accuracy** (what the models get wrong or leave out about you) and **GEO visibility** (what would lift how often AI engines surface you). **View all fixes** opens the Recommendations tab.
  </Accordion>
  <Accordion title="Competitive Landscape">
    Your GEO score and mentions against your competitors, per platform, with a link to [Competitors](/discoverability/competitors).
  </Accordion>
  <Accordion title="Where You Rank vs Competitors">
    You and each competitor scored on every platform in one grid. It makes platform-specific weaknesses obvious.
  </Accordion>
  <Accordion title="Report History">
    Your three most recent runs. Select **View** to open an older run on this tab, or follow the link at the bottom to the full history in [Reports](/workspace/reports).
  </Accordion>
</AccordionGroup>
```
- **Why:** Score history isn't shown, the critical-gaps card is commented out, and there's no citations card. The fast-path banner, Top AI Prompts and the Fixes card were missing, and two cards had different titles. "Ranked by how much they cost your positioning score" isn't on screen (expert.md open item 35), so it's replaced by what the card shows. YouTube and Reddit citations now live on the Citations page.
- **Source:** app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/overview/page.tsx:87-98, 253-369; GEO/geo-agent-fast-path-banner.tsx:50-108; GEO/brand-perception/brand-perception-overview.tsx:88-92, 115, 171-176, 402-403; GEO/top-ai-prompts-card.tsx:25, 51-59, 175-188; GEO/geo-agent-fixes-card.tsx:100-160; GEO/top-competitors-chart.tsx:140; GEO/competitor-heatmap.tsx:153; GEO/geo-agent-report-history.tsx:213, 296, 305-313; GEO/run-window.tsx:15-19

### 7. Banners: real titles  — [ ] approve  [ ] reject
- **Where:** Banners you may see
- **Type:** accuracy
- **Before:**
```mdx
- **Stale prompts** — you've saved prompts that the latest completed report doesn't reflect yet. Re-run to include them.
- **Site Audit** — a nudge to run or review the technical audit, since crawlability limits citability.
- **Fast path** — a shortcut straight to your content gaps or priority fixes when the report finds something urgent.
```
- **After:**
```mdx
- **New prompts aren't in this report yet**: you've saved prompts the latest report doesn't include. They join your next full analysis. To see results sooner, test them in [Prompt Research](/discoverability/prompt-research).
- **Your AI Visibility is low partly because of fixable site issues**: your latest [Site Audit](/search/site-audit) has critical or high-priority issues that may stop AI assistants crawling your content. **See Site Audit** opens it.
- **You're viewing an older report**: shown when you open a past run from Report History. **View latest report** takes you back.
```
- **Why:** These are the on-screen titles. The Site Audit banner only appears when a completed audit has critical or high issues; it doesn't prompt you to run one. The fast-path banner is now covered in change 6, and its buttons go to Recommendations and Actions, not content gaps. The older-report banner wasn't documented.
- **Source:** GEO/geo-agent-stale-prompts-banner.tsx:100-115; GEO/geo-agent-site-audit-banner.tsx:20-77; app/(dashboard)/_components/older-report-banner.tsx:25-33

### 8. Prompt Explorer moved to the Prompts page; better next steps  — [ ] approve  [ ] reject
- **Where:** Prompt Explorer, Next steps (end of page)
- **Type:** accuracy / structure
- **Before:**
```mdx
## Prompt Explorer

**Prompt Explorer** opens the tracked prompt set for the site: which prompts are being run, which slots are add-ons, and which are managed by Botric. The badge shows tracked plus add-on prompts.

<Card title="Prompt Research" icon="telescope" href="/discoverability/prompt-research">
  Test candidate prompts before spending a tracked slot on them.
</Card>

## Next steps

<CardGroup cols={2}>
  <Card title="Prompts" icon="messages" href="/discoverability/ai-visibility/prompts">
    Read the actual answers, platform by platform.
  </Card>
  <Card title="Content gaps" icon="puzzle-piece" href="/discoverability/ai-visibility/content-gaps">
    Where a competitor gets cited and you don't.
  </Card>
</CardGroup>
```
- **After:**
```mdx
## Managing your prompts

**Prompt Explorer**, where you add, lock and remove the prompts each run uses, is on the [Prompts](/discoverability/ai-visibility/prompts) page. To try a prompt before you track it, use [Prompt Research](/discoverability/prompt-research).

## Next steps

<CardGroup cols={2}>
  <Card title="Prompts" icon="messages" href="/discoverability/ai-visibility/prompts">
    Read the actual answers, platform by platform.
  </Card>
  <Card title="Recommendations & actions" icon="list-check" href="/discoverability/ai-visibility/recommendations">
    Turn the report into a ranked plan.
  </Card>
</CardGroup>
```
- **Why:** The overview toolbar hides Prompt Explorer ("Prompt Explorer lives in the Prompts tab toolbar"). It only shows here before your first completed report. Content gaps is still linked from the Tabs section (change 5). Recommendations is the reader's next move after the overview.
- **Source:** app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/overview/page.tsx:225-235; app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/layout.tsx:149-168; GEO/geo-agent-intent-client.tsx:1013-1047

---

## discoverability/ai-visibility/prompts.mdx

### 1. A clearer title, with "Prompts" kept in the sidebar  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** structure
- **Before:**
```mdx
title: Prompts
description: Every tracked prompt, every platform's answer, and whether you were named or cited.
```
- **After:**
```mdx
title: Prompts and prompt results
sidebarTitle: Prompts
description: Every tracked prompt, each AI platform's answer, and whether you were named or cited — plus your Visibility Score and Prompt Explorer.
```
- **Why:** "Prompts" alone is vague in browser tabs and search results (engineer.md 2.2). The sidebar keeps the app's label.
- **Source:** n/a (docs structure); lib/workspace-nav.ts:97-101

### 2. It's a page, not a tab  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** accuracy
- **Before:**
```mdx
The **Prompts** tab is the raw evidence behind your GEO score. For each prompt you see what every AI platform actually said, and where you landed.
```
- **After:**
```mdx
**Prompts**, under **Visibility** in the sidebar, is the raw evidence behind your GEO score. It shows your latest completed AI Visibility run. For each prompt you see what every AI platform actually said, and where you landed.
```
- **Why:** Prompts has its own sidebar item and route. The Prompts tab on the overview is gone.
- **Source:** live app (Routes: Prompts → geo-agent/<site>/prompts); app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/prompts/page.tsx:5-7

### 3. Add Visibility Score, Visibility Mix and the changes card  — [ ] approve  [ ] reject
- **Where:** Top of the page (before The four outcomes)
- **Type:** missing
- **Before:**
```mdx
## The four outcomes

Each prompt/platform pair resolves to one of four states. This is the vocabulary the whole report uses.
```
- **After:**
```mdx
## Visibility Score

The same 0–100 score as the [AI Visibility overview](/discoverability/ai-visibility/overview), shown on a five-level scale. Select the help icon next to the title to see the ranges.

| Level | Score |
| --- | --- |
| **Unseen** | 0–9 |
| **Spotted** | 10–24 |
| **Recognized** | 25–49 |
| **Trusted** | 50–74 |
| **Authority** | 75–100 |

Next to the level is the change since your previous scan, or **First scan**.

<Note>
  These levels are separate from the bands on the overview (Excellent, Good, Fair, Needs improvement). A score of 36, for example, is **Recognized** here and **Needs improvement** on the overview.
</Note>

## Visibility Mix

Every prompt runs on every engine on your plan. One prompt on one engine is a **run**. **Visibility Mix** splits all your runs into the four outcomes below, and shows your **Mention rate** and **Citation rate**. Under it, one tile per outcome gives the number and share of runs.

Reports from before the named/cited split show **Prompts Tested**, **Mentioned**, **Not Mentioned** and **AI Mention Rate** instead.

## Changes since your last run

The **Changes since** card compares this run with the previous one:

- **Lost visibility**: lost a mention or citation on at least one engine.
- **Gained visibility**: newly named or cited on at least one engine.
- **New prompts**: not in the previous run.

Select a tile to filter the results to those prompts. On your first run, the card says changes will show from the next run.

## The four outcomes

Each prompt/platform pair resolves to one of four states. This is the vocabulary the whole report uses.
```
- **Why:** These cards sit at the top of the live Prompts page and weren't documented. Readers see these levels here and the overview bands elsewhere, with no explanation of either (expert.md prompts 8). "Recognized" keeps the app's spelling because it's a UI label.
- **Source:** live app (Prompts: Visibility Score tiers, Visibility Mix, Changes since); GEO/visibility-level.ts:14-41; GEO/visibility-score-card.tsx:38-58, 95-136; GEO/mention-signal.tsx:143-257; GEO/geo-agent-intent-client.tsx:931-978; GEO/prompt-change-ui.tsx:349-426; GEO/geo-hero-score-card.tsx:21-52

### 4. "Neither", not "Not mentioned"  — [ ] approve  [ ] reject
- **Where:** The four outcomes (table)
- **Type:** accuracy
- **Before:**
```mdx
| **Not mentioned** | Invisible for this prompt — no name in the answer, no brand URL in the sources. |
```
- **After:**
```mdx
| **Neither** | Invisible for this prompt — no name in the answer, no brand URL in the sources. |
```
- **Why:** "Neither" is the label on screen (live app Visibility Mix: Named and cited · Named, not cited · Cited, not named · Neither). The other three rows match the app word for word.
- **Source:** live app (Prompts); GEO/mention-state.ts:37-70

### 5. Real filters and the four categories  — [ ] approve  [ ] reject
- **Where:** Filtering; Intent types
- **Type:** accuracy
- **Before:**
```mdx
## Filtering

Narrow the list by:

- **Platform** — ChatGPT, Gemini, Claude, Perplexity, Copilot, Grok, DeepSeek, Meta AI, Mistral, Poe, AI Overview.
- **Outcome** — mentioned, not mentioned, cites you, cites a competitor, cites both, neither.
- **Intent type** — Informational, Commercial, Comparison, Buyer intent, Branded, Locational, Adjacent, Direct, General.

## Intent types

Every prompt is classified by what the person asking actually wants.

| Intent | Example shape |
| --- | --- |
| **Informational** | "What is …" |
| **Commercial** | "Best tools for …" |
| **Comparison** | "X vs Y" |
| **Buyer intent** | "Pricing for …", "How much does … cost" |
| **Branded** | Prompts naming your brand directly |
| **Locational** | "… in `<city>`" |
| **Adjacent** | Neighbouring problems your buyers have |
| **Direct** | Straightforward product questions |

Coverage across intent types matters as much as raw volume: winning every informational prompt while losing every comparison prompt is a losing position.
```
- **After:**
```mdx
## Filtering

Narrow the list with two filters above the results:

- **Category**: one of the categories below.
- **Visibility**: **All**, **Mentioned**, **Not mentioned**, or one of the four outcomes.

**Clear filters** resets both. You can also search with **Search Prompts**, or select a tile on the **Changes since** card.

## Categories

Every prompt has one of four categories, based on what the person asking wants.

| Category | Example shape |
| --- | --- |
| **General** | Everything that isn't a comparison, commercial or branded prompt |
| **Comparison** | "X vs Y" |
| **Commercial** | "Best tools for …" |
| **Branded** | Prompts naming your brand directly |

Prompts built from your blog posts show as **Blog**. Older prompts may still show **Informational**, **Transactional** or **Locational**. These now count as **General**.

Coverage across categories matters as much as raw volume: winning every general prompt while losing every comparison prompt is a losing position.
```
- **Why:** There's no Platform filter, and the filters are called Category and Visibility. The app has four categories. Informational, Transactional and Locational are retired and folded into General. "Buyer intent" isn't a type, and "Adjacent" and "Direct" are competitor types. The examples are kept from the current page. General has no example in the app, so it's described by what it isn't.
- **Source:** live app (Prompts: Filters Category / Visibility; Prompt Research: 4 prompt types); GEO/geo-agent-intent-client.tsx:788-831, 985-1010, 1055-1059; GEO/intent-config.ts:4-48

### 6. Prompt Results table, the answer sheet and Select gaps  — [ ] approve  [ ] reject
- **Where:** Reading an answer
- **Type:** accuracy / missing
- **Before:**
```mdx
## Reading an answer

Open any prompt to see the full response from each platform, the sources it cited, which competitors it named, and the sentiment of your mention. **Draft reply** turns a weak answer into a content brief.
```
- **After:**
```mdx
## Prompt Results

The **Prompt Results** table lists every prompt. Columns: **Prompt**, one engine glyph per platform for the latest run, **Sentiment**, **Competitors** and, from your second run, **Since last run**. **Reading the engine glyph** under the table explains the marks. The left half is your name in the answer text, and the right half is a brand URL among the sources.

## Reading an answer

Select any prompt to see each platform's full answer. Switch platforms with the icons at the top, and turn on **Highlight competitors** to mark their names. Under the answer you'll find the sources it cited and **Competitors in response**.

When a prompt has a gap, the **What to do** card names the engines that fell short. **Send to Content Agent** adds the prompt as a topic in [Blog Agent](/content/blog-agent) → **Ideas**.

### Sending several prompts

Choose **Select gaps** in the table header and tick the prompts you want. Then choose the **Send to Content Agent** button in the bar that appears. Only prompts with a gap that aren't already in the Content Agent can be ticked. Sent prompts show **In Content Agent**.
```
- **Why:** There's no Draft reply button. The real hand-off is Send to Content Agent, one prompt at a time or in bulk with Select gaps. The table, its column names and the glyph key weren't documented.
- **Source:** live app (Prompts: Prompt Results, PROMPT · LATEST · SENTIMENT · COMPETITORS · SINCE LAST RUN, "Search Prompts", "Select gaps", "Reading the engine glyph"); GEO/geo-agent-intent-client.tsx:845-906, 1052-1165; GEO/mention-signal.tsx:105-130; GEO/prompt-detail-sheet.tsx:206-287, 340-366; GEO/prompt-next-step.tsx:58-84, 135-195; GEO/prompt-bulk-send.tsx:24-25, 89-142, 193

### 7. Prompt Explorer: Fixed and Tracked prompts, Lock, Add prompts  — [ ] approve  [ ] reject
- **Where:** Managing tracked prompts
- **Type:** accuracy
- **Before:**
```mdx
## Managing tracked prompts

Prompt Explorer, reachable from the toolbar, holds the tracked prompt set:

- **Tracked prompts** are generated and refilled by Botric to your plan's cap on every run.
- **Add-on prompts** are yours — fixed slots per site, available on paid plans. Locked slots show as **Locked**.

<Note>
  A run bills the full tracked cap plus your add-on prompts, regardless of how many prompts are currently visible. See [How credits work](/reference/credits).
</Note>

Saved prompts don't appear in results until the next run. When that happens, the overview shows a **stale prompts** banner.
```
- **After:**
```mdx
## Prompt Explorer

**Prompt Explorer**, above the results, holds the prompts each run uses. Its badge shows how many are stored. **Add prompts** opens it straight to a new prompt row. There are two sets:

- **Fixed prompts** are yours. They run in every analysis exactly as written, and the AI never rewrites or replaces them. They're on paid plans only; the plans table calls them add-on prompts. Fill them from [Prompt Research](/discoverability/prompt-research) or add your own.
- **Tracked prompts** are managed by Botric. The AI may replace unlocked ones with fresh suggestions on each run. **Lock** the ones you want to keep. Deleting one frees a slot.

When you add a prompt, you can send it to Prompt Research to test it first, without using a slot.

<Note>
  A run bills your full tracked cap plus your fixed prompts, regardless of how many prompts are currently in the list. See [the GEO billing rule](/reference/credits#the-geo-billing-rule).
</Note>

Saved prompts don't appear in results until the next run. Until then, the page shows a banner saying how many new prompts aren't in this report yet.
```
- **Why:** The UI calls them Fixed prompts, and Lock is something you do to tracked prompts; there's no "Locked slot" state. Add prompts and the Test-in-Prompt-Research shortcut weren't documented. The banner also shows on this page, not only the overview, and the billing link now goes straight to the rule (engineer.md 5.4).
- **Source:** live app (Prompts: "Add prompts", "Prompt Explorer"; Plans: "Addon prompts" row); GEO/geo-agent-prompts-sheet.tsx:86-91, 122-138, 174-188, 337-345, 348-513; GEO/geo-agent-intent-client.tsx:980-982, 1013-1047; GEO/geo-agent-site-context.tsx:197-201

---

## discoverability/ai-visibility/content-gaps.mdx

### 1. Description matches the rewritten page  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
description: The prompts where an AI names or cites a competitor instead of you — and what to publish about it.
```
- **After:**
```mdx
description: What counts as a content gap, where gaps show in Botric now that there's no Content Gaps tab, and how to close them.
```
- **Why:** The page now explains where gaps show (decision 3), and the old description didn't match the app's definition of a gap.
- **Source:** live app (Resolved decision 3); GEO/mention-state.ts:46-61

### 2. Lead: one definition, and no tab  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** accuracy / consistency
- **Before:**
```mdx
A content gap is a prompt where the AI had an answer and it wasn't yours. This tab is the shortest route from "our GEO score is low" to "here's what to write."

The red badge on **AI Visibility (GEO)** in the sidebar is your open gap count.
```
- **After:**
```mdx
A content gap is a prompt where an AI answer falls short for you: it doesn't both name you and cite one of your pages. Working your gaps is the shortest route from "our GEO score is low" to "here's what to write."

Content gaps no longer have their own tab. The red badge on **AI Visibility (GEO)** in the sidebar still counts the content gaps found in your latest run, and the sections below show where to find and fix them.
```
- **Why:** The Content Gaps tab is gone. The old definition ("it wasn't yours") clashed with the page's own table. The app treats anything short of named and cited on an engine as a gap (Select gaps uses this rule). The badge is still wired to the gap count.
- **Source:** live app (AI Visibility tabs: no Content Gaps tab); app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/overview/page.tsx:179; GEO/prompt-next-step.tsx:68-74; app/(dashboard)/layout.tsx:376; lib/workspace-nav.ts:93-95

### 3. Where gaps show now, and how to work them  — [ ] approve  [ ] reject
- **Where:** What counts as a gap → end of Tip (keeps Next steps)
- **Type:** accuracy / structure
- **Before:**
```mdx
## What counts as a gap

Two of the four prompt outcomes produce a gap:

| Situation | Gap type | The fix |
| --- | --- | --- |
| **Named, not cited** — the engine knows you but sourced elsewhere | Content gap | Publish a page worth citing for that prompt |
| **Cited, not named** — your page is a source but you go unnamed | Positioning gap | Make the brand and its claim explicit on that page |

Gaps where a competitor was cited instead are flagged with that competitor's name, so you can see who is taking the answer.

## How gaps are ranked

Each gap carries an **impact** level — **Critical**, **High**, **Medium**, **Low** — based on how much closing it would move your score, and how much intent sits behind the prompt. Critical-impact gaps sit at the top of the list and also surface on the overview as **Critical gaps**.

## Anatomy of a gap

Each entry gives you:

- The **prompt** and its **intent type**
- Which **platforms** show the gap
- The **competitor** being cited instead, if any
- The **sources** the engine used
- **What to publish** — the content angle that would close it

## Working the list

<Steps>
  <Step title="Start with Critical">
    Impact ranking already did the prioritisation. Don't re-sort by what feels easiest.
  </Step>
  <Step title="Group by theme">
    Several gaps usually collapse into one comprehensive page. A single strong comparison page can close a whole cluster of comparison prompts.
  </Step>
  <Step title="Send it to the Blog Agent">
    Add the theme as a topic in [Blog Agent](/content/blog-agent) and generate a post built to be cited.
  </Step>
  <Step title="Check crawlability">
    A published page that AI crawlers can't fetch closes nothing. Confirm in [Site Audit → AI Crawlability](/search/site-audit).
  </Step>
  <Step title="Re-run and verify">
    Run AI Visibility again and confirm the prompt moved to *named and cited*.
  </Step>
</Steps>
```
- **After:**
```mdx
## What counts as a gap

The [four prompt outcomes](/discoverability/ai-visibility/prompts) tell you what kind of gap you have:

| Outcome | Gap type | The fix |
| --- | --- | --- |
| **Named, not cited** — the engine knows you but sourced elsewhere | Content gap | Publish a page worth citing for that prompt |
| **Cited, not named** — your page is a source but you go unnamed | Positioning gap | Make the brand and its claim explicit on that page |
| **Neither** — no name in the answer, no brand URL in the sources | Not visible | Publish a page that answers the prompt directly |

Anything short of **Named and cited** on an engine counts as a gap for that engine.

## Where gaps show

<CardGroup cols={2}>
  <Card title="AI Visibility overview" icon="sparkles" href="/discoverability/ai-visibility/overview">
    The **Your fastest path to a better score** banner counts the content opportunities your high-impact fixes may unlock.
  </Card>
  <Card title="Dashboard" icon="gauge" href="/workspace/dashboard">
    The **AI Visibility (GEO)** card shows your **Content gaps** count. **Close content gaps competitors win on** opens the AI Visibility overview.
  </Card>
  <Card title="Prompts" icon="messages" href="/discoverability/ai-visibility/prompts">
    Filter **Visibility** by an outcome, or use **Select gaps** to pick prompts with a gap and send them to the Content Agent.
  </Card>
  <Card title="Competitors" icon="swords" href="/discoverability/competitors">
    **Questions you lose** lists prompts where a competitor was named and you weren't.
  </Card>
</CardGroup>

## Working your gaps

<Steps>
  <Step title="Start with the biggest wins">
    On the overview, **View Priority Fixes** opens the Actions tab, ranked by impact. Don't re-sort by what feels easiest.
  </Step>
  <Step title="Group by theme">
    Several gaps usually collapse into one comprehensive page. A single strong comparison page can close a whole cluster of comparison prompts.
  </Step>
  <Step title="Send them to the Content Agent">
    On [Prompts](/discoverability/ai-visibility/prompts), choose **Select gaps**, tick the prompts and send them. They land as topics in [Blog Agent](/content/blog-agent) → **Ideas**. On Competitors, **Write answers** does the same for the questions you lose.
  </Step>
  <Step title="Check crawlability">
    A published page that AI crawlers can't fetch closes nothing. Check **Crawl readiness** on the [Site Audit Overview tab](/search/site-audit#overview).
  </Step>
  <Step title="Re-run and verify">
    Run AI Visibility again and confirm the prompt moved to **Named and cited**. The **Gained visibility** tile on the Prompts page lists prompts that improved.
  </Step>
</Steps>
```
- **Why:** Decision 3: no tab, so the page now lists where gaps show (overview banner, dashboard "Content gaps", Select gaps on Prompts, plus Questions you lose on Competitors). The impact ranking, the overview's Critical gaps card and the gap entry fields all belonged to the removed tab. There's no AI Crawlability tab; crawl readiness sits on the Site Audit Overview tab (anchor from the applied Search group). The Tip below is kept.
- **Source:** live app (Dashboard: "Content gaps 16" → AI Visibility Overview; AI Visibility: content opportunities banner; Prompts: "Select gaps"; Competitors: "Questions you lose · N", "Write answers"; Site Audit Overview: Crawl readiness); GEO/geo-agent-fast-path-banner.tsx:59-108; app/(dashboard)/w/[workspaceId]/dashboard/_components/visibility-panels.tsx:288-296, 345; GEO/prompt-bulk-send.tsx:24-25, 89-121; GEO/competitors-dashboard/lost-questions.tsx:118-143; GEO/prompt-change-ui.tsx:390-398

---

## discoverability/ai-visibility/recommendations.mdx

### 1. Recommendations: real summary, filters and fields  — [ ] approve  [ ] reject
- **Where:** Recommendations (through the Tip)
- **Type:** accuracy
- **Before:**
```mdx
Every recommendation carries:

- **Impact** — Critical, High, Medium or Low.
- **Expected improvement** — how much closing it should move your GEO score.
- The **prompts** and **platforms** it affects.
- The **competitor** currently winning, where relevant.
- Concrete guidance on what to change.

The highest-impact recommendations also appear on the overview as **Priority fixes**.

### Categories

| Category | Typical work |
| --- | --- |
| **Content Gaps** | Publish or expand a page that answers a prompt directly |
| **Entity / schema work** | Structured data and entity markup so models can identify you |
| **Publish the fact** | State a claim explicitly that models currently have to infer |
| **Pitch story** | Earn a third-party mention on a source the models already trust |
| **Claim listing** | Create or claim a knowledge-graph or directory entry |

<Tip>
  *Publish the fact* recommendations are consistently the cheapest wins. They usually mean adding a sentence that states plainly something your site currently implies — a price, a location, a supported integration.
</Tip>
```
- **After:**
```mdx
At the top, a summary of the whole report: **Total**, **Critical Impact**, **High Impact**, **Quick Wins** and **Expected Improvement** (how much the plan should move your GEO score).

Filter the list with the pills under the summary: **All**, **Quick Wins**, one pill per category in your report, **Long-Term Strategy** and **Brand Accuracy**. Each pill shows a count. Categories come from each report, so they vary.

Each recommendation shows:

- **Impact**: Critical, High, Medium or Low.
- **Effort** and a timeline.
- The competitors it's based on.
- Open it for **Why**, **Details** and, where there is one, a **Competitor Example**.

**Quick Wins** add a **How To**. **Long-Term Strategy** items list their **Phases**. **Brand Accuracy** holds fixes for what the models get wrong or leave out about you, from the overview's Brand Perception card.

The top recommendations also appear on the overview in the **Fixes** card, under **GEO visibility**.

<Tip>
  Quick wins and brand-accuracy fixes are often the cheapest gains. Many come down to stating plainly something your site only implies — a price, a location, a supported integration.
</Tip>
```
- **Why:** The old category table mixed labels from three features (citation source actions, brand perception and recommendation categories). Recommendations have no prompts or platforms field, and Expected Improvement is a report total, not per item. The overview card is titled "Fixes".
- **Source:** GEO/geo-agent-recommendation-tab.tsx:87-123, 185-200, 242, 290, 337-393, 430, 477, 531-566; GEO/geo-agent-fixes-card.tsx:100, 155-183

### 2. Actions: the three real sections  — [ ] approve  [ ] reject
- **Where:** Actions
- **Type:** accuracy
- **Before:**
```mdx
The Actions tab is the sequenced plan: top priorities first, then the longer-horizon work.

| Grouping | Meaning |
| --- | --- |
| **High priority** | Do these now; largest expected score movement |
| **Long-term strategy** | Structural work — authority, entity presence, third-party coverage |
| **No action** | Findings that don't warrant work right now |

Actions are marked **Fixed** once addressed, so the plan reflects real progress rather than resetting each run.
```
- **After:**
```mdx
The Actions tab is the sequenced plan:

- **Expected Impact**: your **Current** score, the **Potential** score if you do the work, the points you'd gain, and **Actions by impact** (how many actions are Critical, High, Medium and Low).
- The top priorities, which you can filter by category. Each shows impact, effort, timeline and the competitors it's based on. Open one for **Why**, **Details** and any **Competitor Example**.
- **Implementation Phases**: the work in order. Each phase lists its actions, with an **Expected Outcome** and **Success Criteria**.

You can't mark an action as done in Botric. Re-run the analysis to see what your work changed.
```
- **Why:** The High priority / Long-term strategy / No action groupings don't exist, and there's no way to mark an action Fixed.
- **Source:** GEO/geo-agent-action-plan-tab.tsx:213-297, 304-459, 463-570, 606-619

### 3. Comparing runs  — [ ] approve  [ ] reject
- **Where:** A working rhythm → Re-run and compare
- **Type:** accuracy
- **Before:**
```mdx
  <Step title="Re-run and compare">
    Compare against the previous report to see exactly what your work moved.
  </Step>
```
- **After:**
```mdx
  <Step title="Re-run and compare">
    The score card shows the change since your previous scan. To look further back, open an older run with **View** in **Report History** on the Overview tab.
  </Step>
```
- **Why:** There's no side-by-side compare for GEO runs. The app shows the change since the last scan and lets you open past runs.
- **Source:** GEO/geo-hero-score-card.tsx:224-239; app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/overview/page.tsx:100-105, 358-369; GEO/geo-agent-report-history.tsx:285-297

---

## discoverability/prompt-research.mdx

### 1. Availability and cost up front  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** After the image placeholder
- **Type:** structure
- **Before:**
```mdx
{/* IMAGE: Prompt Research page */}

## How it works
```
- **After:**
```mdx
{/* IMAGE: Prompt Research page */}

<Info>
  **Plan:** Prompt Research is a paid-plan feature. Without it, the page shows **Prompt Research isn't on your plan** with an **Upgrade plan** button. Browsing topics and suggestions is free; testing costs **20 credits per prompt**.
</Info>

## How it works
```
- **Why:** "Can I use this?" belongs at the top (engineer.md 3.1). Change 7 removes the old Availability section. The upgrade screen and the credit cost are confirmed in the app. "Paid-plan feature" is kept from the current page: the app gates on a backend flag (`prompt_playground`) and the live plans table has no Prompt Research row, so the product owner should confirm which plans include it.
- **Source:** PG/playground-client.tsx:506-530, 555-559; packages/types/src/entities.ts:6130; packages/api-client/src/hooks/useSubscriptionGate.ts:150-151

### 2. The real steps and labels  — [ ] approve  [ ] reject
- **Where:** How it works (Steps)
- **Type:** accuracy
- **Before:**
```mdx
<Steps>
  <Step title="Pick or add a topic">
    The left column shows **Your topics** (from your [brand profile](/workspace/brand-profile)) and **Suggested topics**. **Generate more** appends fresh suggestions, and you can add your own.
  </Step>
  <Step title="Build a basket of prompts">
    Add prompts to test — either from the suggestions for a topic, or by writing your own. Each prompt is tagged with a topic and an intent category. Duplicates are rejected.
  </Step>
  <Step title="Run">
    Up to **10 prompts** per run, at **20 credits per prompt**. The cost is shown before you run.
  </Step>
  <Step title="Read the results">
    Each prompt returns the platform answers, whether you were mentioned or cited, and which competitors appeared.
  </Step>
  <Step title="Import the winners">
    Promote prompts worth monitoring into your tracked set. They're included from the next GEO run onward.
  </Step>
</Steps>
```
- **After:**
```mdx
<Steps>
  <Step title="Pick or add a topic">
    In **Discover prompts**, choose **Generate topics** to create topics from your brand, or type one in **Add your own topic…** and choose **Add**. Topics show under **Your topics** and **Suggested topics**.
  </Step>
  <Step title="Build your prompt set">
    Select a topic to see suggested prompts for it, and add the ones you want. **Regenerate** fetches new suggestions (the button shows 20 credits). Or write your own under **Your prompts**. Give each one a category (**General**, **Comparison**, **Commercial** or **Branded**) and a topic. Prompts can be up to 500 characters, and duplicates aren't added.
  </Step>
  <Step title="Test">
    Up to **10 prompts** per run, at **20 credits per prompt**. The button shows the total before you run, for example **Test 5 prompts · 100 credits**.
  </Step>
  <Step title="Read the results">
    Prompts are tested on the AI engines your plan includes. Each prompt returns the platform answers, whether you were named or cited, and which competitors appeared. If a run fails, your credits are refunded automatically.
  </Step>
  <Step title="Import the winners">
    Choose **Import** on a result, or **Import all**. Then pick **Add to tracked prompts** (locked, so it runs every analysis; uses a tracked slot) or **Add as fixed prompt** (pinned in its own slot and never rewritten; paid plans). Imported prompts join your next AI Visibility run.
  </Step>
</Steps>
```
- **Why:** There's no "Generate more" button. The column is "Discover prompts", the button is "Test prompts", and the four categories and the 500-character limit are what the app uses. The two import choices, the engine set and the automatic refund weren't documented. Whether Regenerate is really charged is unverified (expert.md open item 4), so the text only says what the button shows.
- **Source:** live app (Prompt Research: "Discover prompts", "Generate topics", "Add your own topic…", "Your prompts", 4 prompt types, "Test prompts"); PG/playground-client.tsx:85, 695-750, 794-800, 905-917, 1028-1029, 1100-1103, 1190-1191; PG/playground-import-menu.tsx:22-78; PG/playground-results-panel.tsx:189, 262-267; PG/playground-result-card.tsx:61; packages/types/src/entities.ts:6130-6131

### 3. Same outcomes as Prompts; Send to Content Agent  — [ ] approve  [ ] reject
- **Where:** Reading results
- **Type:** consistency / missing
- **Before:**
```mdx
Results use the same vocabulary as [Prompts](/discoverability/ai-visibility/prompts) — mentioned, cited, competitor-only, neither — so what you learn here transfers directly.

Open a result for the full answer, its sources, and the competitors named. A run detail dialog holds everything for a completed run.
```
- **After:**
```mdx
Results use the same outcomes as [Prompts](/discoverability/ai-visibility/prompts) (named and cited, named not cited, cited not named, neither), so what you learn here transfers directly.

**Mention overview** sums up every prompt by engine. Below it, **Full responses** shows each answer with its sources and the competitors named. **Send to Content Agent** turns a result into a blog topic.
```
- **Why:** "Same vocabulary" was followed by a different list. These are the section headings on screen, and the Content Agent hand-off was missing. The run detail dialog moves to Past runs (change 4).
- **Source:** GEO/mention-state.ts:37-70; PG/playground-results-table.tsx:119, 142; PG/playground-results-panel.tsx:311; PG/playground-result-card.tsx:201

### 4. "Past runs"  — [ ] approve  [ ] reject
- **Where:** Run history
- **Type:** accuracy
- **Before:**
```mdx
## Run history

Every run is kept with its status — **In progress**, **Completed**, **Failed**. Open a past run to re-read its results without paying to run it again.
```
- **After:**
```mdx
## Past runs

**Past runs** keeps every run with its status: **In progress**, **Completed** or **Failed**. Open one to re-read its results and import from it, without paying to run it again.
```
- **Why:** The heading on screen is "Past runs". The run window also has Import all.
- **Source:** live app (Prompt Research: "Past runs"); PG/playground-run-history.tsx:18-20, 48, 77; PG/playground-import-menu.tsx:13-15

### 5. Import limits use the UI terms and plan numbers  — [ ] approve  [ ] reject
- **Where:** Import limits
- **Type:** accuracy
- **Before:**
```mdx
Add-on prompt slots are fixed per site and set by your plan. When you're at the cap, importing requires removing an existing add-on prompt or upgrading.
```
- **After:**
```mdx
Your plan sets how many slots you have. Importing into tracked prompts uses one of your tracked slots. Fixed prompts are paid-plan only: the plans table lists 5 on Bit and Byte, and 25 on Infinity (as "Addon prompts"). When a set is full, delete a prompt in Prompt Explorer on the [Prompts](/discoverability/ai-visibility/prompts) page, import into the other set, or upgrade.
```
- **Why:** The UI calls them fixed prompts, and you can also import into a tracked slot. The numbers come from the live plans table.
- **Source:** live app (Plans table: Addon prompts — / 5 / 5 / 25); PG/playground-import-menu.tsx:58-75; PG/playground-results-panel.tsx:225-246; GEO/geo-agent-prompts-sheet.tsx:365-366, 500-502

### 6. "What to test" as two plain lists, current categories  — [ ] approve  [ ] reject
- **Where:** What to test
- **Type:** structure / consistency
- **Before:**
```mdx
<Tip>
  Good candidates: comparison prompts naming you and a competitor; buyer-intent prompts with pricing or procurement language; locational prompts if you sell regionally; and the exact phrasing your sales team hears on calls.
</Tip>

Bad candidates: prompts so broad that every answer is a listicle, and prompts that only your existing customers would type.
```
- **After:**
```mdx
**Good candidates**

- Comparison prompts naming you and a competitor.
- Commercial prompts with pricing or procurement language.
- Prompts about the region you sell in, if you sell regionally.
- The exact phrasing your sales team hears on calls.

**Poor candidates**

- Prompts so broad that every answer is a listicle.
- Prompts that only your existing customers would type.
```
- **Why:** The main content shouldn't sit in an aside, and both halves should look the same (engineer.md 3.10). "Buyer-intent" and "locational" are no longer prompt types.
- **Source:** GEO/intent-config.ts:4-37

### 7. Availability becomes Next steps  — [ ] approve  [ ] reject
- **Where:** Availability (end of page)
- **Type:** structure
- **Before:**
```mdx
## Availability

Prompt Research is a paid-plan feature. Without it, the page shows an upgrade prompt.

<CardGroup cols={2}>
  <Card title="AI Visibility" icon="sparkles" href="/discoverability/ai-visibility/overview">
    Where promoted prompts end up.
  </Card>
  <Card title="Credits" icon="coins" href="/reference/credits">
    What a research run costs.
  </Card>
</CardGroup>
```
- **After:**
```mdx
## Next steps

<CardGroup cols={2}>
  <Card title="Prompts" icon="messages" href="/discoverability/ai-visibility/prompts">
    Where imported prompts are managed and their results show.
  </Card>
  <Card title="How credits work" icon="calculator" href="/reference/credits">
    What a research run costs.
  </Card>
</CardGroup>
```
- **Why:** Availability now sits at the top (change 1). The page ended without a Next steps heading (engineer.md 5.1). Imported prompts are managed on the Prompts page. The credits card uses the target page's title and icon (engineer.md 2.4).
- **Source:** n/a (docs structure); GEO/geo-agent-intent-client.tsx:1013-1047

---

## discoverability/citations.mdx

### 1. Scan window, not just the latest run  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** accuracy
- **Before:**
```mdx
When an AI engine answers a question it cites sources. Citations shows you exactly which URLs and domains those were across your latest run. It's the clearest map of where authority sits in your category.
```
- **After:**
```mdx
When an AI engine answers a question, it cites sources. Citations shows you which sites and pages those were, averaged over the scans you pick in the top bar: **Latest scan**, **Last 4 scans** or **Last 8 scans**. It's the clearest map of where authority sits in your category. Open **Citations** under **Visibility** in the sidebar.
```
- **Why:** The live page shows "Showing Last 8 scans". The scan window applies here.
- **Source:** live app (Citations: "Showing Last 8 scans"); GEO/run-window.tsx:15-19, 32-37; GEO/citations-dashboard/citations-dashboard.tsx:66-67

### 2. Describe the page as it renders; real source types  — [ ] approve  [ ] reject
- **Where:** Citation domains, Top cited sources, Content types
- **Type:** accuracy
- **Before:**
```mdx
## Citation domains

Every domain the answers cited, ranked by frequency, and classified:

| Type | What it is |
| --- | --- |
| **Owned** | Your own domain |
| **Competitor-owned** | A benchmarked competitor's domain |
| **Editorial** | Publications and news sites |
| **Community** | Reddit, forums, Q&A sites |
| **Docs** | Documentation and technical references |
| **Publisher** | Aggregators, listicles and review sites |
| **Other** | Everything else |

<Tip>
  The mix tells you the strategy. Heavy community citation means you need presence in those threads. Heavy editorial citation means PR moves your GEO score more than blogging does.
</Tip>

## Top cited sources

The individual URLs cited most often, with the prompts and platforms that cited each one. **YouTube** and **Reddit** citations are broken out separately, since earning those is a different exercise from earning a link.

## Content types

Cited pages are also classified by format — **Homepage**, **Blog**, **Product**, **Guide**, **How-to**, **Comparison**, **Listicle**, **News**, **Docs**. If comparison pages dominate your category's citations and you don't have one, that's your next page.
```
- **After:**
```mdx
## The headline tiles

Four tiles, each with a trend line across the scans:

| Tile | What it shows |
| --- | --- |
| **Citations / scan** | Every link the AI models cite when answering your tracked prompts, averaged per scan |
| **Mention you** | Share of cited links whose page names your brand |
| **Only competitors** | Share of cited links whose page names a competitor but not you |
| **No brand** | Share of cited links whose page names no brand at all — open ground |

## Sections

- **Who the citations mention**: each scan's citations, split by who they name.
- **By AI model**: which AI models cite sources that know you.
- **Sites that mention you**: third-party sites whose cited pages mention your brand. Keep your listing or mention on them accurate.
- **Your pages AI quotes**: pages on your own site that AI cites. AI repeats what these pages say, so keep the top ones up to date.
- **All sources**: every cited site. Filter by **All**, **Mention you**, **Only competitors** or **No brand**, search with **Search sites**, or narrow by type.
- **Sites to win**: sites AI keeps citing that don't mention you, with the competitors they name instead. Sites cited in every scan come first.
- **By source type**: what kinds of sites AI cites, and who they name.

Select a site to see its pages, the prompts it's cited for, and the brands named in its citations.

## Source types

| Type | What it is | What to do |
| --- | --- | --- |
| **Your site** | Your own domain | Publish |
| **Review site** | Review and listing sites | Claim your listing |
| **Forum & community** | Forums, Reddit and Q&A threads | Join the thread |
| **Blog & article** | Publications, blogs and articles | Pitch a story |
| **Video** | Video platforms such as YouTube | Plan a video |
| **Competitor site** | A competitor's own domain | Monitor it |
| **Other** | Sites Botric can't classify | Reach out |

<Tip>
  The mix tells you the strategy. Heavy forum and community citation means you need presence in those threads. Heavy blog and article citation means PR moves your GEO score more than blogging does.
</Tip>
```
- **Why:** The live type labels are Video, Forum & community, Your site, Competitor site, Review site, Blog & article and Other. "Docs" and "Publisher" don't exist. The content-type list isn't used anywhere in the app. The "What to do" column follows the action each type carries in the code. It's advice, not an on-screen label. The tiles and sections are listed in on-screen order. Sites to win and By source type come after All sources in the code; the live sweep's list stopped at All sources, so check they're on screen before publishing. The cited-pages list (YouTube / Reddit / LinkedIn / Medium filter) is left out because it only renders when the backend sends page data.
- **Source:** live app (Citations: sections, filters, source types); GEO/source-config.ts:51-92; GEO/citation-type-config.ts (no importers); GEO/citations-dashboard/citations-dashboard.tsx:104-160, 179-298, 335-338, 401-404, 462-465; GEO/citations-dashboard/citation-model.ts:16-18; GEO/citations-dashboard/all-sources.tsx:120-185; GEO/citations-dashboard/sites-to-win.tsx:38-56

### 3. Steps point to real sections  — [ ] approve  [ ] reject
- **Where:** Using citations
- **Type:** clarity
- **Before:**
```mdx
<Steps>
  <Step title="Find your own citation share">
    How often is one of your URLs among the sources? That's the practical version of your GEO score.
  </Step>
  <Step title="Study what gets cited instead">
    Open the top competitor-owned URLs. Note their structure — how quickly they answer, how they format, what they state explicitly.
  </Step>
  <Step title="Target the intermediaries">
    Editorial, community and publisher domains that keep appearing are earnable. A mention on a source the models already trust is often faster than out-ranking a competitor's page.
  </Step>
  <Step title="Reinforce what already works">
    Your own pages that already earn citations are your strongest assets. Keep them current — [freshness risk](/search/geo-audit) is real.
  </Step>
</Steps>
```
- **After:**
```mdx
<Steps>
  <Step title="Find your own citation share">
    Check the **Mention you** tile and **Your pages AI quotes**. How often is one of your pages, or a page that names you, among the sources?
  </Step>
  <Step title="Study what gets cited instead">
    Open **Sites to win**: the sites AI keeps citing that don't mention you. Note how their pages work — how quickly they answer, how they format, what they state explicitly.
  </Step>
  <Step title="Target the intermediaries">
    Review sites, forums and blogs that keep appearing are earnable. A mention on a source the models already trust is often faster than out-ranking a competitor's page.
  </Step>
  <Step title="Reinforce what already works">
    Your own pages that already earn citations are your strongest assets. Keep them current — [freshness risk](/search/geo-audit#risk-flags) is real.
  </Step>
</Steps>
```
- **Why:** The steps now name sections that exist, and the old type names are replaced. The loose claim that citation share is "the practical version of your GEO score" is dropped. The freshness link goes to the GEO Audit Risk flags section (anchor from the applied Search group).
- **Source:** GEO/citations-dashboard/citations-dashboard.tsx:136-151, 217-243; GEO/citations-dashboard/sites-to-win.tsx:38-56; GEO/source-config.ts:51-92; docs search/geo-audit.mdx `### Risk flags`

---

## discoverability/competitors.mdx

### 1. Description covers tracked and AI-found brands  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
description: Benchmark your AI visibility against the competitors you selected.
```
- **After:**
```mdx
description: Benchmark how often AI names you against the competitors you track and the brands AI finds on its own — rank, mention rate, share of voice and the questions you lose.
```
- **Why:** The page compares both tracked and AI-found brands. The old description was short and generic.
- **Source:** GEO/competitors-dashboard/overview-sections.tsx:261-263, 298-311

### 2. Lead: tracked and AI-found brands, scan window  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** accuracy
- **Before:**
```mdx
Competitors puts your GEO performance side by side with the set you chose in your [brand profile](/workspace/brand-profile). A score in isolation says little; a score against the people you lose deals to says everything.
```
- **After:**
```mdx
Competitors puts your AI visibility side by side with your competitors: the ones you track from your [brand profile](/workspace/brand-profile), and the brands AI names on its own. A score in isolation says little; a score against the people you lose deals to says everything.

Every number is an average over the scans you pick in the top bar: **Latest scan**, **Last 4 scans** or **Last 8 scans**.
```
- **Why:** The page also includes AI-found brands. The live page shows "Showing Last 8 scans".
- **Source:** live app (Competitors: "Showing Last 8 scans", All · Tracked · AI-found); app/(dashboard)/w/[workspaceId]/geo-agent/[siteId]/competitors/page.tsx:11-12; GEO/competitors-dashboard/competitors-dashboard.tsx:46-47

### 3. One dashboard, no tabs  — [ ] approve  [ ] reject
- **Where:** Tabs → Deep analysis
- **Type:** accuracy
- **Before:**
```mdx
## Tabs

| Tab | Purpose |
| --- | --- |
| **Benchmark** | Headline comparison across your selected competitors |
| **All competitors** | Everyone named in the answers, including brands you never listed |
| **Deep analysis** | Prompt-level and source-level detail |

Each tab is deep-linkable via `?tab=`.

## Benchmark

Your GEO score, mention count and per-platform performance against each competitor. Sparklines show direction over time, so you can see who's gaining on you.

**Share of voice** turns raw mentions into proportions: of all brand mentions across your tracked prompts, what fraction was yours?

## Competitor heatmap

You and every competitor scored on every AI platform in one grid. Platform-specific weaknesses jump out — being strong on ChatGPT and invisible on Perplexity is a common and fixable pattern.

## All competitors

Every brand the AI answers named, not just the ones you benchmark. This is where you discover the competitor you didn't know you had — someone the models consider an alternative to you even though they never come up in sales calls.

<Tip>
  Brands appearing here consistently are worth adding to your benchmark set in [Brand Profile](/workspace/brand-profile).
</Tip>

## Deep analysis

<AccordionGroup>
  <Accordion title="Gap matrix">
    Every tracked prompt against every competitor, showing who was named and who was cited. Reading a row tells you who owns a prompt; reading a column tells you where a competitor is strong.
  </Accordion>
  <Accordion title="Missing prompts">
    Prompts where a competitor appears and you don't at all. The most direct list of ground you've conceded.
  </Accordion>
  <Accordion title="Sources gap">
    Domains that cite a competitor but never cite you. Each one is a concrete outreach or content target.
  </Accordion>
</AccordionGroup>
```
- **After:**
```mdx
## The page at a glance

There are no tabs. From top to bottom:

| Section | What it shows |
| --- | --- |
| **Your rank**, **Mention rate**, **Share of voice**, **Gap to** *leader* | Where you place among every brand AI names, how often AI answers name you, your share of all brand mentions, and your distance to the most-named competitor |
| **Mention rate** trend | You against your competitors, scan by scan |
| **Share of voice** | Who owns the AI conversation: of all brand mentions across your tracked prompts, the share each brand got |
| **Head to head** | You against every competitor |
| **Model-by-model gap** | Per AI model, your mention rate minus each competitor's |
| **Questions you lose** | Prompts where a competitor was named and you weren't |

## Head to head

Each row shows a brand's **GEO score** (only for brands analysed in depth), **Mention rate** and **Share of voice**. Filter by **All**, **Tracked** or **AI-found**:

- **Tracked** brands come from your Brand Profile. You can track up to five.
- **AI-found** brands are ones the scan found in answers on its own. This is where you discover the competitor you didn't know you had — someone the models consider an alternative to you even though they never come up in sales calls.

Choose **+ Track** on an AI-found brand to start tracking it. **Show all** lists every AI-found brand. Select a row to open **You vs** *competitor*: their rate and yours, the models they lead, the gap per scan, and **Sites listing them, not you**.

## Model-by-model gap

Each cell is your mention rate on that AI model minus the competitor's, in percentage points. Blue means you lead; grey means they lead. Select any cell to see the questions you lost to them on that model. Being strong on ChatGPT and invisible on Perplexity is a common and fixable pattern.

## Questions you lose

Each row is a prompt where at least one competitor appeared in the AI answer and you didn't. It shows the AI models that left you out and the competitors named instead. Tick the ones to fix and choose **Write answers** to send them to the Content Agent.
```
- **Why:** The page has no tabs and reads no `tab` parameter. The heatmap lives on the AI Visibility overview, not here. Gap matrix, Missing prompts and Sources gap are now Model-by-model gap, Questions you lose and the "Sites listing them, not you" panel. Brands are tracked with **+ Track** on this page (up to five).
- **Source:** live app (Competitors: Mention rate · last 8 scans; Share of voice; Head to head All · Tracked · AI-found, "+ Track", "Show all N AI-found brands"; Model-by-model gap; "Questions you lose · N", "Write answers"; no tabs); GEO/competitors-dashboard/competitors-dashboard.tsx:78-101; GEO/competitors-dashboard/overview-sections.tsx:55-177, 261-311, 352-355, 374, 418, 475, 544-547; GEO/competitors-dashboard/model-gap-grid.tsx:169-191; GEO/competitors-dashboard/lost-questions.tsx:118-143; GEO/competitors-dashboard/side-sections.tsx:50-128; GEO/use-tracked-competitors.ts:12

### 4. Steps use the real sections  — [ ] approve  [ ] reject
- **Where:** Turning this into work
- **Type:** consistency
- **Before:**
```mdx
  <Step title="Pull their missing prompts">
    Those are prompts you can realistically win.
  </Step>
  <Step title="Read the sources they own">
    If three publications cite them and none cite you, that's a PR brief, not a content brief.
  </Step>
  <Step title="Ship and re-run">
    Compare the benchmark across runs to see whether the gap closed.
  </Step>
```
- **After:**
```mdx
  <Step title="Open Questions you lose">
    Those are prompts you can realistically win. Tick them and choose **Write answers**.
  </Step>
  <Step title="Read the sites that list them">
    Select the competitor in **Head to head** and check **Sites listing them, not you**. If three publications list them and none list you, that's a PR brief, not a content brief.
  </Step>
  <Step title="Ship and re-run">
    Watch the **Mention rate** trend across scans to see whether the gap closed.
  </Step>
```
- **Why:** The steps now match the renamed sections, and there's no Benchmark tab.
- **Source:** GEO/competitors-dashboard/lost-questions.tsx:118-143; GEO/competitors-dashboard/side-sections.tsx:125-128; GEO/competitors-dashboard/overview-sections.tsx:176-180
