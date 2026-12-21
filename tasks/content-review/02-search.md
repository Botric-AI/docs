# Content review 02 — Search

Proposals only. Nothing in the existing docs has changed yet. One new page has been written (see **New pages**).

## Legend

- **[ ] approve / [ ] reject**: tick one per change. Approved changes get applied as find-and-replace: each **Before** block is copied word for word from the current `.mdx` and appears only once in its file.
- **Type**: accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **NEEDS PRODUCT OWNER**: neither the live app nor the code settles this, so the **After** keeps the current text. Approving means "ask the product owner".
- **Source**: `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `SA/` = `app/(dashboard)/w/[workspaceId]/site-audit/_components/`, `GA/` = `app/(dashboard)/w/[workspaceId]/geo-audit/_components/`, `DO/` = `app/(dashboard)/w/[workspaceId]/domain-overview/_components/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). If the live app and the code disagree, the live app wins.

## Summary

- [ ] **15 changes** across 2 pages
  - search/site-audit.mdx: 10
  - search/geo-audit.mdx: 5
- [ ] **1 tagged NEEDS PRODUCT OWNER** (site-audit #7)
- [ ] **1 new page**: search/domain-overview.mdx (needs adding to `docs.json` under the Search group, after `search/geo-audit`)

---

## search/site-audit.mdx

### 1. The score is called "Site Audit", not "Site Health"  — [ ] approve  [ ] reject
- **Where:** Lead paragraph
- **Type:** accuracy
- **Before:**
```mdx
Site Audit is the technical foundation. It crawls the pages you nominate, grades each one, and rolls everything into a single **Site Health** score out of 100.
```
- **After:**
```mdx
Site Audit is the technical foundation. It crawls a set of pages on your site, grades each one, and rolls everything into a single Site Audit score out of 100. It checks classic search signals and also whether AI engines can reach and read your pages.
```
- **Why:** No screen labels the score "Site Health": the score column and the dashboard panel are both titled "Site Audit". Botric picks the first set of pages itself, so you don't "nominate" them. The AI Crawlability and AI Readiness categories are now part of the score.
- **Source:** SA/hero-score-card.tsx:231; SA/report-tabs.tsx:306-311; SA/ai-readiness-section.tsx:36-41; live app (Dashboard Site Audit card: Indexability · Crawl & Security · AI Crawlability · AI Readiness)

### 2. Running an audit: real cost display, progress states, failure, and how to choose pages  — [ ] approve  [ ] reject
- **Where:** Running an audit
- **Type:** accuracy / missing
- **Before:**
```mdx
From the Site Audit page choose **Resync audit** to run a fresh crawl. The cost in credits is shown on the button before you commit.

While a run is in flight, a progress banner sits under the tab bar and the top bar shows **Scanning…**. You can navigate away — the run continues and the sidebar badge updates when it finishes.

<Note>
  A Site Audit run costs credits. If your balance is short, Botric blocks the run and offers to top up. See [How credits work](/reference/credits).
</Note>
```
- **After:**
```mdx
Choose **Resync audit** in the tab bar to audit the same pages again. Hover over the button to see the credit cost. A run costs the same however many pages it covers.

While a run is in progress, a card reads **Auditing your site**, the button shows **Syncing…** and **Site Audit** in the sidebar shows a spinner. You can leave the page — the run carries on. When it finishes, a pop-up compares the new run with your previous one.

If a run fails, the page shows **Audit failed** with a **Retry Audit** button.

<Note>
  A Site Audit run costs credits. If your balance is short, Botric blocks the run and offers to top up. See [How credits work](/reference/credits).
</Note>

## Choosing which pages are audited

Botric picks the pages for your first audit during onboarding. To change them:

<Steps>
  <Step title="Start a new audit">
    Choose the pencil icon (**Edit site**) in the tab bar. A **New SEO Audit** card opens.
  </Step>
  <Step title="Find your pages">
    If you've audited before, Botric fetches your site's pages straight away and pre-selects the ones from your last run. Otherwise choose **Fetch Links**. The crawl usually takes 10–30 seconds.
  </Step>
  <Step title="Pick pages">
    Pages are grouped into tabs by site section. Tick pages one at a time, use the **Select all** box at the top of a group, or choose **All** or **None**. The card shows the most pages your plan allows in one audit.
  </Step>
  <Step title="Run it">
    Choose **Run Audit**. The button shows how many pages you've picked.
  </Step>
</Steps>

**Resync audit** always re-runs the pages from your latest audit.
```
- **Why:** The cost is in the button's tooltip, not on the button. "Scanning…" belongs to AI Visibility; Site Audit shows "Auditing your site" and "Syncing…". The comparison pop-up and the failure state weren't documented. onboarding.mdx sends readers here to "change which pages are crawled", but no page explained how. The per-plan page limits (Free 10, Bit 50, Byte 100, Infinity 200 in `packages/types`) aren't on the live Plans page, so the text points to the limit the card shows instead of quoting numbers.
- **Source:** SA/report-tabs.tsx:236-288; SA/audit-progress-banner.tsx:170; lib/workspace-nav.ts:76; SA/site-detail-client.tsx:89-108 (one flat `seo_audit_run` cost), 240-260, 406-419, 434-442, 507-529; SA/new-audit-flow.tsx:63-79, 117, 128-135, 147-149, 163-172, 205-207, 241-243; packages/types/src/entities.ts:4752-4766; live app (Site Audit "Resync audit"; Credits "Site Audit 100 credits per run")

### 3. Audit Overview card: real labels, score cap, Category Scores wording  — [ ] approve  [ ] reject
- **Where:** Reading the score
- **Type:** accuracy
- **Before:**
```mdx
The hero card shows Site Health out of 100 on a gauge, alongside the change since your previous audit.

| Score | Band |
| --- | --- |
| 90–100 | Excellent |
| 80–89 | Good |
| 70–79 | Fair |
| 0–69 | Needs improvement |

Alongside it: **Total URLs**, **Audited URLs**, **Total issues**, **Critical issues** and **Error pages**, plus domain metrics — **Domain Authority**, **Backlinks**, **Referring Domains** and **Organic Traffic**.

**Potential gain** estimates how far your overall score would rise if you fixed every issue in a category. It's the fastest way to decide where to start.
```
- **After:**
```mdx
The **Audit Overview** card shows your Site Audit score out of 100 on a gauge, with the change since your last audit (for example *+4 pts since last audit*) and a short verdict.

| Score | Band |
| --- | --- |
| 90–100 | Excellent |
| 80–89 | Good |
| 70–79 | Fair |
| 0–69 | Needs improvement |

If one serious failure is concentrated in part of your site, the score is capped rather than averaged, and the card says why: *Held at N because of …*.

The same card has two more columns:

- **Domain profile** — **Domain Authority**, **Backlinks**, **Organic Traffic** and **Referring Domains**.
- **This audit** — **Total URLs** (every internal page found on your site), **Selected URLs**, **Audited URLs**, **Error pages**, **Total issues** and **Critical issues**. Select **Audited URLs**, **Error pages**, **Total issues** or **Critical issues** to open the matching list.

Further down the Overview tab, **Category Scores** shows how many points you could gain overall (*Up to +N pts available to gain*) and how many each category could add (*+N potential*). It's the fastest way to decide where to start.
```
- **Why:** The card is titled "Audit Overview". "Selected URLs" was missing, and the figures sit in two named columns. The score cap message wasn't documented. "Potential gain" isn't a label in the app. The band table is unchanged because the code matches it.
- **Source:** SA/hero-score-card.tsx:38-71, 211, 246, 252-258, 268, 278-322; SA/domain-profile.tsx:25-48; SA/category-score-bars.tsx:125-143, 216-222

### 4. Report tabs: four tabs, no AI Crawlability tab, sections as headings  — [ ] approve  [ ] reject
- **Where:** Report tabs
- **Type:** accuracy / structure
- **Before:**
```mdx
## Report tabs

<AccordionGroup>
  <Accordion title="Overview">
    Hero score, category score bars, domain analytics, top priorities and the page-level grade distribution. Below that, a preview of your three most recent audits with a link to the full [run history](/workspace/reports).
  </Accordion>
  <Accordion title="AI Crawlability">
    Whether AI engines can actually reach your content:

    - **Site crawlable** — are crawlers permitted?
    - **Sitemap found** — is a sitemap published and reachable?
    - **Resources accessible** — can crawlers load the assets a page needs?
    - **Crawl delay** — is anything throttling them?

    This tab also lists AI engine citations detected for the site.

    <Tip>
      Fix crawlability before anything else. An AI engine that can't read a page will never cite it, however good the content is.
    </Tip>
  </Accordion>
  <Accordion title="Technical Audit">
    The full issue list, filterable by severity — **All**, **Critical**, **High**, **Medium**, **Low** — and groupable by category. Each issue expands to show:

    - **Impact** — how much it costs you
    - **Why it matters** — the reasoning
    - **How to fix** — concrete remediation steps
    - The affected URLs
  </Accordion>
  <Accordion title="Priority Fixes">
    The same issues, ranked by expected score improvement rather than by severity. Work top-down.
  </Accordion>
  <Accordion title="Page Reports">
    Every crawled page with its own score and grade. Group by URL path segment to spot a whole section of the site dragging the average down, and open any page to see its specific issues.
  </Accordion>
</AccordionGroup>
```
- **After:**
```mdx
## Report tabs

The report has four tabs: **Overview**, **Technical Audit**, **Priority Fixes** and **Page Reports**. **Audit History** sits below every tab.

### Overview

From top to bottom:

- **Audit Overview** — the score card described above.
- **Indexability** — can Google open, accept and keep each page? A wheel shows how many of its checks pass. A page that fails here can't rank or be cited by AI.
- **AI Readiness** — can ChatGPT, Claude, Perplexity and Copilot get in, and read your pages once they do? It shows two category scores, **AI Crawlability** and **AI Readiness**, then two parts:
  - **Who can get in** — each AI engine in three lanes: **Finds you in search** (scored), **Opens a shared link** and **Learns from your site**. Blocking an engine from training on your site is your choice and doesn't affect its answers.
  - **What AI sees on your pages** — compares a page as a person sees it with what an AI crawler gets, with readability checks run on every page.
- **Crawl readiness** — what your robots.txt allows every crawler, search and AI alike. Each check shows as a pass or a failure: **Site crawlable** or **Site blocked**, **Resources accessible** or **Resources blocked**, **No crawl delay** or **Crawl delay set**, and **Sitemap found** or **No sitemap**. Choose **View robots.txt** to read the file.
- **Top Priority Fixes** — the first fixes to make, when there are any.
- **Page Reports** — a preview of your weakest pages.
- **Category Scores** — all ten scoring categories, each with its share of the Site Audit score. Select a category to see its details and pages.

<Tip>
  Fix AI Crawlability before anything else. An AI engine that can't read a page will never cite it, however good the content is.
</Tip>

### Technical Audit

The full issue list. Filter it by severity (**All**, **Critical**, **High**, **Medium**, **Low** or **Advisory**) and by **Category**. Open an issue to see the pages it affects and, where available:

- **Why it matters** — the reasoning
- **Impact** — how much it costs you
- **How to fix** — concrete remediation steps

### Priority Fixes

The same issues, grouped by severity: **Critical**, **High**, **Medium**, **Low** and **Advisory (not scored)**. Each fix shows the effort involved, how many pages it affects and, where it counts, how many points it adds to your Site Audit score. Open one for the guidance and the list of affected pages. Work from the top down.

### Page Reports

Every audited page with its grade, title, headings, word count, image count, score and number of issues. Group by URL path segment to spot a whole section of the site dragging the average down, and open any page to see its specific issues. **Open Page Agent** turns these issues into ready-to-paste fixes.
```
- **Why:** There's no AI Crawlability tab. AI Crawlability is a scoring category, shown in the AI Readiness section. The crawl checks now live in the Crawl readiness card on Overview, and the citations list isn't shown anywhere. The grade-distribution chart is switched off. Indexability and AI Readiness are new Overview sections. Advisory and the Category filter were missing. Priority Fixes groups issues by severity; it doesn't rank them by score gain. Headings instead of accordions give each tab a linkable anchor (engineer.md 3.5). Other pages that link to "Site Audit → AI Crawlability" can now point to `/search/site-audit#overview`.
- **Source:** SA/report-tabs.tsx:196-205, 296-380, 425-460; SA/indexability-section.tsx:24-36, 231-233; SA/ai-readiness-section.tsx:36-48, 663-747; SA/crawl-readiness.tsx:35-44, 93-105, 114-116, 170; SA/top-priorities.tsx:97, 112; SA/top-pages-card.tsx:43, 51; SA/category-score-bars.tsx:125-128, 176-183; SA/technical-audit-panel.tsx:63-73, 313-322, 637-647; SA/priorities-panel.tsx:28-40, 99-100, 124-131; SA/page-reports-grid.tsx:130-139; SA/pages-table.tsx:116, 131, 167-177; live app (Site Audit tabs: Overview · Technical Audit · Priority Fixes · Page Reports; Overview sections)

### 5. Page grades: no distribution chart  — [ ] approve  [ ] reject
- **Where:** Page grades
- **Type:** accuracy
- **Before:**
```mdx
Each page gets a letter grade with sub-grades, and the distribution chart shows how your pages fall across the bands.
```
- **After:**
```mdx
Each page gets a letter grade with sub-grades, shown in **Page Reports**.
```
- **Why:** The grade-distribution chart is commented out of the Overview tab. The grade list (A+ to F) and the four bands in the table match the app's grade colours, so the table stays.
- **Source:** SA/report-tabs.tsx:368-380; SA/utils.tsx:53-65, 84, 102-104; SA/page-reports-grid.tsx:130, 178-182

### 6. There's no site list page  — [ ] approve  [ ] reject
- **Where:** Managing sites
- **Type:** accuracy
- **Before:**
```mdx
The Site Audit list page holds the sites in this workspace. From it you can **add a site**, **edit** one, or **delete** one.
```
- **After:**
```mdx
Site Audit opens straight onto the first site in your workspace. If the workspace has no site yet, the page asks you to add one: enter the **Website URL** and an optional **Display Label**, then choose **Add Site**. To change which pages are audited, see [Choosing which pages are audited](#choosing-which-pages-are-audited).
```
- **Why:** `/site-audit` redirects to the first site. The site list component (Add Site / Delete Site) isn't used on any route. The only "Edit site" control starts a new page selection (change 2).
- **Source:** SA/site-audit-redirect.tsx:17-38; SA/add-site-inline.tsx:208, 228-257; SA/site-list-client.tsx (no importers outside build output); SA/site-detail-client.tsx:434-442, 569

### 7. Deleting a site  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Managing sites (Warning)
- **Type:** accuracy
- **Before:**
```mdx
  Deleting a site removes its audit history and its GEO reports along with it.
```
- **After:**
```mdx
  Deleting a site removes its audit history and its GEO reports along with it.
```
- **Why:** No reachable screen in the app deletes a site, so readers can't act on this warning. The code can't tell us whether deletion is coming back, or whether it happens some other way (for example by deleting the workspace). Ask the product owner: remove the Warning, or say where deletion lives.
- **Source:** SA/site-list-client.tsx (no importers); SA/site-audit-redirect.tsx:17-38

### 8. Downloads: JSON or PDF; no Compare button  — [ ] approve  [ ] reject
- **Where:** Downloading and comparing
- **Type:** accuracy
- **Before:**
```mdx
## Downloading and comparing

**Download report** exports a completed audit. **Compare** puts two runs side by side so you can show exactly what a fix moved.
```
- **After:**
```mdx
## Downloads and older runs

The download icon in the tab bar (**Download report**) offers **Download JSON** (for AI coding agents) or **Download PDF** (for humans). On some plans downloads are locked.

There's no side-by-side compare view. Instead, a comparison pops up each time a new run finishes. To read an older run in full, open **Audit History** and choose **View**. **View full audit history** opens every run in [Reports](/workspace/reports).
```
- **Why:** The download menu has two formats with these exact labels. There's no Compare control anywhere. Older runs open from Audit History. No other page links to the old heading's anchor.
- **Source:** SA/report-download-button.tsx:122-124, 139-165; SA/audit-history.tsx:87, 143-182; SA/site-detail-client.tsx:240-260, 650-659

### 9. Add a "Next steps" heading  — [ ] approve  [ ] reject
- **Where:** From audit to fixes (end of page)
- **Type:** structure
- **Before:**
```mdx
Site Audit tells you what's wrong. [Page Agent](/content/page-agent) generates the actual fixes for an audited page.
```
- **After:**
```mdx
Site Audit tells you what's wrong. [Page Agent](/content/page-agent) generates the actual fixes for an audited page. Choose **Open Page Agent** on the Audit Overview card or the Page Reports tab to go straight there.

## Next steps
```
- **Why:** Without a heading, the cards look like part of "From audit to fixes" and don't show in the table of contents (engineer.md 5.1). The two Page Agent shortcuts weren't mentioned.
- **Source:** SA/hero-score-card.tsx:327-352; SA/report-tabs.tsx:435-460

### 10. GEO Audit card wording; link the new Domain Overview page  — [ ] approve  [ ] reject
- **Where:** Next steps (cards)
- **Type:** accuracy / missing
- **Before:**
```mdx
  <Card title="GEO Audit" icon="gauge-high" href="/search/geo-audit">
    The same idea, scored for AI citability rather than search.
  </Card>
```
- **After:**
```mdx
  <Card title="GEO Audit" icon="gauge-high" href="/search/geo-audit">
    A separate AI Readiness and Citability check for your site.
  </Card>
  <Card title="Domain Overview" icon="magnifying-glass-chart" href="/search/domain-overview">
    Google traffic, keywords and top pages for any domain.
  </Card>
```
- **Why:** Site Audit now scores AI readiness too, so "rather than search" no longer tells them apart. GEO Audit's headline is "AI Readiness" plus a separate Citability score. Domain Overview is the third Search item and now has a page.
- **Source:** GA/geo-audit-report.tsx:86-87, 143-192; SA/ai-readiness-section.tsx:36-41; lib/workspace-nav.ts:78-83

---

## search/geo-audit.mdx

### 1. Say how GEO Audit relates to Site Audit's AI Readiness  — [ ] approve  [ ] reject
- **Where:** Lead paragraph
- **Type:** consistency
- **Before:**
```mdx
Where [Site Audit](/search/site-audit) asks *is this site technically sound?*, GEO Audit asks *is this site something an AI engine would confidently cite?* Different question, different findings.
```
- **After:**
```mdx
Where [Site Audit](/search/site-audit) asks *is this site technically sound?*, GEO Audit asks *is this site something an AI engine would confidently cite?* Different question, different findings. Site Audit also has an **AI Readiness** section of its own. GEO Audit gives you a separate score and report, built around how citable your site is.
```
- **Why:** Site Audit now includes AI Crawlability and AI Readiness, so readers will see two "AI Readiness" labels. Resolved decision 2 keeps GEO Audit documented as it is; this sentence only tells the two apart.
- **Source:** SA/ai-readiness-section.tsx:36-41; GA/geo-audit-report.tsx:86-87, 147; live app (GEO Audit still in sidebar; Resolved decision 2)

### 2. Running it: which site, the running state, download formats  — [ ] approve  [ ] reject
- **Where:** Running it
- **Type:** accuracy / missing
- **Before:**
```mdx
GEO Audit runs automatically the first time you open the page for a site that's never been audited. After that, **Re-run** starts a fresh scan. A running scan shows live progress; the finished report can be downloaded.
```
- **After:**
```mdx
GEO Audit checks the first site in your workspace. It runs automatically the first time you open the page for a site that's never been audited. After that, **Re-run** starts a fresh scan.

While a scan runs, the page shows **Scanning AI readiness signals** with a progress bar. On the finished report, the download icon gives you a **PDF** or **JSON** copy. On some plans downloads are locked.
```
- **Why:** The first-site rule wasn't documented. There's no step-by-step progress, just one running screen. The two export formats weren't named.
- **Source:** GA/geo-audit-client.tsx:22-25, 44-54, 73-76; GA/geo-audit-running.tsx:34, 43-57; GA/geo-audit-report.tsx:96-137; live app (button "Re-run")

### 3. What it scores: two scores, the sections that exist, as headings  — [ ] approve  [ ] reject
- **Where:** What it scores
- **Type:** accuracy / structure
- **Before:**
```mdx
The report opens with an overall citability score and a band — **Excellent**, **Strong**, **Fair** or **Needs work** — then breaks the score into sections.

<AccordionGroup>
  <Accordion title="Technical readiness">
    The mechanics an answer engine depends on: clean markup, structured data, and content it can parse without executing your application.
  </Accordion>
  <Accordion title="AI crawler access">
    Whether the crawlers behind the major AI platforms are permitted to fetch your pages, and whether anything in your configuration blocks them.
  </Accordion>
  <Accordion title="AI platform readiness">
    How well your content is shaped for the way each platform assembles answers.
  </Accordion>
  <Accordion title="Trust stack">
    The corroborating pages that make a brand safe for a model to cite: an **About page**, **contact information**, a **LinkedIn** presence and similar signals. Models prefer sources they can verify.
  </Accordion>
  <Accordion title="Knowledge-graph presence">
    Whether your brand exists as an entity where models look it up — **Wikipedia**, **Wikidata**, **Crunchbase**. Missing entries are called out with a **Claim listing** action.
  </Accordion>
  <Accordion title="Query intent coverage">
    Which intent types your content covers, shown on a radar chart. Gaps here map directly to prompts you're likely to lose.
  </Accordion>
  <Accordion title="Freshness risks">
    **Content decay** — pages stale enough that a model may prefer a more recently updated source.
  </Accordion>
  <Accordion title="Risk flags">
    Things that actively work against you:

    - **Hallucination bait** — vague or contradictory claims a model may reword into something wrong.
    - **Keyword stuffing** — patterns that read as manipulation.
    - **Prompt-injection surface** — page content that could be interpreted as instructions by a model reading it.
  </Accordion>
  <Accordion title="Top citability gains">
    The ranked list of changes that would most improve your citability. Start here.
  </Accordion>
</AccordionGroup>
```
- **After:**
```mdx
The report, titled **AI Readiness Score for** *your domain*, opens with two scores side by side:

- **AI Readiness** — your headline score out of 100, with a band: **Excellent**, **Strong**, **Fair** or **Needs work**.
- **Citability** — a separate score out of 100, with a letter grade, for how likely AI engines are to quote your site as a source.

The sections below break the result down. A **Score breakdown** at the bottom shows how much each area added to the AI Readiness score, and any penalties.

### Trust stack

The signals that make a brand safe for a model to cite, with an overall grade. Five pillars are each scored out of a maximum: technical, identity, social, academic and consistency. Models prefer sources they can verify.

### AI crawler access

Each AI crawler is listed by name as **Reachable** or **Blocked**.

### Query intent coverage

Which intent types your content covers, shown on a radar chart with a score out of 100 and a short summary of the gaps. Gaps here map directly to prompts you're likely to lose.

### Technical readiness

A checklist of the mechanics an answer engine depends on: crawlers allowed in robots.txt, not blocked to AI bots, a page title, a meta description, a canonical URL, structured data (schema.org), llms.txt, content readable without JavaScript, a declared language, and AI discovery or FAQ files.

### Risk flags

Things that actively work against you, each rated by level:

- **Prompt-injection surface** — hidden or injectable text that a model reading the page could take as instructions.
- **Keyword stuffing** — a word repeated so often it reads as manipulation.
- **Content decay** — how stale your content looks, with an evergreen score out of 100. A model may prefer a more recently updated source.
- **Hallucination bait** — unsourced or ambiguous claims a model may reword into something wrong.

### Top citability gains

Up to eight changes that would most improve your citability, biggest gain first. Start here.
```
- **Why:** The headline score is AI Readiness, and Citability is a second, separate score. The band names are confirmed. "AI platform readiness" and "Knowledge-graph presence" no longer appear on the page, and "Claim listing" doesn't exist. About page, contact and LinkedIn belonged to the removed knowledge-graph section; Trust stack is now five scored pillars. Content decay is a risk flag, not a separate Freshness section. The checklist and labels are the ones on screen. Headings give each section an anchor: discoverability/citations.mdx's "freshness risk" link can point to `/search/geo-audit#risk-flags`.
- **Source:** GA/geo-audit-report.tsx:86-87, 143-236; GA/geo-audit-utils.ts:15-25, 32-52; GA/geo-audit-sections.tsx:86-131, 187-207, 212-247, 252-317, 322-349, 376-402; live app (GEO Audit sections: AI Readiness · Citability · Trust stack · AI crawler access · Query intent coverage · Technical readiness · Risk flags · Top citability gains · Score breakdown)

### 4. Trust stack step points at sections that still exist  — [ ] approve  [ ] reject
- **Where:** Using the results → Build the trust stack
- **Type:** accuracy
- **Before:**
```mdx
    An About page, real contact details and a knowledge-graph entry are cheap wins with outsized effect.
```
- **After:**
```mdx
    Find the lowest-scoring pillar in **Trust stack** and raise that one first.
```
- **Why:** The knowledge-graph section and its About, contact and LinkedIn checks are no longer shown, so readers can't find them in the report.
- **Source:** GA/geo-audit-report.tsx:196-204; GA/geo-audit-sections.tsx:86-131

### 5. Failure state labels; add "Next steps"  — [ ] approve  [ ] reject
- **Where:** If a scan fails (end of page)
- **Type:** accuracy / structure
- **Before:**
```mdx
A network or scan error stops the audit and the page offers **Retry**. A previously completed report stays available in the meantime.

<CardGroup cols={2}>
```
- **After:**
```mdx
If a network or scan error stops the audit, the page says **The audit didn't finish** and offers **Try again**. If you already have a completed report, it stays on screen instead.

## Next steps

<CardGroup cols={2}>
```
- **Why:** The button says "Try again", not "Retry". If a re-run fails, the page keeps showing the saved report and no error card appears. Without a heading, the cards looked like part of the failure section (engineer.md 5.1).
- **Source:** GA/geo-audit-client.tsx:40-42, 78-103; SA/error-card.tsx:38-41

---

## New pages

- **search/domain-overview.mdx** — Domain Overview: how to look up a domain (scope, country, Search, credits note, recent lookups), the headline numbers and two charts, the Top Keywords / Top Pages tables with every column, filters (8-condition limit), export options, and shareable links. Sources: DO/domain-overview-client.tsx, search-bar.tsx, overview-metrics.tsx, keyword-charts.tsx, filters-panel.tsx, export-menu.tsx, recent-searches.tsx, domain-overview-utils.ts; live app (Domain Overview). **Not yet in `docs.json`.** Add `"search/domain-overview"` after `"search/geo-audit"` in the Search group.
