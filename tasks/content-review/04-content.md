# Content review 04 — Content

Proposals only. Nothing in the docs has changed yet.

## Legend

- **[ ] approve / [ ] reject** — tick one per change. Approved changes get applied as find-and-replace: each **Before** block is copied word for word from the current `.mdx` and appears only once in its file. Changes on the same page don't overlap.
- **Type** — accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **NEEDS PRODUCT OWNER** — neither the live app nor the code settles this, so the **After** keeps the current text. Approving means "ask the product owner".
- **Source** — `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `CA/` = `app/(dashboard)/w/[workspaceId]/content-agent/_components/`, `ST/` = `app/(dashboard)/w/[workspaceId]/content-agent/studio/_components/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). The live app overrides the code if they disagree.

## Is "Content Brain" real?

Yes, but it isn't a sidebar item or a page of its own. It lives inside **Blog Agent** in two places:

1. **Setup screen.** Until a Brain exists, Blog Agent opens on a full-page screen titled **Wake up your Content Brain**. It shows four source cards (Site Audit, AI Visibility (GEO), SERP Intelligence, Search Console) and a **Build Content Brain** button (CA/brain-hub.tsx:368, 472). The existing `{/* IMAGE: Content Brain build screen */}` placeholder names a real screen, so it stays as it is.
2. **After it's built.** A **Content Brain · v*N*** card sits at the bottom of Blog Agent's Overview tab. It has **Content preferences**, **View context** and **Update Brain** buttons (ST/overview-tab.tsx:562-605). **View context** opens a **Content Brain** window with tabs (CA/content-brain-modal.tsx:100-106, 172).

So the page stays, and its lead now says where the Brain lives.

**"Content Studio"** is an internal code name for the Blog Agent tabs. The UI only shows it on a fallback gate ("Content Studio needs a completed Content Brain…", ST/content-studio-client.tsx:120), and that gate doesn't normally appear, because Blog Agent shows the setup screen first (CA/content-agent-client.tsx:603). The Blog Agent placeholder `Content Studio, Discover tab` names a label users don't see and a tab that no longer exists. It's renamed to `Blog Agent, Ideas tab` (blog-agent #2).

## Summary

- [ ] **23 changes** across 3 pages
  - content/content-brain.mdx: 6
  - content/blog-agent.mdx: 11
  - content/page-agent.mdx: 6
- [ ] **1 tagged NEEDS PRODUCT OWNER** (blog-agent #10: "a couple of weeks" before a citation)
- Plan facts follow the live plans table: Content Agent is on Bit, Byte and Infinity, not Free. Page Agent costs 200 credits per page.

---

## content/content-brain.mdx

### 1. Description says where the Brain lives and what feeds it  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** clarity
- **Before:**
```mdx
description: The context layer the Content Agent writes from — built from your audits, your visibility data and your market.
```
- **After:**
```mdx
description: What Blog Agent knows about your business before it writes — built inside Blog Agent from your Site Audit, AI Visibility and search data.
```
- **Why:** "Context layer" is jargon. The new description says where you build the Brain and what goes into it.
- **Source:** CA/content-agent-client.tsx:385-490; ST/overview-tab.tsx:571

### 2. Lead: where the Brain lives, plus prerequisites and plan  — [ ] approve  [ ] reject
- **Where:** Lead paragraph and image
- **Type:** missing / structure
- **Before:**
```mdx
Before the Blog Agent writes anything, it builds a **Content Brain**: a consolidated understanding of your business, your market and your current performance. Everything the agent produces is grounded in it.

{/* IMAGE: Content Brain build screen */}
```
- **After:**
```mdx
Before Blog Agent can find ideas or write anything, it needs a **Content Brain**: what Botric knows about your business, your market and how your content is doing. Every idea and blog is based on it.

The Content Brain isn't a separate sidebar item. It lives inside **Blog Agent**. Until you've built one, Blog Agent opens on the **Wake up your Content Brain** screen. After that, it's a card at the bottom of Blog Agent's **Overview** tab.

{/* IMAGE: Content Brain build screen */}

<Info>
  **Before you start:** a completed [Site Audit](/search/site-audit) and [AI Visibility (GEO)](/discoverability/ai-visibility/overview) run. **Plan:** Bit, Byte or Infinity. The Content Agent isn't on Free. See [Plans](/account/plans).
</Info>
```
- **Why:** Readers look for a "Content Brain" sidebar item and don't find one. Prerequisites and plan now sit at the top in one `<Info>`, as engineer.md 3.1 recommends. The image placeholder stays the same.
- **Source:** lib/workspace-nav.ts:119-126; CA/brain-hub.tsx:368; CA/content-agent-client.tsx:160-163, 533-559, 603; ST/overview-tab.tsx:562-605; live app (Sidebar; Plans table: Content Agent "—" on Free)

### 3. Four sources: real labels, which are required, how to add each  — [ ] approve  [ ] reject
- **Where:** The four signals
- **Type:** accuracy
- **Before:**
```mdx
## The four signals

The Brain is assembled from up to four inputs. The build screen shows which are present.

| Signal | Source | Contributes |
| --- | --- | --- |
| **Site Audit** | [Site Audit](/search/site-audit) | Technical health, on-page issues and crawlability of your pages |
| **AI Visibility (GEO)** | [AI Visibility](/discoverability/ai-visibility/overview) | AI mentions, prompts, citations and content-coverage gaps |
| **SERP Intelligence** | Run on demand | Keyword worthiness and platform gaps that sharpen your content |
| **Search Console (GSC)** | [Integrations](/workspace/integrations) | Optional — real Google impressions and queries that further sharpen content |

<Note>
  A completed **Site Audit** is required. GEO and SERP make the output substantially better; Search Console is optional but is the only signal that reflects real Google demand rather than modelled demand.
</Note>
```
- **After:**
```mdx
## The four sources

The setup screen shows four source cards around the brain. Each card says **Required** or **Optional**, and shows **Connected** once that source is ready.

| Source | Required? | What it adds | How to add it |
| --- | --- | --- | --- |
| **Site Audit** | Required | Your pages and their health | **Run** or **Open** takes you to [Site Audit](/search/site-audit) |
| **AI Visibility (GEO)** | Required | Prompts you want AI to cite you for | **Run** or **Open** takes you to [AI Visibility](/discoverability/ai-visibility/overview) |
| **SERP Intelligence** | Required on some plans, optional on others | Search demand for each topic idea | Choose **Run** on the card. It's available once AI Visibility has finished, and takes a few minutes |
| **Search Console** | Optional | Real Google clicks and impressions | **Connect** takes you to [Integrations](/workspace/integrations) |

**Build Content Brain** stays locked until every required source is connected. You also can't build while a SERP analysis is running, so wait for it to finish.

<Note>
  Search Console is optional, but it's the only source built on your site's real Google clicks and impressions.
</Note>
```
- **Why:** Both Site Audit and AI Visibility are required, not just the audit. Whether SERP is required depends on the plan's prompt allowance (a threshold the code marks "TEMPORARY", so no plan names are given). "Run on demand" never said where to run SERP. The "Contributes" text now uses the card wording.
- **Source:** CA/content-agent-client.tsx:41-44, 104, 160-168, 385-490; CA/brain-hub.tsx:180-194, 457-459, 464

### 4. What the Brain knows: where to see it, and the extra tabs  — [ ] approve  [ ] reject
- **Where:** What the Brain knows
- **Type:** missing
- **Before:**
```mdx
## What the Brain knows

It's organised into three views:

- **My Business** — who you are, what you sell, how you position it.
- **My Market** — who else competes, what your buyers ask, where the demand is.
- **My Progress** — what you've published, what's working, what's still open.
```
- **After:**
```mdx
## What the Brain knows

On Blog Agent's **Overview** tab, choose **View context** (the eye icon) on the Content Brain card. The **Content Brain** window shows the version number and when it was last updated. It's organised into three tabs:

- **My Business** — who you are, what you sell, how you position it.
- **My Market** — who else competes, what your buyers ask, where the demand is.
- **My Progress** — what you've published, what's working, what's still open.

Two more tabs appear when they have something to show: **Search performance** when this version was built with Search Console data, and **Version history**, which lists every version with its status and date.
```
- **Why:** The page never said how to open these views. The two extra tabs were missing. The three tab descriptions are kept as they were.
- **Source:** ST/overview-tab.tsx:588-597; CA/content-brain-modal.tsx:92-106, 120-151, 171-177

### 5. Building it: real buttons, author from your profile, the four steps, discovery cost  — [ ] approve  [ ] reject
- **Where:** Building it
- **Type:** accuracy
- **Before:**
```mdx
## Building it

<Steps>
  <Step title="Check your signals">
    The setup screen lists each signal and whether it's ready. Run anything missing.
  </Step>
  <Step title="Set your content preferences">
    Author name and content preferences shape tone and attribution. The author is pre-filled from your profile.
  </Step>
  <Step title="Build">
    The build runs through several stages with live progress. It takes a few minutes.
  </Step>
  <Step title="Discovery runs next">
    On a first build, topic discovery is chained automatically so you land on a set of ideas rather than an empty page.
  </Step>
</Steps>
```
- **After:**
```mdx
## Building it

<Steps>
  <Step title="Connect your sources">
    On the **Wake up your Content Brain** screen, run or connect any required source that isn't ready yet.
  </Step>
  <Step title="Check the author">
    The top of the screen shows **Written as** and your name, taken from your profile. To change it, choose **Edit** (or **Add author** if no name is set). You can add a name, designation, credential and profile URL, plus any terms and topics the agent should avoid.
  </Step>
  <Step title="Build">
    Choose **Build Content Brain**. The build runs through four steps: **Reading your site**, **Connecting AI visibility and search data**, **Writing your brand narrative** and **Finding your first blog topics**. It takes a few minutes, and you can leave the page while it runs.
  </Step>
  <Step title="Topic discovery runs next">
    When the Brain is ready, Botric finds your first blog topics automatically. Discovery costs **20 credits**. If you have fewer than 20 credits, the Brain still builds and discovery is skipped. Add credits, then choose **Find blog ideas** in Blog Agent.
  </Step>
</Steps>
```
- **Why:** These are the real labels and build steps. Discovery has a 20-credit cost and is skipped when you're short. The profile pre-fill is real (the expert audit doubted it): the author name comes from your sign-up name.
- **Source:** CA/content-agent-client.tsx:116-125, 170-209, 363-375, 492-499; CA/brain-hub.tsx:35-56, 368, 380-399, 447, 472; CA/author-prefs.tsx:285, 331-394; ST/studio-utils.tsx:46; ST/overview-tab.tsx:235

### 6. Rebuilding: the real buttons, preferences, and discovery on every rebuild  — [ ] approve  [ ] reject
- **Where:** Rebuilding
- **Type:** accuracy / missing
- **Before:**
```mdx
## Rebuilding

Rebuild after anything that changes your position: a fresh Site Audit, a new GEO run, a repositioning, or a batch of published content. The Brain reflects the signals as they were at build time.

**View context** shows exactly what the current Brain contains, so you can judge whether it's stale.
```
- **After:**
```mdx
## Rebuilding

Rebuild after anything that changes your position: a fresh Site Audit, a new GEO run, a repositioning, or a batch of published content. The Brain reflects your data as it was when it was built.

To rebuild, choose **Update Brain** on the Content Brain card, or **Rebuild new version** in the **View context** window. Both open **Build your Content Brain**:

- **Authors** — at least one is required. Each has a name, plus an optional designation, credential and profile URL. **Add author** adds another.
- **Avoid terms** and **Avoid topics** — words and subjects the agent should stay away from.

Choose **Build Brain** to build a new version, or **Save preferences** to save your changes without building. The **Content preferences** button (the sliders icon) on the card opens the same window.

Each build is a new version (v1, v2 and so on). Blog Agent stays usable while it runs, with a progress band at the top. Every rebuild also runs topic discovery again, at **20 credits**, to find new topics.

**View context** shows exactly what the current Brain contains and when it was last updated, so you can judge whether it's stale.
```
- **Why:** The section never named the button to press. Preferences, authors and the avoid lists weren't documented, and discovery reruns (and costs credits) on every rebuild, not just the first build. The Warning that follows is unchanged.
- **Source:** ST/overview-tab.tsx:577-604; CA/content-brain-modal.tsx:172, 222-226; CA/brain-build-dialog.tsx:71-76, 83-89, 150-168, 182-205; CA/content-agent-client.tsx:345-352, 631-663; CA/brain-rebuild-strip.tsx:10-28

---

## content/blog-agent.mdx

### 1. Description matches the real flow  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** clarity
- **Before:**
```mdx
description: Discover topics from your visibility gaps and generate blog posts built to be cited by AI engines.
```
- **After:**
```mdx
description: Find blog ideas from your search and AI visibility data, write posts built to be cited by AI engines, and track them once they're live.
```
- **Why:** Matches the app's three steps (Find ideas, Write a blog, Publish it) and the tab names.
- **Source:** ST/overview-tab.tsx:103; live app (Blog Agent)

### 2. Lead: Brain first, plan, and fix the "Content Studio" placeholder  — [ ] approve  [ ] reject
- **Where:** Lead paragraph and image
- **Type:** accuracy / structure
- **Before:**
```mdx
Blog Agent is the writing half of the Content Agent. It works from your [Content Brain](/content/content-brain), so topics come from your actual gaps rather than from a generic keyword tool.

{/* IMAGE: Content Studio, Discover tab */}
```
- **After:**
```mdx
Blog Agent is the writing half of the Content Agent. [Page Agent](/content/page-agent) is the other half. It works from your [Content Brain](/content/content-brain), so ideas come from your own search and AI visibility data rather than from a generic keyword tool. The first time you open Blog Agent, you build the Brain.

{/* IMAGE: Blog Agent, Ideas tab */}

<Info>
  **Before you start:** a [Content Brain](/content/content-brain), which needs a completed Site Audit and AI Visibility (GEO) run. **Plan:** Bit, Byte or Infinity. The Content Agent isn't on Free. On Free, Blog Agent shows a lock icon in the sidebar, and the page offers **Upgrade plan**. See [Plans](/account/plans).
</Info>
```
- **Why:** The placeholder named "Content Studio", an internal name users don't see, and a Discover tab that no longer exists. The plan gate moves from the bottom "Availability" section into one `<Info>` at the top (engineer.md 3.1). The sidebar shows a lock, not an "Upgrade" badge.
- **Source:** ST/content-studio-client.tsx:24-30, 151-155; CA/content-agent-client.tsx:533-559, 603; app/(dashboard)/layout.tsx:403-412; live app (Blog Agent tabs; Plans table)

### 3. Tabs are Overview · Ideas · Blogs  — [ ] approve  [ ] reject
- **Where:** Tabs
- **Type:** accuracy
- **Before:**
```mdx
## Tabs

| Tab | Purpose |
| --- | --- |
| **Overview** | Latest topic ideas, recent blogs, and a shortcut to create the next one |
| **Discover** | Run topic discovery and review the suggestions |
| **My Topics** | Topics you've saved for generation |
| **Blogs** | Everything generated, with status |
| **History** | Past discovery runs |
```
- **After:**
```mdx
## Tabs

| Tab | What's there |
| --- | --- |
| **Overview** | Stats (**Ideas to write**, **Saved topics**, **Ready to publish**, **Published**), your next step, **Have a topic in mind?**, **Top ideas**, **Your blogs** and the Content Brain card |
| **Ideas** | Every idea, with **All ideas** and **Saved** filters. Find new ideas or add your own topic here |
| **Blogs** | Blogs **Being written**, **Ready to publish**, **Couldn't finish** and **Published** |

Overview shows where you are in three steps: **Find ideas** → **Write a blog** → **Publish it**. Below that, a card shows your next step, with the button for it.
```
- **Why:** Discover, My Topics and History are gone. Old links to them now open Ideas.
- **Source:** ST/content-studio-client.tsx:24-30, 151-155; ST/overview-tab.tsx:87-97, 103, 200-419, 527-558; ST/ideas-tab.tsx:89-92; ST/blogs-tab.tsx:73, 85, 91, 127; live app (Blog Agent)

### 4. Finding ideas: real buttons, Opportunity Score, groups, own topics, sending prompts in  — [ ] approve  [ ] reject
- **Where:** Discovering topics
- **Type:** accuracy / missing
- **Before:**
```mdx
## Discovering topics

**Discover blog topics** runs a discovery pass against your Brain and returns ranked ideas. Each idea is scored for how likely it is to earn AI citations, and shows the context it came from — a content gap, a competitor's advantage, a Search Console query.

Discovery costs **20 credits** per run.

You can also **add a custom topic** if you already know what you need to write.

Save the ideas worth writing to **My Topics**.
```
- **After:**
```mdx
## Finding ideas

Choose **Find blog ideas** the first time, or **Find new ideas** on the Ideas tab after that. Each run costs **20 credits** and takes a couple of minutes. You can keep working while it runs.

Ideas are grouped into up to three lists: **Improve pages you already have**, **Write for AI prompts you track** and **More ideas**. Each idea shows:

- **Opportunity Score** — how much a blog on this topic could do for you, out of 100. It's based on search demand, competition and how visible you are today. Write ideas scoring 90 to 100 first.
- **Search Volume** — how often people search for it.
- Signal icons from your own Search Console and analytics data: **Striking distance**, **Low CTR**, **No clicks yet**, **Declining**, **Rising** and **AI referrals**.

The help icon above the list (**How to read this list**) explains the scores and signals. Open any idea to see why it's worth writing.

Choose the bookmark (**Save for later**) to keep an idea under **Saved**. You don't need to save an idea to write it.

### Your own topics

Choose **Add your own topic** on Ideas, or use **Have a topic in mind?** on Overview. Type a topic, then choose **Write blog**, or **Save for later instead**. **Prompts you track** lists prompts from AI Visibility that you can use as a starting point.

Other pages can add topics here too: **Send to Content Agent** on [Prompts](/discoverability/ai-visibility/prompts) and [Prompt Research](/discoverability/prompt-research), and **Write answers** on [Competitors](/discoverability/competitors).
```
- **Why:** The button labels were wrong. The score measures opportunity, not citation likelihood. The groups, signals and help key weren't documented. My Topics is gone: saved ideas are a filter on Ideas. Three other pages send topics here, and this page didn't say so.
- **Source:** ST/ideas-tab.tsx:114-117, 132-141, 252-263, 270-274; ST/overview-tab.tsx:235, 414; ST/idea-row.tsx:47-48, 159; ST/ideas-legend.tsx:9-27, 41-42, 49-52; ST/performance.tsx:167-177; ST/topic-insight-utils.ts:197-205; ST/quick-write-card.tsx:201, 245, 270, 344; app/(dashboard)/w/[workspaceId]/geo-agent/_components/prompt-next-step.tsx:193; app/(dashboard)/w/[workspaceId]/playground/_components/playground-result-card.tsx:201; app/(dashboard)/w/[workspaceId]/geo-agent/_components/competitors-dashboard/lost-questions.tsx:75, 141

### 5. Writing a blog: Write blog, the brief, real stages, one at a time  — [ ] approve  [ ] reject
- **Where:** Generating a blog
- **Type:** accuracy / structure
- **Before:**
```mdx
## Generating a blog

<Steps>
  <Step title="Pick a saved topic">
    From **My Topics**, choose a topic and start generation.
  </Step>
  <Step title="Wait for the draft">
    Generation costs **200 credits** and takes a few minutes. Status moves through **Generating** to **Ready**. If it fails, the credits are refunded — the entry is marked **Failed · refunded**.
  </Step>
  <Step title="Review the audit scores">
    Every generated post is scored before you publish it.
  </Step>
  <Step title="Publish and record the URL">
    Publish to your site, then paste the live URL back into Botric so the post can be tracked.
  </Step>
</Steps>
```
- **After:**
```mdx
## Writing a blog

<Steps>
  <Step title="Choose Write blog">
    On any idea, choose **Write blog** (the pen icon). On Overview, you can also choose **Write this blog** in the next-step card.
  </Step>
  <Step title="Check the brief">
    A **Blog brief** window opens with four steps: **Brief** (optional notes for the writer, plus audience, tone, country, language, length and reference links), **Angle** (topic and format), **Keywords** and **Summary**. Botric fills in the angle and keywords for you, and you can edit any of them.
  </Step>
  <Step title="Write it">
    Choose **Write blog · 200 credits**. Writing takes a few minutes and moves through **Researching**, **Outlining**, **Writing**, **Optimizing**, **Fact-checking** and **Final review**. You can leave the page. Botric writes one blog at a time.
  </Step>
  <Step title="Read it">
    When it's done, the idea shows **Blog ready** and the blog moves to **Ready to publish**. Choose **Read it** to open the blog with its **Blog metrics**.
  </Step>
</Steps>

If writing fails, your credits are refunded and the blog appears under **Couldn't finish** on the Blogs tab. Choose **Try again**.
```
- **Why:** The brief step was missing, and these are the real labels and writing stages. The publish step moves to the single publish flow below, so "Publish" no longer appears twice on the page (engineer.md 3.4). A failed blog shows "Couldn't finish". "Failed · refunded" is the Page Agent label.
- **Source:** ST/idea-row.tsx:100-110; ST/overview-tab.tsx:291, 380-388; ST/write-brief-dialog.tsx:90-117, 319, 331; ST/blog-build-loader.tsx:24-31, 776; ST/studio-utils.tsx:47, 131-136; ST/blogs-tab.tsx:85, 91, 103, 118; ST/quick-write-card.tsx:322

### 6. Blog metrics: the panel's name and its six scores  — [ ] approve  [ ] reject
- **Where:** Blog audit scores
- **Type:** accuracy
- **Before:**
```mdx
## Blog audit scores

Each draft is scored on four dimensions:

| Score | Question it answers |
| --- | --- |
| **Citability** | Would an AI engine quote this as a source? |
| **Readability** | Is it clear at a glance? |
| **Originality** | Does it say something the existing sources don't? |
| **Humanization** | Does it read as written rather than generated? |
```
- **After:**
```mdx
## Blog metrics

When you open a finished blog, a **Blog metrics** panel sits beside it. It shows an overall score, word count, read time, and the scores the blog's report includes:

| Score | Question it answers |
| --- | --- |
| **Humanization** | Does it read as written rather than generated? |
| **Citability** | Would an AI engine quote this as a source? |
| **Readability** | Is it clear at a glance? |
| **Originality** | Does it say something the existing sources don't? |
| **Google (SEO)** | Is it set up to rank in Google search? |
| **LLM (GEO)** | Is it set up to be used and cited by AI engines? |
```
- **Why:** The panel is called "Blog metrics", and it also shows Google (SEO) and LLM (GEO). It only shows the scores present in each blog's report, so the text doesn't promise all six every time. The sentence after the table ("Use the scores as a review gate…") is unchanged.
- **Source:** ST/blog-audit-panel.tsx:59-66, 286, 292-367; ST/blog-view.tsx:461

### 7. Downloading: where the button is, in the app's order  — [ ] approve  [ ] reject
- **Where:** Downloading
- **Type:** clarity
- **Before:**
```mdx
Generated posts export as **Markdown (.md)**, **HTML (.html)**, **Word (.docx)** or **PDF (.pdf)** — so they drop into whatever CMS you use.
```
- **After:**
```mdx
Choose **Download** on an open blog, or in the **Publish your blog** window. Blogs download as **Markdown (.md)**, **PDF (.pdf)**, **Word (.docx)** or **HTML (.html)**, so they drop into whatever CMS you use.
```
- **Why:** The page didn't say where to download. The formats are confirmed, now listed in the menu's order.
- **Source:** ST/download-blog-button.tsx:14-19, 87; ST/blog-view.tsx:292; ST/publish-blog-dialog.tsx:121

### 8. Statuses: idea badges and Blogs tab sections  — [ ] approve  [ ] reject
- **Where:** Statuses
- **Type:** accuracy
- **Before:**
```mdx
## Statuses

| Status | Meaning |
| --- | --- |
| **Saved** | Topic saved, not yet generated |
| **Generating** | Draft in progress |
| **Ready** / **Blog ready** | Draft complete and scored |
| **Completed** | Published, with a live URL recorded |
| **Failed · refunded** | Generation failed; credits returned |
| **Skipped** / **Out of scope** | Not pursued |
```
- **After:**
```mdx
## Statuses

Ideas show a badge once you've acted on them:

| Badge | Meaning |
| --- | --- |
| **Saved** | Kept for later, not written yet |
| **Generating** | Being written |
| **Blog ready** | Written. Read it and publish it |
| **Failed** | Writing failed. Your credits were refunded |

The Blogs tab sorts blogs into **Being written**, **Ready to publish**, **Couldn't finish** (credits refunded) and **Published** (live on your site).
```
- **Why:** "Ready", "Completed", "Failed · refunded", "Skipped" and "Out of scope" aren't Blog Agent labels. The last three belong to Page Agent. account/credits.mdx and reference/credits.mdx repeat "Failed · refunded" for blogs and need the same fix in their own group.
- **Source:** ST/studio-utils.tsx:131-136; ST/blogs-tab.tsx:73, 85, 91, 127; ST/page-fix-report.tsx:50-54; ST/website-content-panel.tsx:430

### 9. Publishing and tracking: one publish flow, real labels, Crawl readiness  — [ ] approve  [ ] reject
- **Where:** Closing the loop
- **Type:** accuracy / structure
- **Before:**
```mdx
## Closing the loop

<Steps>
  <Step title="Publish">
    Put the post live on your own domain.
  </Step>
  <Step title="Confirm crawlability">
    Check the page is reachable in [Site Audit → AI Crawlability](/search/site-audit).
  </Step>
  <Step title="Re-run AI Visibility">
    Verify the target prompt moved from a gap to *named and cited*.
  </Step>
</Steps>
```
- **After:**
```mdx
## Publishing and tracking

<Steps>
  <Step title="Publish it">
    Choose **I've published it** on Overview, or **Publish** on an open blog. The **Publish your blog** window walks you through it: get the blog with **Download**, post it on your website, paste the live link, then choose **Mark as published**. The blog moves to **Published**. It's AI-generated, so read it through for accuracy before you post it.
  </Step>
  <Step title="Confirm crawlability">
    In [Site Audit](/search/site-audit), check **Crawl readiness** on the Overview tab to make sure AI crawlers can reach the page.
  </Step>
  <Step title="Re-run AI Visibility">
    Choose **Run Analysis** on [AI Visibility](/discoverability/ai-visibility/overview), then check whether the target prompt moved from a gap to *named and cited*.
  </Step>
</Steps>
```
- **Why:** This is now the page's only publish flow, with the real labels and the app's own accuracy reminder. Site Audit has no "AI Crawlability" tab: crawl checks sit in the **Crawl readiness** section of Overview. The link has no anchor because the Site Audit headings may change in another group.
- **Source:** ST/overview-tab.tsx:293-295; ST/blog-view.tsx:293-297; ST/publish-blog-dialog.tsx:92-135, 173; live app (Site Audit Overview: "Crawl readiness"; AI Visibility: "Run Analysis"; Prompts: "Named and cited")

### 10. Citation timing  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Closing the loop (Note)
- **Type:** accuracy
- **Before:**
```mdx
  AI engines take time to pick up new pages. Allow a couple of weeks between publishing and expecting a citation.
```
- **After:**
```mdx
  AI engines take time to pick up new pages. Allow a couple of weeks between publishing and expecting a citation.
```
- **Why:** Neither the app nor the code gives this time frame. The product owner should confirm "a couple of weeks", or this should change to "Allow some time…".
- **Source:** UNVERIFIED

### 11. Availability moves to the top; end with Next steps  — [ ] approve  [ ] reject
- **Where:** Availability (end of page)
- **Type:** structure
- **Before:**
```mdx
## Availability

Blog Agent requires a plan that includes the Content Agent. Without it, the sidebar item shows an **Upgrade** badge.

<CardGroup cols={2}>
```
- **After:**
```mdx
## Next steps

<CardGroup cols={2}>
```
- **Why:** The plan gate is now in the `<Info>` at the top (change 2), where it's also corrected: a lock icon, not an "Upgrade" badge. The closing cards needed a "Next steps" heading (engineer.md 5.1). The two existing cards (Content gaps, Page Agent) stay.
- **Source:** app/(dashboard)/layout.tsx:403-412; engineer.md 3.1, 5.1

---

## content/page-agent.mdx

### 1. Description: what you get and what it costs  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
description: Generate and apply content fixes for pages your Site Audit already crawled.
```
- **After:**
```mdx
description: Turn a page's Site Audit issues into paste-ready fixes for titles, meta tags, headings and structured data — 200 credits per page.
```
- **Why:** Page Agent fixes markup, not content (content issues are out of scope), and the cost isn't stated anywhere on the page.
- **Source:** packages/types/src/entities.ts:953-959; ST/page-fixes-view.tsx:237-239; live app (Page Agent: "200 credits per page")

### 2. Lead and prerequisites in one place  — [ ] approve  [ ] reject
- **Where:** Lead, image and Requirements
- **Type:** structure / accuracy
- **Before:**
```mdx
Page Agent is the other half of the Content Agent. Instead of writing new pages, it improves the ones you have — working from the issues [Site Audit](/search/site-audit) found on each page.

{/* IMAGE: Page Agent, page list */}

## Requirements

Page Agent needs a **completed Site Audit** for the workspace's site — that's where its list of pages and their issues comes from. Without one, the page directs you to run an audit first.

<Note>
  Unlike the [Blog Agent](/content/blog-agent), Page Agent doesn't need a built [Content Brain](/content/content-brain). Audit data alone is enough.
</Note>
```
- **After:**
```mdx
Page Agent is the other half of the Content Agent. Instead of writing new pages, it improves the ones you have. Pick an audited page and it drafts paste-ready fixes for the issues [Site Audit](/search/site-audit) found on it.

{/* IMAGE: Page Agent, page list */}

<Info>
  **Before you start:** a completed [Site Audit](/search/site-audit) for the workspace's site. That's where the list of pages and their issues comes from. Without one, Page Agent shows **Run a site audit first** with a **Go to Site Audit** button. Unlike [Blog Agent](/content/blog-agent), it doesn't need a [Content Brain](/content/content-brain). **Plan:** Bit, Byte or Infinity. The Content Agent isn't on Free. See [Plans](/account/plans).
</Info>
```
- **Why:** The page had both a "Requirements" section and an "Availability" section (engineer.md 3.1). Both now sit in one `<Info>`, with the real empty-state labels. The image placeholder stays the same.
- **Source:** ST/website-content-panel.tsx:34-53, 132-134; CA/content-agent-client.tsx:532-583; live app (Plans table)

### 3. The page list: order, columns, search and grouping  — [ ] approve  [ ] reject
- **Where:** The page list
- **Type:** accuracy / missing
- **Before:**
```mdx
Every audited page, with its audit score and issue count. Pages with the most to gain sit at the top. **No fixes yet** marks pages you haven't generated for.
```
- **After:**
```mdx
**Fix your pages** lists every page from your latest completed Site Audit, lowest score first, so the pages that need the most work sit at the top. The columns are:

- **Page** — the path and page title.
- **Score** — the page's audit score and grade.
- **Issues** — how many issues the audit found, with a count of critical ones.
- **Fixes** — when fixes were last generated, with a summary such as *4 issues, 4 in scope, 4 fixed, 0 omitted, 0 skipped, 0 failed*. **No fixes yet** marks pages you haven't generated fixes for.

Use **Search pages** to find a page, or switch between **Flat list** and **Group by section**.
```
- **Why:** The list is sorted by lowest score, not by "most to gain". The column names, the run summary, search and grouping weren't documented.
- **Source:** ST/website-content-panel.tsx:75-80, 141-145, 149-156, 167-179, 238-241, 336-353, 407-451; live app (Page Agent: table PAGE · SCORE · ISSUES · FIXES, status text)

### 4. Generating fixes: the cost, the real flow, refunds, reruns  — [ ] approve  [ ] reject
- **Where:** Generating fixes
- **Type:** accuracy / missing
- **Before:**
```mdx
## Generating fixes

<Steps>
  <Step title="Choose a page">
    Open it from the list.
  </Step>
  <Step title="Generate fixes">
    Botric reads the page's audit findings and its content, then produces specific rewrites and additions.
  </Step>
  <Step title="Read the fix report">
    Each fix explains what's wrong, what to change it to, and why it matters.
  </Step>
  <Step title="Apply and re-audit">
    Make the changes on your site, then re-run the Site Audit to confirm the issues cleared.
  </Step>
</Steps>

Generation runs for a minute or two. If it fails, the page offers a retry.
```
- **After:**
```mdx
## Generating fixes

<Steps>
  <Step title="Choose a page">
    Select a row to open the page's fix view. The wrench button on the row starts generating straight away.
  </Step>
  <Step title="Generate fixes">
    Choose **Generate fixes · 200 credits**. To see what's wrong first, choose **Review the** *N* **issues first**. Generation usually takes a few minutes. The page updates on its own when it's done, so you can leave and come back.
  </Step>
  <Step title="Read the fix report">
    Fixes are grouped by category on the left. Each one shows the issue, its priority, where the change goes, a **Now** / **With fix** preview and a paste-ready snippet with **Copy**.
  </Step>
  <Step title="Apply and re-audit">
    Make the changes on your site, then re-run the Site Audit to confirm the issues cleared.
  </Step>
</Steps>

If generation fails, your 200 credits are refunded automatically and the list shows **Failed · refunded**. Choose **Retry**. On a page that already has fixes, **Regenerate fixes** starts a new run. Each run costs 200 credits and is kept, so you can switch between them under **Runs**.
```
- **Why:** The 200-credit cost was missing. Generation takes "a few minutes", not one or two. The real labels, the automatic refund, the regenerate option and run history weren't documented.
- **Source:** packages/types/src/entities.ts:957-959; ST/website-content-panel.tsx:299-301, 361-379, 426-432; ST/page-fixes-view.tsx:165-181, 196-225, 241-256, 262-266, 275-288; ST/page-fix-report.tsx:264-285, 445-467, 479-485, 520-525, 607; live app (Page Agent)

### 5. What fixes cover, and what's out of scope  — [ ] approve  [ ] reject
- **Where:** What fixes look like
- **Type:** accuracy
- **Before:**
```mdx
Fixes are page-level content changes, not sitewide advice:

- Rewritten titles and meta descriptions
- Heading structure corrections
- Missing content sections the page should carry
- Claims to state explicitly rather than imply
- Structured-data and entity additions
```
- **After:**
```mdx
Fixes are paste-ready markup changes for one page. They cover issues such as:

- Titles and meta descriptions
- Heading structure
- Canonical links
- Structured data (JSON-LD)

A fix marked **Site-wide fix** belongs in a template that many pages share.

Page Agent doesn't rewrite your content. Content, image and readability issues are listed under **Not fixed in this run** and marked **Out of scope**, so you can see why there are fewer fixes than issues. Issues the agent tried but couldn't fix show **Skipped** or **Failed**.
```
- **Why:** Content changes such as missing sections and stating claims explicitly are out of scope by design. The list now matches the fix categories in the report, and the out-of-scope list explains the gap between issue and fix counts. The Tip that follows is unchanged.
- **Source:** packages/types/src/entities.ts:953-957, 1074; ST/page-fix-report.tsx:35-41, 50-54, 380-382, 390-418; ST/page-fixes-view.tsx:237-239

### 6. Deep link label; Availability moves to the top; end with Next steps  — [ ] approve  [ ] reject
- **Where:** Deep links from Site Audit; Availability (end of page)
- **Type:** accuracy / structure
- **Before:**
```mdx
Opening Page Agent from a Site Audit page report carries the page through, so you land on that specific page's fixes rather than the list.

## Availability

Page Agent requires a plan that includes the Content Agent.

<CardGroup cols={2}>
```
- **After:**
```mdx
In Site Audit, open a page report and choose **Fix with Page Agent**. You land on that page's fix view rather than the list. Nothing is charged until you choose **Generate fixes**.

## Next steps

<CardGroup cols={2}>
```
- **Why:** This names the real button, and makes clear the deep link doesn't spend credits. The plan gate now sits in the `<Info>` at the top (change 2), and the closing cards get a "Next steps" heading (engineer.md 5.1). The two existing cards (Site Audit, GEO Audit) stay.
- **Source:** app/(dashboard)/w/[workspaceId]/site-audit/_components/page-report-sheet.tsx:448-451, 538-553; engineer.md 3.1, 5.1
