# Botric docs — content & accuracy audit (expert)

_Read-only audit of 41 MDX pages (index.mdx and snippets/ were skipped), checked against /Users/raiya/Desktop/botric/new-saas. Date: 2026-12-21. Nothing has been edited. Every "Suggested after" is a proposal for review._

## Summary

1. **The docs describe an older build of the app.** Whole sections no longer match the code:
   - The onboarding "Pages" step and the Get Started page are both gone. Get Started now redirects to a 4-card setup deck on the Dashboard.
   - The sidebar groups are now untitled / SEARCH / VISIBILITY / CONTENT / CUSTOMER SUPPORT / MORE, not "Discoverability".
   - Site Audit has no "AI Crawlability" tab. Five pages link readers to it.
   - The AI Visibility overview has only Overview, Recommendations and Actions tabs. Content Gaps can't be reached at all.
   - Competitors has no tabs. Blog Agent tabs are now Overview / Ideas / Blogs.
2. **Wrong facts readers will act on:**
   - AI platforms: 11 listed, but only 5 are run (llm-config.ts).
   - Intent types: 9 listed, but only 4 exist.
   - Ticket statuses, call statuses and invoice statuses are wrong.
   - Wrong button labels: "Log out" should be "Sign out", "Sync" should be "Business Profile Sync", "Regenerate" should be "Fetch competitors".
   - Missing controls: there's no Compare, no downgrade, no "Draft reply" and no "What is this?".
   - Integrations says disconnecting keeps your data. The in-app dialogs say the data is removed.
   - Agent analytics lists metrics that don't exist (Avg response time, Customer satisfaction).
3. **Missing features:**
   - Settings → API & MCP (no page at all).
   - Ask, Domain Overview and the Prompts page.
   - Welcome Popup channel.
   - Account deletion.
   - Workspace prompt balance.
   - Search language and aliases.
   - Page Agent's 200-credit cost.
   - How to choose Site Audit pages. onboarding.mdx promises this, but no page explains it.
4. **Terminology and consistency:**
   - "Content gap" has three conflicting definitions.
   - The docs say "add-on prompts"; the UI says "Fixed prompts".
   - Below 70 is "Needs improvement" in some places and "Poor" on the dashboard.
   - Core concepts says "Six ideas" but has seven.
   - The walkthrough call is 15 minutes on one page and 30 on another.
   - A few American spellings slip in: customize, optimized.
5. **Duplication:** the GEO billing rule is restated on 7 pages. The credits cost table and "running out" section appear twice. The roles table, knowledge banners and chat troubleshooting each appear twice or three times.
6. **Counts:** 333 findings: **90 high**, **131 medium**, **112 low**. Every page has at least one finding, and one new page is proposed (account/api.mdx).
7. **Worst pages** (most high-severity findings):
   - search/site-audit (5)
   - workspace/dashboard, workspace/analytics, search/geo-audit, getting-started/onboarding, ai-visibility/prompts, content/blog-agent, account/plans, account/subscription (4 each)
   - ai-visibility/content-gaps: needs a product-owner keep/kill decision.
8. **Product-owner decisions needed before rewriting:**
   - Is GEO Audit retired?
   - Is the Content Gaps tab coming back?
   - Does an Admin role exist? The code contradicts itself.
   - Plan caps and engines per plan.
   - Widget placement: the app says `<head>`, the docs say before `</body>`.
   - "Poor" vs "Needs improvement".
   - Which plans include Conversations.
   - Call length.
9. **Suggested order of work:**
   - First: Get Started (the first-run path is broken), Site Audit, AI Visibility, Blog Agent.
   - Then: Account pages.
   - Then: deduplicate the credits pages.
   - Then: fix spelling and labels.
10. **Voice is good.** The pages read as plain, second-person and British throughout. Most fixes are factual, not stylistic, so the suggested text keeps the existing tone.

**Path shorthand used below:** `W/` = `apps/web/app/(dashboard)/w/[workspaceId]/`. `CA` = `W/chat-agent`. `CAD` = `W/chat-agent/[chatbotId]/_components`. `ENG` = `W/engagements`. `DASH` = `W/dashboard/_components`. Every other path is relative to `new-saas/`. Bare filenames refer to the directory cited just before them in the same finding.

**How this was verified:** five parallel read-only passes checked each docs section against the frontend source. A cross-page pass for terminology, duplication and spelling followed. Facts that only the backend, Stripe or Clerk can settle are marked "needs product owner" and listed at the end.

---

## introduction.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "The sidebar groups a workspace's tools the same way this documentation does:" (and the table: Workspace / Search / Discoverability / Content / Customer Support)
   - **Suggested after:** "The sidebar groups a workspace's tools like this:" then a table with these rows:
     - *(no heading)*: Dashboard, Ask, Brand Profile, Knowledge Source
     - **Search**: Site Audit, GEO Audit, Domain Overview
     - **Visibility**: AI Visibility (GEO), Prompts, Prompt Research, Citations, Competitors, Analytics
     - **Content**: Blog Agent, Page Agent
     - **Customer Support**: Chat Agent, Conversations
     - **More**: Reports, Integrations

     If the docs navigation keeps its own grouping, drop the claim that it matches the sidebar.
   - **Why:** The sidebar has no "Workspace" or "Discoverability" group. Analytics, Reports and Integrations sit elsewhere, and Ask, Domain Overview and Prompts are missing.
   - **Source:** apps/web/lib/workspace-nav.ts:55-150
2. **Severity:** high · **Type:** accuracy
   - **Before:** "A four-step wizard reads your website, drafts your brand profile, finds your competitors and picks the pages to audit."
   - **Suggested after:** "A short wizard reads your website, drafts your brand profile and finds your competitors. Botric picks the pages for your first audit."
   - **Why:** The Pages step no longer exists (the server auto-selects pages), and the wizard has 3–6 steps depending on account.
   - **Source:** apps/web/app/(onboarding)/onboarding/_components/onboarding-flow.tsx:344, 836-838, 897-899
3. **Severity:** high · **Type:** accuracy
   - **Before:** "<Step title=\"Work the Get Started checklist\">" / "Six tasks take you from a fresh workspace to a live chat agent and your first AI-optimized blog post."
   - **Suggested after:** Title "Finish setting up". Body: "A four-card setup deck at the top of your dashboard walks you through connecting Google Analytics and Search Console, launching a chat agent and generating your first blog post."
   - **Why:** The Get Started page redirects to the Dashboard. The checklist is now a 4-step deck.
   - **Source:** apps/web/app/(dashboard)/w/[workspaceId]/get-started/page.tsx:3-10; apps/web/app/(dashboard)/w/[workspaceId]/dashboard/_components/setup-deck.tsx:50-94, 226
4. **Severity:** medium · **Type:** consistency
   - **Before:** "Ved, our founder, runs 15-minute onboarding calls for new accounts — [book a slot](https://calendly.com/botric-ai/30min)."
   - **Suggested after:** Needs product owner. Pick one length and use it on all three pages that mention the call.
   - **Why:** This says 15 minutes, but the link is "/30min". account/contact-support.mdx says "Book 30 minutes", and reference/troubleshooting.mdx says "Thirty minutes". The app itself links to https://calendly.com/botric-ai.
   - **Source:** apps/web/app/(dashboard)/layout.tsx:746
5. **Severity:** low · **Type:** consistency
   - **Before:** "AI-optimized blog posts" (Fix card) and "AI-optimized blog post"
   - **Suggested after:** "AI-optimised"
   - **Why:** The docs otherwise use British spelling (organised, prioritised, colours).
   - **Source:** n/a (style)
6. **Severity:** low · **Type:** missing
   - **Before:** "Account-level settings — profile, team, plans, credits and invoices —"
   - **Suggested after:** "Account-level settings — profile, team, API access, plans, credits and invoices —"
   - **Why:** Settings also has an **API & MCP** page (Beta), and no docs page covers it.
   - **Source:** apps/web/lib/workspace-nav.ts:178
7. **Severity:** low · **Type:** consistency
   - **Before:** "Organizations, workspaces, sites, agents and credits — how they relate."
   - **Suggested after:** "Organizations, workspaces, sites, prompts, runs, agents and credits — how they relate."
   - **Why:** This card's list doesn't match the sections on the Core concepts page.
   - **Source:** n/a (docs-internal)

## getting-started/quickstart.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "Onboarding is a four-step wizard." (and Steps Website / Brand / Competitors / Pages)
   - **Suggested after:** "Onboarding is a short wizard." Steps:
     - **Website Setup**
     - **Brand Context**
     - **Competitors**
     - **Choose Plan** (new accounts only)

     Add: "New accounts also see two optional questions (About You, How You Found Us) that you can skip." Delete the Pages step.
   - **Why:** These are the real step titles. There is no Pages step.
   - **Source:** apps/web/app/(onboarding)/onboarding/_components/onboarding-sidebar.tsx:24-59; onboarding-flow.tsx:80-108, 332-344, 836-838
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Name the workspace, paste your website URL, and pick your target market (one country)."
   - **Suggested after:** "Paste your website URL (the workspace name fills in from it), then choose where your customers are (one country) and your search language."
   - **Why:** The URL field comes first and auto-fills the name. "Search language" is a fourth field.
   - **Source:** apps/web/app/(onboarding)/onboarding/_components/step-website-url.tsx:165-170, 248, 275, 298, 325
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "If you're a brand-new account you'll pick a plan straight after — free, or a paid plan with a 7-day trial."
   - **Suggested after:** "If you're a brand-new account, the last step is **Choose Plan**: **Continue with Free**, or start a paid plan with a 7-day free trial (a card is required)."
   - **Why:** The plan choice is a wizard step, and /onboarding/plans redirects into it. The 7-day trial is confirmed.
   - **Source:** apps/web/app/(onboarding)/onboarding/plans/page.tsx:3-6; step-choose-plan.tsx:73-79, 155; plans/_components/plan-data.ts:8
4. **Severity:** low · **Type:** accuracy
   - **Before:** "The moment your workspace exists, Botric fires two jobs in parallel:"
   - **Suggested after:** "As soon as your workspace exists, Botric starts two jobs:"
   - **Why:** The GEO run is triggered after the audit, not in parallel. "Fires" is also jargon.
   - **Source:** onboarding-flow.tsx:896-904
5. **Severity:** high · **Type:** accuracy
   - **Before:** "Open **Dashboard** in the workspace sidebar. You get two headline numbers:"
   - **Suggested after:** "Open **Dashboard**. The top row shows AI Mention Rate, AI Agent Visits (7 days), Share of Voice and Fixes Pending. Below it, the **AI Visibility (GEO)** and **Site Audit** panels show each score."
   - **Why:** No dashboard element is labelled "Site Health". The score panels are titled "AI Visibility (GEO)" and "Site Audit".
   - **Source:** apps/web/app/(dashboard)/w/[workspaceId]/dashboard/_components/visibility-panels.tsx:320, 437; summary-stats.tsx:311, 362, 443, 555
6. **Severity:** high · **Type:** accuracy
   - **Before:** "**Get Started** in the sidebar tracks six tasks and shows your progress as a ring:" (and the 6-row table)
   - **Suggested after:** Rename the section to "## 5. Finish the setup deck". Text: "A deck at the top of your Dashboard tracks four steps and shows *N of 4 done*." Table:

     | Step | Button | Goes to |
     | --- | --- | --- |
     | See Agents Traffic | Connect GA4 | Integrations |
     | Connect Search Console | Connect GSC | Integrations |
     | Launch Chat Agent | Launch | Chat Agent |
     | Generate a Blog | Generate | Blog Agent |

     Then add: "**Skip** moves a card to the back."
   - **Why:** Get Started is not in the sidebar and its route redirects. Three of the old tasks are gone, Search Console is new, and progress shows as a bar, not a ring.
   - **Source:** workspace-nav.ts:55-150; get-started/page.tsx:3-10; setup-deck.tsx:51-94, 226-231
7. **Severity:** low · **Type:** clarity
   - **Before:** "progress banners and the sidebar badges pick up where you left off."
   - **Suggested after:** "while a run is in progress, the Site Audit and AI Visibility (GEO) sidebar items show a spinner."
   - **Why:** States the real behaviour.
   - **Source:** workspace-nav.ts:40-43, 76, 95

## getting-started/account-setup.mdx

1. **Severity:** medium · **Type:** accuracy
   - **Before:** "Open the user menu at the bottom of the sidebar and choose **Log out**."
   - **Suggested after:** "Open the user menu at the bottom of the sidebar, choose **Sign out** and confirm."
   - **Why:** The label is "Sign out", and a confirm dialog follows.
   - **Source:** packages/ui/src/components/app-sidebar.tsx:491, 510-516
2. **Severity:** low · **Type:** accuracy
   - **Before:** "Otherwise enter your **first name**, **last name** and **email address**."
   - **Suggested after:** "Otherwise enter your **First Name**, **Last Name** and **Email**, then choose **Continue with Email**."
   - **Why:** These are the exact labels, and the step was missing its button.
   - **Source:** apps/web/app/(auth)/sign-up/page.tsx:428, 446, 466, 510
3. **Severity:** low · **Type:** accuracy
   - **Before:** "or go back and use a different email."
   - **Suggested after:** "or choose **Use a different email**."
   - **Why:** This is the real control. reference/troubleshooting.mdx already uses the label.
   - **Source:** sign-up/page.tsx:381
4. **Severity:** medium · **Type:** clarity
   - **Before:** "Use the same method you signed up with. A Google-created account and an email-created account with the same address are the same account, but Google sign-in is the quickest route back in."
   - **Suggested after:** Needs product owner. If they are the same account: "You can sign in with either method. If your Google account uses the same email address, both open the same Botric account."
   - **Why:** The note tells readers to use the same method, then says it doesn't matter. Account linking is Clerk/back-end behaviour, so the code here can't settle it.
   - **Source:** UNVERIFIED
5. **Severity:** low · **Type:** missing
   - **Before:** "Your name and organization name are editable under **Settings → Profile**."
   - **Suggested after:** Add: "Your email address can't be changed there. Contact support to change it."
   - **Why:** The Email field is locked in the UI.
   - **Source:** apps/web/app/(dashboard)/settings/_components/settings-content.tsx:270-278
6. **Severity:** low · **Type:** accuracy
   - **Before:** "| Subscription | When you pick a plan | Free, or a paid plan with a 7-day trial |"
   - **Suggested after:** "| Subscription | At the **Choose Plan** step of onboarding | Free, or a paid plan with a 7-day trial |"
   - **Why:** The plan is chosen inside the wizard.
   - **Source:** onboarding-flow.tsx:316-317
7. **Severity:** low · **Type:** structure
   - **Before:** "## Signing out" section
   - **Suggested after:** Keep it here and replace the duplicate in account/profile.mdx with a link.
   - **Why:** The same content appears on two pages.
   - **Source:** n/a

## getting-started/onboarding.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "description: The four-step wizard that reads your website, builds your brand profile, and starts your first audit."
   - **Suggested after:** "description: The setup wizard that reads your website, builds your brand profile, finds your competitors and starts your first audit."
   - **Why:** The step count varies (3–6).
   - **Source:** onboarding-flow.tsx:344
2. **Severity:** high · **Type:** structure / missing
   - **Before:** "## Step 1 — Website" … "## Step 4 — Pages"
   - **Suggested after:** For a new account, list the steps as:
     1. Website Setup
     2. About You (optional: main goal, role, AI engines you care about; **Skip for now**)
     3. Brand Context
     4. How You Found Us (optional; **Skip**)
     5. Competitors
     6. Choose Plan

     Add: "When you add another workspace later, you see only Website Setup → Brand Context → Competitors."
   - **Why:** The two optional steps are undocumented, and the step names don't match the UI.
   - **Source:** onboarding-sidebar.tsx:24-59; onboarding-flow.tsx:100-108, 332-346; step-about-you.tsx:110, 156, 173, 196; step-found-us.tsx:56, 99
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "Three fields:" (Workspace name / Website URL / Target market)
   - **Suggested after:** "Four fields:" then:
     - **Website URL** — the site Botric will read, audit and track.
     - **Workspace Name** — filled in from your URL; must be unique.
     - **Where are your customers?** — one country. Competitor discovery and prompts are anchored to it.
     - **Search language** — the language your prompts are written in.
   - **Why:** The field order and labels are different, and Search language is missing.
   - **Source:** step-website-url.tsx:248, 275, 293, 298, 325
4. **Severity:** low · **Type:** accuracy
   - **Before:** "this step also shows the credit cost of creating a workspace and warns you when your balance is short."
   - **Suggested after:** "this step warns you if you don't have enough credits for the new workspace's first Site Audit and AI Visibility report. It shows what's needed, your balance, and **Buy credits** / **Upgrade**."
   - **Why:** The cost only appears when the balance is short.
   - **Source:** step-website-url.tsx:203-235, 389-405
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Brand name** |" … "| **Brand colours** | Chat agent theming, extracted from your favicon |"
   - **Suggested after:** Rows:
     - **Brand/Website Name**
     - **Summary**
     - **Topics** (up to 5; at least one required)
     - **Other names you're known by** (optional, up to 10)
     - **Brand Colors** (Primary, Secondary, Accent)

     Also mention the read-only **Visibility Snapshot**: Domain Authority, Backlinks, Organic Traffic, Referring Domains.
   - **Why:** These are the real labels. The aliases field and the snapshot are missing.
   - **Source:** step-brand-details.tsx:165-168, 245, 289-296, 367, 389, 410-446; apps/web/lib/brand-aliases.ts:14
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "Topics are ordered — the first is treated as primary. You can add, remove and reorder them."
   - **Suggested after:** "You can add and remove topics." Ask the product owner whether the first topic is primary.
   - **Why:** There is no reorder control. "Primary" is only implied by one GEO hook.
   - **Source:** step-brand-details.tsx:36-120; geo-agent/_components/use-tracked-competitors.ts:95
7. **Severity:** low · **Type:** accuracy
   - **Before:** "Add a competitor manually by name and website." / "Retry the search if it failed or returned nothing useful."
   - **Suggested after:** "Add your own competitor by name, website and topic." / "Choose **Try again** if the search failed, or **Search again**. If it's slow, choose **Add competitors yourself**." Add: "You need at least one competitor selected to continue."
   - **Why:** These are the real labels, plus the topic field and the minimum of one.
   - **Source:** step-competitors.tsx:159-162, 183-188, 313-315, 347, 358-394
8. **Severity:** high · **Type:** accuracy
   - **Before:** "## Step 4 — Pages" (whole section and its Tip)
   - **Suggested after:** Delete it. Replace with: "Botric picks the pages for your first Site Audit, starting with your home page, up to your plan's page limit."
   - **Why:** The step was removed, and the audit runs with autoSelect.
   - **Source:** onboarding-flow.tsx:836-838, 896-899, 1010-1011; step-choose-plan.tsx:161-165
9. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Brand-new accounts** go to the plans screen after step 4. … Pick **Free**, or start a paid plan with a **7-day trial**."
   - **Suggested after:** "**Brand-new accounts** finish with **Choose Plan**. Choose **Continue with Free** (no card needed), or **Start 7-day trial** on a paid plan. You add a card, and you're only charged if you keep the plan. Nothing is created until a plan is active."
   - **Why:** These are the real labels and structure.
   - **Source:** step-choose-plan.tsx:73-79, 126, 141-155; trial-checkout-dialog.tsx:121-123, 235; onboarding-flow.tsx:316-317
10. **Severity:** high · **Type:** accuracy
    - **Before:** "6. You land on **Get Started** in the new workspace."
    - **Suggested after:** "6. You land on the workspace **Dashboard**. Its cards fill in as the runs finish."
    - **Why:** The redirect goes to /dashboard.
    - **Source:** onboarding-flow.tsx:909-913
11. **Severity:** low · **Type:** accuracy
    - **Before:** "5. **AI Visibility (GEO)** starts in parallel." / "If the GEO run fails to start, the AI Visibility page offers an inline retry."
    - **Suggested after:** "5. **AI Visibility (GEO)** starts straight after." / "If it fails to start, choose **Run Analysis** on the AI Visibility page."
    - **Why:** The runs are sequential.
    - **Source:** onboarding-flow.tsx:896-904
12. **Severity:** low · **Type:** accuracy
    - **Before:** "Nothing is saved to your account until the final step"
    - **Suggested after:** "Your workspace isn't created until the final step"
    - **Why:** Progress is saved to an onboarding session on the server.
    - **Source:** use-onboarding-session.ts:55-58
13. **Severity:** medium · **Type:** consistency
    - **Before:** (Changing things later) "Re-run the audit or change which pages are crawled."
    - **Suggested after:** Keep it, but search/site-audit.mdx must explain how to change pages. Today it doesn't (see the Site Audit findings).
    - **Why:** This promises a task that no page explains.
    - **Source:** n/a

## getting-started/navigation.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "Below it, the workspace's tools in five groups:" (whole AccordionGroup, including "Overview (untitled group)" and "DISCOVERABILITY")
   - **Suggested after:** "Below it, the workspace's tools in six groups:" Then, in this order:
     - (top, no heading): Dashboard, **Ask** (Beta), Brand Profile, Knowledge Source
     - **SEARCH**: Site Audit, GEO Audit, **Domain Overview**
     - **VISIBILITY**: AI Visibility (GEO), **Prompts**, Prompt Research, Citations, Competitors, Analytics
     - **CONTENT**: Blog Agent, Page Agent
     - **CUSTOMER SUPPORT**: Chat Agent, Conversations
     - **MORE**: Reports, Integrations
   - **Why:** Get Started is gone and the group is named VISIBILITY. Ask, Domain Overview and Prompts are missing from the docs, and three items sit in different groups.
   - **Source:** apps/web/lib/workspace-nav.ts:55-150
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "offers **Add workspace** — which starts [onboarding]"
   - **Suggested after:** "offers **Add Workspace**, which starts onboarding. At your plan's workspace limit it shows **Upgrade** (or **Limit reached** on the top plan)."
   - **Why:** This is the exact label, and the limit states were undocumented.
   - **Source:** packages/ui/src/components/workspace-switcher.tsx:37, 195; apps/web/app/(dashboard)/layout.tsx:622-648, 720-724
3. **Severity:** low · **Type:** accuracy
   - **Before:** "lets owners and admins rename or delete one"
   - **Suggested after:** "lets owners and admins rename or delete one from its ⋯ menu"
   - **Why:** Says where the controls are. The menu item reads "Delete project", which looks like a UI label bug to flag to the product team.
   - **Source:** workspace-switcher.tsx:166-180
4. **Severity:** low · **Type:** accuracy
   - **Before:** "| Blue on **Conversations** |"
   - **Suggested after:** "| **Conversations** |". Add a row: "Spinner on Site Audit / AI Visibility (GEO): a run is in progress."
   - **Why:** The badge uses the theme colour, not fixed blue, and the spinner state was missing.
   - **Source:** packages/ui/src/components/app-sidebar.tsx:270-302; workspace-nav.ts:40-45
5. **Severity:** low · **Type:** accuracy
   - **Before:** "An **Upgrade** pill on an item means your plan doesn't include it."
   - **Suggested after:** "A lock icon on an item means your plan doesn't include it. Hover to see **Upgrade**; selecting it opens Plans."
   - **Why:** It's a lock icon, and the text only shows on hover.
   - **Source:** packages/ui/src/components/upgrade-button.tsx:31-58
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "It turns amber as the balance runs low and red when it's nearly out."
   - **Suggested after:** "It turns amber below 50 credits and red at zero."
   - **Why:** These are the exact thresholds.
   - **Source:** apps/web/app/(dashboard)/_components/credit-pill.tsx:71-89
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Subscription chip** — shows trial, cancellation or payment-due states."
   - **Suggested after:** "**Subscription chip** — appears only when something needs attention: days left in your trial, **Payment failed** / **Approve payment**, or **Subscription expired**."
   - **Why:** The chip has no cancellation state.
   - **Source:** apps/web/app/(dashboard)/_components/subscription-status-chip.tsx:29-82
8. **Severity:** low · **Type:** clarity
   - **Before:** "**Docs, demo and support** links."
   - **Suggested after:** "**Docs**, **Book a demo** and **Support** buttons, plus a light/dark theme toggle."
   - **Why:** These are the real controls.
   - **Source:** packages/ui/src/components/top-nav.tsx:156-205
9. **Severity:** medium · **Type:** accuracy
   - **Before:** "On Site Audit and AI Visibility detail pages the top bar also shows the site's favicon, its domain, the scan status (*Scanning…*, *Scan Complete*, *Scan failed*) and the market the scores cover."
   - **Suggested after:** "On Site Audit and AI Visibility pages the top bar shows the site's favicon and domain. AI Visibility adds the scan status (*Scanning…*, *Scan Complete*, *Scan failed*) and the market. Site Audit shows the last run time, page count and error count."
   - **Why:** Site Audit doesn't show scan status or the market.
   - **Source:** geo-agent/[siteId]/layout.tsx:57-66, 101-104; site-audit/_components/site-detail-client.tsx:307-348
10. **Severity:** medium · **Type:** accuracy
    - **Before:** "Profile, Workspaces, Manage Admins, Plans, Subscription, Credits, Invoices, Contact Support. A **back** control at the top returns you to the workspace you came from."
    - **Suggested after:** "Profile, Workspaces, Manage Admins, API & MCP, Plans, Subscription, Credits, Invoices, Contact Support. **Back to <workspace name>** at the top returns you to that workspace. Open Settings from the user menu at the bottom of the sidebar."
    - **Why:** API & MCP was missing, and the entry point wasn't stated.
    - **Source:** workspace-nav.ts:174-184; app-sidebar.tsx:351-362, 458-482
11. **Severity:** high · **Type:** accuracy
    - **Before:** "/w/<workspaceId>/geo-agent/<siteId>/competitors?tab=deep-analysis"
    - **Suggested after:** "/w/<workspaceId>/reports?tab=site-audit&site=<siteId>"
    - **Why:** The GEO Competitors page reads no `tab` parameter, so this example link doesn't work.
    - **Source:** geo-agent/[siteId]/competitors/page.tsx; reports/_components/reports-tabs-client.tsx:22-26
12. **Severity:** low · **Type:** missing
    - **Before:** (deep-links code block)
    - **Suggested after:** Add the valid `tab` values:
      - Site Audit: `overview`, `technical-audit`, `fixes`, `pages`
      - Conversations: `logs`, `tickets`, `leads`, `calls`
      - Reports: `monthly`, `geo`, `site-audit`
    - **Why:** Readers can't build links without them.
    - **Source:** site-detail-client.tsx:53; conversations-tabs-client.tsx:18-23; reports-tabs-client.tsx:22-26

## getting-started/core-concepts.mdx

1. **Severity:** medium · **Type:** accuracy
   - **Before:** "Six ideas explain almost everything in Botric."
   - **Suggested after:** "Seven ideas explain almost everything in Botric."
   - **Why:** The page has seven H2 concepts (Organization, Workspace, Site, Prompts, Reports and runs, Agents, Credits). The description also lists a different six.
   - **Source:** n/a (docs-internal)
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "- **Plan credits** — granted each billing cycle, reset when the cycle rolls over."
   - **Suggested after:** "- **Plan credits** — on paid plans, granted each billing cycle and reset when it rolls over. On Free they're a one-time grant."
   - **Why:** Free credits are one-time (800).
   - **Source:** apps/web/app/(dashboard)/settings/plans/_components/plans-content.tsx:127-131, 309
3. **Severity:** low · **Type:** accuracy
   - **Before:** "Add-on credits are consumed after plan credits. When a run would exceed your balance, Botric blocks it and offers to top up."
   - **Suggested after:** "Plan credits are used first, then add-on packs, oldest first. When a run would exceed your balance, Botric blocks it and offers add-on credits (on active paid plans) or an upgrade."
   - **Why:** This is the UI's own wording, and add-ons need an active paid plan.
   - **Source:** settings/credits/_components/credits-content.tsx:129, 300, 591; insufficient-credits-dialog.tsx:64, 144
4. **Severity:** low · **Type:** missing
   - **Before:** "## Agents" (bullet list)
   - **Suggested after:** Add "**Ask** (Beta)" and "**Domain Overview**", or say why they're left out.
   - **Why:** Both are live sidebar items with no docs page.
   - **Source:** workspace-nav.ts:60, 79-83
5. **Severity:** low · **Type:** clarity
   - **Before:** "| **Tracked prompts** | Generated and refilled by Botric | The set refills to your plan's cap on every run |"
   - **Suggested after:** "| **Tracked prompts** | Generated and refilled by Botric | Refilled to your site's tracked cap on every run |"
   - **Why:** The cap is per site, and on shared-prompt plans it comes from the site's prompt share.
   - **Source:** geo-agent/_components/geo-agent-site-context.tsx:196-201
6. **Severity:** low · **Type:** structure
   - **Before:** "Every GEO run bills for the full tracked cap plus your add-on prompts — not just the prompts currently visible."
   - **Suggested after:** Keep this one-line version here, but explain the rule fully only in reference/credits.mdx and link to it from the other pages.
   - **Why:** The same billing rule is restated on 7 pages (core-concepts, ai-visibility/overview, ai-visibility/prompts, prompt-research, account/credits, reference/credits, troubleshooting). That makes updates error-prone.
   - **Source:** n/a
## workspace/dashboard.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "A selector at the top scopes the time-based cards. Options are **Last 7 days**, **Last 30 days**, **Last 90 days** and **All time**."
   - **Suggested after:** "The dashboard shows the last 30 days. Some cards use their own window, for example **AI Agent Visits · 7d**." Drop the "vs prev. period" sentence. The app shows "vs prev. run", "vs prev. 7d" and "since last audit" / "since last run".
   - **Why:** The range is fixed at 30 days and there is no selector. DateRangeSelector only appears on chat-agent analytics.
   - **Source:** W/dashboard/_components/dashboard-content.tsx:38; summary-stats.tsx:339, 419, 511; visibility-panels.tsx:63-64; W/chat-agent/[chatbotId]/analytics/_components/agent-analytics-content.tsx:79
2. **Severity:** high · **Type:** accuracy
   - **Before:** "The top row carries the headline counters: chat sessions, leads, tickets and bookings for the selected range."
   - **Suggested after:** "The top row shows **AI Mention Rate**, **AI Agent Visits · 7d** (needs Google Analytics), **Share of Voice** and **Fixes Pending**. On plans with a chat agent, a **Support · 30d** cell adds Chats, Leads and Tickets."
   - **Why:** The cells are different, and bookings isn't in the top row.
   - **Source:** W/dashboard/_components/summary-stats.tsx:42-46, 311, 361, 443, 555, 593, 620-627
3. **Severity:** medium · **Type:** missing
   - **Before:** (add above "## Summary stats")
   - **Suggested after:** "## Setup steps — Until you finish them, a deck at the top lists four steps: **See Agents Traffic**, **Connect Search Console**, **Launch Chat Agent** and **Generate a Blog**."
   - **Why:** This is where the old Get Started checklist now lives.
   - **Source:** W/dashboard/_components/setup-deck.tsx:50-93; dashboard-content.tsx:75-76
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "Anything that needs your attention right now — a failed run, a critical audit issue, a knowledge source that didn't train — surfaces here with a link to the page that fixes it."
   - **Suggested after:** "The **Needs Attention** card lists critical audit issues, a stale audit, a low GEO score, lost visibility, failed runs and failed training. Each has a **View** link."
   - **Why:** Gives the card title and the full list of alert types.
   - **Source:** W/dashboard/_components/alerts-card.tsx:18-35, 46, 105
5. **Severity:** high · **Type:** consistency
   - **Before:** "| 0–69 | Needs improvement |" and "using the same bands as Site Health"
   - **Suggested after:** Needs product owner: pick one word. The dashboard says "Poor"; the Site Audit and GEO score cards say "Needs improvement".
   - **Why:** The app disagrees with itself, so the docs can't match both.
   - **Source:** W/dashboard/_components/utils.ts:13-18; visibility-panels.tsx:79; W/site-audit/_components/hero-score-card.tsx:66; W/geo-agent/_components/geo-hero-score-card.tsx:21-52
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "## Site Health" (heading) and "Your Site Audit score out of 100"
   - **Suggested after:** "## Site Audit"
   - **Why:** The panel is titled "Site Audit". "Site Health" doesn't appear on the dashboard.
   - **Source:** visibility-panels.tsx:437
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "Below it, the GEO insights section breaks out mention rate, the platforms you were tested on, and your most urgent content gaps."
   - **Suggested after:** "The panel shows **AI sources cite you**, **Content gaps** and **AI engines tested**, plus a **What moves this score** list. Below it you'll find **Top AI Prompts Mentioning You**, **Brand Perception** and a competitor comparison by AI platform."
   - **Why:** This is what the section actually renders.
   - **Source:** visibility-panels.tsx:343-349; geo-insights-section.tsx:143-145, 176-205
8. **Severity:** medium · **Type:** accuracy
   - **Before:** "Both headline cards have a **What is this?** explainer"
   - **Suggested after:** Delete the Tip.
   - **Why:** "What is this?" only exists on Analytics.
   - **Source:** W/analytics/_components/analytics-section-parts.tsx:292 (only hit)
9. **Severity:** low · **Type:** accuracy
   - **Before:** "Selecting the card opens the full [Site Audit](/search/site-audit) report." / "Selecting the card opens [AI Visibility]"
   - **Suggested after:** "Use the links in each panel's step list (**Fix**, **Review**, **Open**) to go to the full report."
   - **Why:** The panel itself isn't a link.
   - **Source:** visibility-panels.tsx:40-52, 292-312, 419-429
10. **Severity:** medium · **Type:** accuracy
    - **Before:** "Without a connection it prompts you to connect GA4."
    - **Suggested after:** "The **AI Traffic** card covers the last 30 days. Without Google Analytics it shows **Connect GA4**. On plans without traffic analytics it's hidden."
    - **Why:** On plans without traffic analytics the card is hidden, not a prompt.
    - **Source:** W/dashboard/_components/ai-traffic-summary-card.tsx:92, 98-99, 163-180
11. **Severity:** high · **Type:** accuracy
    - **Before:** "- **Knowledge sources** — how many items are trained." (and the whole Engagement list)
    - **Suggested after:** List the real cards:
      - **Sites citing you**
      - **Chat Sessions Trends**
      - **Conversation Trends**
      - **Leads Trend**
      - **Tickets & Bookings**
      - **Visitor Distribution by Country**
      - **Conversation Categories**
      - **Most Asked Questions**
      - **Recent Conversations**

      Add: "Until you create your first chat agent, only the agent card shows."
    - **Why:** The Knowledge sources card is commented out, and the other names are out of date.
    - **Source:** dashboard-content.tsx:119-163; citations-card.tsx:82; sessions-trend-chart.tsx:87; conversation-trends.tsx:72; leads-trend-chart.tsx:43; engagement-chart.tsx:63; location-usage-card.tsx:34; conversation-categories.tsx:73; most-asked-questions.tsx:43; recent-conversations.tsx:49
12. **Severity:** low · **Type:** accuracy
    - **Before:** "On plans without chat agents, the engagement cards are replaced by an upgrade prompt."
    - **Suggested after:** "On plans without chat agents, the engagement cards are blurred behind **Unlock Chat & Content Agent analytics** with **Upgrade to unlock**."
    - **Why:** Uses the exact labels.
    - **Source:** W/dashboard/_components/locked-analytics.tsx; dashboard-content.tsx:166-178
13. **Severity:** low · **Type:** missing
    - **Before:** (none)
    - **Suggested after:** Mention the domain-profile card (authority, backlinks, traffic) and the Blog Agent cards.
    - **Why:** Both render but aren't documented.
    - **Source:** dashboard-content.tsx:83-87, 108-114

## workspace/brand-profile.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "### Topic weights" (the whole subsection, incl. "Weights let you tell Botric that one line of business matters more than another.")
   - **Suggested after:** Delete it, or replace it with: "Botric balances your topics automatically."
   - **Why:** Weights are computed in the background. No UI shows or edits them, so the user can't "tell Botric" anything. The "(up to 5, weighted)" in the table is misleading for the same reason.
   - **Source:** W/brand-profile/_components/brand-profile-client.tsx:150-174, 453-460, 559; there is no weight input in render (895-1035)
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Brand name** |" … "| **Core topics** (up to 5, weighted) |" … "| **Target market** |" … "| **Brand colours** |"
   - **Suggested after:** Use the UI labels:
     - **Brand/Website Name**
     - **Summary**
     - **Topics** (up to 5; at least one needed to save)
     - **Where are your customers** (one country)
     - **Brand Colors** (Primary, Secondary, Accent)
   - **Why:** These are the exact labels.
   - **Source:** brand-profile-client.tsx:67, 291-295, 901-903, 916, 942-944, 959-983
3. **Severity:** medium · **Type:** missing
   - **Before:** (field table)
   - **Suggested after:** Add two rows:
     - **Prompt language**: "Prompts are written in this language, so AI engines answer in it. Applies from the next run."
     - **Other names**: "Up to 10 other spellings of your brand."
   - **Why:** Both fields are on the page but undocumented.
   - **Source:** brand-profile-client.tsx:923-938, 1008-1019; apps/web/lib/brand-aliases.ts:14
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "Change any field and choose **Save**."
   - **Suggested after:** "Change any field and choose **Save changes**. A bar warns you about unsaved changes. Competitor edits are also saved only when you choose **Save changes**."
   - **Why:** This is the exact label, and the page should say that competitor edits are held until you save.
   - **Source:** brand-profile-client.tsx:879-886, 1022-1024, 1053, 1070
5. **Severity:** high · **Type:** accuracy
   - **Before:** "**Sync** re-reads your live website and proposes an updated profile. The result modal tells you:"
   - **Suggested after:** "**Business Profile Sync** re-checks your website after you confirm. If something changed, it updates and saves your profile straight away and keeps your countries and brand colours. The result shows **Profile updated** (with **What changed** and whether competitors were refreshed) or **Nothing new detected**."
   - **Why:** The button name is wrong, and sync saves the profile; it doesn't propose changes.
   - **Source:** brand-profile-client.tsx:130-133, 693-710, 877, 1039-1041, 1086-1133
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Add** a competitor by name and website. Manually added competitors are marked…" / "**Regenerate** to have Botric find a fresh set from your current topics. … de-duplicated by name and domain."
   - **Suggested after:** "**Add** a competitor by name, website and the topic it **Competes on**. Competitors you add yourself are kept when you sync or fetch. **Fetch competitors** finds a fresh set from your topics without re-reading your site. Duplicates (same name and website) are dropped."
   - **Why:** There's no visible "manual" marker, and the button is **Fetch competitors**, not Regenerate.
   - **Source:** W/brand-profile/_components/competitors-section.tsx:121, 168, 193-210; brand-profile-client.tsx:104-118, 691-695, 734-755
7. **Severity:** low · **Type:** clarity
   - **Before:** "| **Brand colours** | Chat agent theming |"
   - **Suggested after:** Needs product owner.
   - **Why:** The chat agent's Brand Color defaults to #2662D9 in the frontend and never reads the brand profile (see support/chat-agent/build #4).
   - **Source:** W/chat-agent/[chatbotId]/_components/info-appearance-tab.tsx:107, 200

## workspace/knowledge-source.mdx

1. **Severity:** high · **Type:** missing
   - **Before:** "<Step title=\"Choose Add item\">" / "Pick a source type from the picker."
   - **Suggested after:**
     - New first step: "Choose **Add Knowledge Source**, enter a **Name** and an optional **Description**, then choose **Create**."
     - Then: "On the source's card, choose **Add Item** and pick a type."
   - **Why:** Items live inside a named knowledge source, and the steps skip creating it, so a new user can't follow them.
   - **Source:** W/knowledge-source/_components/knowledge-source-client.tsx:116-118, 514-566, 617, 749-766
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Four counters sit at the top: **Total items**, **Knowledge sources**, **Training progress** and **Linked agents**. Below them, each source type has its own list."
   - **Suggested after:** "Four counters sit at the top: **Knowledge Sources**, **Total Items**, **Training Progress** and **Linked Agents**. Below them, each knowledge source has its own card, with its items grouped by type."
   - **Why:** The counter order and casing differ, and items are grouped per source, not in one list per type.
   - **Source:** knowledge-source-client.tsx:244-248, 777-800
3. **Severity:** high · **Type:** accuracy
   - **Before:** "Give Botric a URL and it crawls and indexes the page."
   - **Suggested after:** "Enter a URL and choose **Fetch Links**. Botric finds your site's internal pages; pick the ones to add (up to 100)."
   - **Why:** It's a multi-page crawl with a cap. The card text "Crawl and index a URL" is fine.
   - **Source:** W/knowledge-source/_components/add-website-inline.tsx:26, 149, 163, 200
4. **Severity:** medium · **Type:** missing
   - **Before:** "Drag and drop, or browse. Supported: PDF, DOCX, PPTX, TXT and MD."
   - **Suggested after:** Add the limits:
     - Files: up to 25 MB per upload.
     - Audio (MP3, WAV) and video (MP4, MOV, WEBM): up to 100 MB.
     - Text: up to 25,000 characters.
     - FAQ answers: up to 1,000 characters.
   - **Why:** Users run into these limits with no warning.
   - **Source:** knowledge-source/_components/utils.ts (MAX_TOTAL_FILE_SIZE); media-utils.ts; add-item-inline.tsx:101; add-text-inline.tsx:11; add-qa-inline.tsx:12
5. **Severity:** high · **Type:** accuracy
   - **Before:** "Every list supports **view**, **edit** and **delete**."
   - **Suggested after:** "You can **view** or **delete** each item. To rename a knowledge source or change its description, edit the source itself. Each item shows **Synced**, **Pending** or **Failed**."
   - **Why:** Item rows only have view and delete icons.
   - **Source:** ksource-files-list.tsx:25-45, 170, 180; ksource-qa-list.tsx:146, 155; ksource-websites-list.tsx:293, 302; knowledge-source-client.tsx:937-984
6. **Severity:** medium · **Type:** missing
   - **Before:** "**Audio** and **Video** require a plan with video/audio knowledge."
   - **Suggested after:** Add: "Creating knowledge sources needs a paid plan. On Free, **Add Knowledge Source** shows an upgrade badge."
   - **Why:** The plan gate is undocumented.
   - **Source:** knowledge-source-client.tsx:752-765; packages/api-client/src/hooks/useSubscriptionGate.ts:144-147
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "- **Some items failed to train** — retry those items."
   - **Suggested after:** Link to support/chat-agent/build.mdx for the full banner list instead of repeating it. Use the real title, **Some knowledge source items failed to train**, and say that failed items are skipped. Use **Manage Sources**.
   - **Why:** There's no per-item retry. The banner list is also duplicated on three pages (knowledge-source, chat-agent/build, troubleshooting).
   - **Source:** W/chat-agent/[chatbotId]/_components/knowledge-status-banner.tsx:88-170
8. **Severity:** low · **Type:** missing
   - **Before:** "### Websites" / "### FAQs" / "### Files"
   - **Suggested after:** Add a "### Text" subsection, or remove the per-type subsections.
   - **Why:** Of the six types, only three have subsections.
   - **Source:** n/a
9. **Severity:** low · **Type:** clarity
   - **Before:** "Each item is chunked and embedded."
   - **Suggested after:** "Botric reads and indexes each item."
   - **Why:** "Chunked and embedded" is developer jargon for this audience.
   - **Source:** n/a

## workspace/reports.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** the Monthly Reports table, from "| **Site Health** |" to "| **Google Ranking Improvements** |"
   - **Suggested after:** Describe the current report:
     - **AI visibility**: score, key insights, performance by AI engine, top AI prompts, share of voice.
     - **Site health**: technical SEO health and important fixes.
     - **Google Search**: including "Close to page one".
     - **Website traffic**: channels, visits from AI engines, audience, most-viewed pages, where AI visitors land.
     - **Blog performance**, **Botric agents** and **Recent activity**.
   - **Why:** The table describes the old layout (Google Ranking Improvements is "temporarily hidden").
   - **Source:** apps/web/app/(dashboard)/monthly-report/_components/monthly-report-content.tsx:95-135; human/report-human.tsx:125-171; human/ai-overview.tsx; human/site.tsx; human/search.tsx; human/traffic.tsx; human/activity.tsx
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Search Console sections need [Google Search Console connected](/workspace/integrations). Without it, those panels are omitted."
   - **Suggested after:** "Without Search Console or Google Analytics, the report shows a **Google Search isn't connected** or **Website traffic isn't connected** card with a connect button."
   - **Why:** The panels are replaced by cards, not omitted, and GA4 also feeds the report.
   - **Source:** human/search.tsx:13-27; human/traffic.tsx:13-28
3. **Severity:** low · **Type:** accuracy
   - **Before:** "Reports can be downloaded as PDF."
   - **Suggested after:** "Choose **Download PDF** next to the month picker. Use the month picker to open earlier months."
   - **Why:** The month picker is missing from the docs.
   - **Source:** W/reports/_components/reports-list-content.tsx:72-97
4. **Severity:** high · **Type:** accuracy
   - **Before:** "Open any run to read the report exactly as it was, or compare it against another run." / "with the same open-and-compare behaviour."
   - **Suggested after:** "Each row shows the date, score and status, with a download button, above a score trend chart. To open an older audit in full, use **Audit History** on the Site Audit page."
   - **Why:** The Reports tabs can't open or compare runs.
   - **Source:** W/reports/_components/site-audit-history-tab.tsx:60-62; geo-history-tab.tsx:54-56
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "Every Site Audit run for the selected site — overall score, issue count, date and status"
   - **Suggested after:** "Your latest 50 Site Audit runs for the selected site, with pages analysed, date, score and status."
   - **Why:** No issue count is shown, and the list is capped at 50.
   - **Source:** site-audit-history-tab.tsx:15, 56
6. **Severity:** low · **Type:** accuracy
   - **Before:** "One picker at the top scopes all three tabs to a site. Workspaces with a single site default to it."
   - **Suggested after:** "The page has three tabs: **Monthly Reports**, **AI Visibility (GEO)** and **Site Audit**. If you have more than one site, a picker at the top chooses which one."
   - **Why:** The tabs aren't named anywhere on the page, and the picker only appears when there's more than one site.
   - **Source:** W/reports/_components/reports-tabs-client.tsx:22-26, 61-65, 113
7. **Severity:** medium · **Type:** consistency
   - **Before:** "<Tip>" "Publish a fix, re-run, and compare the two reports side by side."
   - **Suggested after:** "Publish a fix, re-run, and check the comparison Botric shows when the new audit finishes."
   - **Why:** There's no side-by-side compare control. Site Audit pops up a comparison after each run.
   - **Source:** W/site-audit/_components/site-detail-client.tsx:222-265

## workspace/analytics.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "| **GA4** | Google Analytics 4 |" / "| **GSC** |" and headings "## GA4" / "## GSC"
   - **Suggested after:** Use the tab names **AI Traffic**, **Google Analytics** and **Google Search Console**.
   - **Why:** These are the exact tab labels.
   - **Source:** W/analytics/_components/analytics-content.tsx:39-43
2. **Severity:** high · **Type:** accuracy
   - **Before:** "A date-range control (30, 60 or 90 days) scopes every chart, and each metric is charted against the previous period"
   - **Suggested after:** "Choose **7d**, **30d** (the default), **60d** or **90d**. A comparison with the previous period appears once Botric has enough history."
   - **Why:** There's also a 7-day option, and the comparison isn't always shown.
   - **Source:** analytics-content.tsx:23-33, 147
3. **Severity:** medium · **Type:** missing
   - **Before:** (none)
   - **Suggested after:** "The top bar shows whether Google Analytics and Search Console are connected. **Sync** pulls fresh data."
   - **Why:** These controls are undocumented.
   - **Source:** analytics-content.tsx:166-182, 300-318
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "- **AI Visitors** — sessions that arrived from an AI assistant." / "- **Share of all traffic** — … shown as a donut."
   - **Suggested after:**
     - Four figures: **AI Traffic** (sessions), **AI Visitors** (users), **Engagement Rate** and **Share of All Traffic**.
     - Then a card per assistant, the trend chart, **AI Traffic by Assistant** (donut), **Pages receiving AI traffic** and a **By AI assistant** table.
     - Selecting an assistant filters the tab.
   - **Why:** AI Visitors counts users, not sessions, and the donut is the per-assistant split.
   - **Source:** W/analytics/_components/ai-traffic-section.tsx:65-110, 221, 430-470; ai-share-donut.tsx:46; ai-pages-card.tsx:264
5. **Severity:** high · **Type:** accuracy
   - **Before:** "- **Summary** — active users, new users, sessions, engagement rate, average engagement time and bounce rate" and "- **Devices** and **Events**"
   - **Suggested after:** "Summary: **Active Users**, **New Users**, **Sessions** and **Engagement Rate**. Then **Sessions by channel**, **Top channels**, **Traffic acquisition**, **Pages**, **Countries** and **Events**."
   - **Why:** The page has no average engagement time, no bounce rate and no Devices section.
   - **Source:** W/analytics/_components/ga4-summary.tsx:54-78; ga4-tables.tsx:714-729, 769-824
6. **Severity:** high · **Type:** accuracy
   - **Before:** the whole "## GSC" list (Summary / Trend / Queries / Pages / Countries)
   - **Suggested after:** Rewrite for the new tab:
     - **This month in search** and **Search health score**.
     - KPIs: **Clicks**, **Non-brand clicks**, **Impressions**, **Avg position**, **Question-style impr.** and **Pages on page 1**.
     - **Performance**, broken down by queries, pages, countries, devices and dates.
     - **Daily trend, annotated**, **Where impressions really come from**, **What changed**, **Long questions you show up for**, **Page health**, **Indexing hygiene**, **Ranking, not clicked** and **Striking distance**.
   - **Why:** The old GSC tab has been replaced.
   - **Source:** analytics-content.tsx:376-378; search-intel/search-intel-section.tsx:156-206; kpi-row.tsx:31-73; breakdown-card.tsx:30-35; opportunity-cards.tsx:14, 74
7. **Severity:** low · **Type:** missing
   - **Before:** "Analytics is a paid-plan feature."
   - **Suggested after:** Add: "On Free, each tab shows **Available on paid plans**." Also add: "Clicks and impressions per AI landing page appear once Search Console is connected."
   - **Why:** Gives the exact label and documents a column that's locked without GSC.
   - **Source:** analytics-section-parts.tsx:132; ai-pages-card.tsx:49-80, 324-327
8. **Severity:** low · **Type:** clarity
   - **Before:** "Three data sources sit behind one sticky tab bar."
   - **Suggested after:** "It has three tabs, one per data source."
   - **Why:** "Sticky" is UI jargon and doesn't help the reader.
   - **Source:** n/a

## workspace/integrations.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "Disconnecting stops data collection immediately; historical data already pulled stays in your reports."
   - **Suggested after:** "Disconnecting Search Console clears its cached data. Disconnecting Google Analytics removes your Analytics data from Botric; if you reconnect, Botric re-imports the last 30 days." Whether past monthly reports keep the data: needs product owner.
   - **Why:** Both confirm dialogs say the opposite of the docs.
   - **Source:** W/integrations/_components/gsc-connection-dialog.tsx:381-383; ga4-connection-dialog.tsx:597-599
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Zoho CRM, HubSpot, WhatsApp Business and Google Calendar appear on the page marked **Coming soon**."
   - **Suggested after:** "Gmail, Zoho CRM, HubSpot, WhatsApp Business and Google Calendar are marked **Coming Soon**."
   - **Why:** Gmail is missing, and the label casing is wrong.
   - **Source:** integrations-client.tsx:130-167, 210, 228
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "When your plan doesn't include an integration, its tile shows an **Upgrade** badge linking to [Plans](/account/plans)."
   - **Suggested after:** "When your plan doesn't include an integration, its tile reads **Upgrade to unlock** and can't be opened. A banner, **Integrations are available on paid plans**, links to Plans."
   - **Why:** A locked tile is disabled, and the link is in the banner.
   - **Source:** integrations-client.tsx:182-192, 229-230, 428-441, 454
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "If nothing matches, you're told which domain it looked for — verify that property in Search Console and retry."
   - **Suggested after:** "If that Google account has no verified property for your domain, you see **No property found** with the domain Botric looked for. Use **Open Search Console** to verify it, or **Try a different account**."
   - **Why:** These are the exact labels and options.
   - **Source:** gsc-connection-dialog.tsx:232-250
5. **Severity:** low · **Type:** accuracy
   - **Before:** "Each connected integration shows its status and offers **Sync now** and **Disconnect**."
   - **Suggested after:** "Open a tile (**Manage**) to see its status (**Connected**, **Revoked**, **Error**, or for GA4 **Choose a property**), when it last synced, a sync button, **Disconnect**, **Reconnect** if access was lost, and **View analytics**."
   - **Why:** The statuses and the other buttons are undocumented.
   - **Source:** gsc-connection-dialog.tsx:84-88, 280-291, 316-347; ga4-connection-dialog.tsx:78-84, 490
6. **Severity:** medium · **Type:** consistency
   - **Before:** "The **See Agents Traffic** task on your Get Started checklist links straight here with GA4 pre-selected."
   - **Suggested after:** "The **See Agents Traffic** step in the setup deck on your Dashboard opens the Google Analytics connection directly."
   - **Why:** Get Started has been replaced by the setup deck.
   - **Source:** W/dashboard/_components/setup-deck.tsx:50-62; integrations-client.tsx:401-404
7. **Severity:** low · **Type:** missing
   - **Before:** "<Step title=\"Choose Connect\">" (GSC) and the GA4 paragraph
   - **Suggested after:** Make GA4 a numbered Steps block like GSC: Connect → authorise → choose the property (Botric highlights the one that **Matches your site**).
   - **Why:** Two parallel tasks are written in two different formats, and GA4 has no steps.
   - **Source:** ga4-connection-dialog.tsx:266, 402

## search/site-audit.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "<Accordion title=\"AI Crawlability\">" (whole accordion, including "This tab also lists AI engine citations detected for the site.")
   - **Suggested after:** "The report has four tabs: **Overview**, **Technical Audit**, **Priority Fixes** and **Page Reports**." Then move the crawl checks (Site crawlable, Sitemap found, Resources accessible, Crawl delay) to a note: "On Overview, the **Crawl readiness** card shows…". Drop the citations sentence.
   - **Why:**
     - There's no AI Crawlability tab.
     - The citations component isn't used anywhere.
     - Five other pages link readers to "Site Audit → AI Crawlability" (content-gaps, blog-agent, troubleshooting, and twice in this page's own Tip). All of them need updating to "Site Audit → Overview → Crawl readiness".
   - **Source:** W/site-audit/_components/report-tabs.tsx:196-205, 296-330; crawl-readiness.tsx:36-43, 95, 114; ai-engine-citations.tsx (no importers)
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Hero score, category score bars, domain analytics, top priorities and the page-level grade distribution. Below that, a preview of your three most recent audits"
   - **Suggested after:** "**Audit Overview** (score, domain profile, this audit's figures), **Indexability**, **AI Readiness**, **Crawl readiness**, **Top Priority Fixes**, a **Page Reports** preview and **Category Scores**. **Audit History** (your three latest runs) sits below every tab."
   - **Why:** The grade-distribution chart is commented out.
   - **Source:** report-tabs.tsx:296-381; site-detail-client.tsx:649-658
3. **Severity:** high · **Type:** accuracy
   - **Before:** "Each page gets a letter grade with sub-grades, and the distribution chart shows how your pages fall across the bands."
   - **Suggested after:** "Each page gets a letter grade, from A+ down to F, shown in **Page Reports**." Grade-to-score thresholds: needs product owner.
   - **Why:** The chart isn't shown. The grade thresholds come from the backend.
   - **Source:** report-tabs.tsx:368-379; page-reports-grid.tsx:130-182
4. **Severity:** high · **Type:** accuracy
   - **Before:** "The Site Audit list page holds the sites in this workspace. From it you can **add a site**, **edit** one, or **delete** one." (and the Warning)
   - **Suggested after:** Needs product owner.
   - **Why:**
     - /site-audit redirects straight to the first site.
     - The site list (Add Site / Delete Site) isn't used on any route.
     - The only "Edit site" control starts a new page selection.

     As written, readers will look for a page they can't reach.
   - **Source:** W/site-audit/_components/site-audit-redirect.tsx:17-21; site-list-client.tsx (no importers); site-detail-client.tsx:434-443, 569
5. **Severity:** high · **Type:** missing
   - **Before:** (none; onboarding.mdx promises "Re-run the audit or change which pages are crawled")
   - **Suggested after:** "## Choosing pages — Choose the pencil (**Edit site**) to start a **New SEO Audit**. Choose **Fetch Links**, then pick pages, up to your plan's limit. **Resync audit** re-runs the same pages."
   - **Why:** This is the task readers are sent here to do, and it isn't documented. Plan page caps (Free 10, Bit 50, Byte 100, Infinity 200) are in packages/types; confirm them before you publish.
   - **Source:** new-audit-flow.tsx:50, 117, 134; packages/types/src/entities.ts:4753-4766
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "The cost in credits is shown on the button before you commit." / "the top bar shows **Scanning…**"
   - **Suggested after:** "Hover over **Resync audit** to see the credit cost. While a run is in progress, a card reads **Auditing your site**, the button shows **Syncing…** and the sidebar shows a spinner. When it finishes, a comparison with your previous run pops up."
   - **Why:** The cost appears in a tooltip. "Scanning…" belongs to AI Visibility.
   - **Source:** report-tabs.tsx:258-288; audit-progress-banner.tsx:170; site-detail-client.tsx:222-265, 336-344
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "Alongside it: **Total URLs**, **Audited URLs**, **Total issues**, **Critical issues** and **Error pages**"
   - **Suggested after:** "Under **This audit**: **Total URLs**, **Selected URLs**, **Audited URLs**, **Error pages**, **Total issues** and **Critical issues**. Under **Domain profile**: **Domain Authority**, **Backlinks**, **Organic Traffic** and **Referring Domains**."
   - **Why:** Selected URLs is missing, and these are the real groupings.
   - **Source:** hero-score-card.tsx:268-320; domain-profile.tsx:25-48
8. **Severity:** low · **Type:** accuracy
   - **Before:** "**Potential gain** estimates how far your overall score would rise if you fixed every issue in a category."
   - **Suggested after:** "The **Category Scores** card shows how many points you could gain overall (*+N pts available to gain*), and how many each category could add (*+N potential*)."
   - **Why:** Uses the exact wording.
   - **Source:** category-score-bars.tsx:112-142, 216-221
9. **Severity:** medium · **Type:** accuracy
   - **Before:** "filterable by severity — **All**, **Critical**, **High**, **Medium**, **Low** — and groupable by category"
   - **Suggested after:** "filterable by severity (**All**, **Critical**, **High**, **Medium**, **Low**, **Advisory**) and by **Category**". Order the expanded details as **Why it matters**, **Impact**, **How to fix**.
   - **Why:** The Advisory filter and the Category filter label are missing, and the detail order differs.
   - **Source:** technical-audit-panel.tsx:64-72, 321, 637-647
10. **Severity:** medium · **Type:** accuracy
    - **Before:** "The same issues, ranked by expected score improvement rather than by severity. Work top-down."
    - **Suggested after:** "Fixes grouped by severity, including **Advisory (not scored)**. Each shows the effort and how many points it adds to your score."
    - **Why:** The tab groups fixes by severity; it doesn't rank them.
    - **Source:** priorities-panel.tsx:28-40, 99-100, 129-130
11. **Severity:** medium · **Type:** accuracy
    - **Before:** "**Download report** exports a completed audit. **Compare** puts two runs side by side so you can show exactly what a fix moved."
    - **Suggested after:** "**Download report** offers **Download JSON** (for AI coding agents) or **Download PDF**. There's no Compare button; a comparison pops up after each new run. To read an older run, choose **View** in **Audit History**."
    - **Why:** No Compare control exists.
    - **Source:** report-download-button.tsx:139-163; audit-history.tsx:150-166
12. **Severity:** low · **Type:** missing
    - **Before:** (none)
    - **Suggested after:** "If an audit fails, choose **Retry Audit**."
    - **Why:** The failure state isn't documented.
    - **Source:** site-detail-client.tsx:507-529

## search/geo-audit.mdx

1. **Severity:** high · **Type:** consistency
   - **Before:** (whole page)
   - **Suggested after:** Needs product owner. Confirm GEO Audit should stay documented.
   - **Why:** A Site Audit code comment calls GEO Audit "retired" and says its checks moved into Site Audit's AI Readiness. The sidebar still lists it.
   - **Source:** W/site-audit/_components/report-tabs.tsx:307-310; apps/web/lib/workspace-nav.ts:78
2. **Severity:** high · **Type:** accuracy
   - **Before:** "<Accordion title=\"AI platform readiness\">" and "<Accordion title=\"Knowledge-graph presence\">" … "**Claim listing** action"
   - **Suggested after:** Delete both accordions.
   - **Why:** Neither section renders, and "Claim listing" doesn't appear anywhere in GEO Audit.
   - **Source:** W/geo-audit/_components/geo-audit-report.tsx:196-198
3. **Severity:** high · **Type:** accuracy
   - **Before:** "The report opens with an overall citability score and a band — **Excellent**, **Strong**, **Fair** or **Needs work** — then breaks the score into sections."
   - **Suggested after:** "The report opens with your **AI Readiness Score** out of 100 and a band (**Excellent**, **Strong**, **Fair** or **Needs work**). Beside it, a separate **Citability** score shows how likely AI engines are to quote you. A **Score breakdown** follows."
   - **Why:** There are two scores, and the headline one is AI Readiness. The band names are confirmed.
   - **Source:** geo-audit-report.tsx:86-87, 147-192, 231-272; geo-audit-utils.ts:32-51
4. **Severity:** high · **Type:** accuracy
   - **Before:** "The corroborating pages that make a brand safe for a model to cite: an **About page**, **contact information**, a **LinkedIn** presence and similar signals."
   - **Suggested after:** "A grade plus a score for each pillar: technical, identity, social, academic and consistency."
   - **Why:** About, contact and LinkedIn were part of the removed knowledge-graph section. The glossary's "Trust stack" entry needs the same fix.
   - **Source:** geo-audit-sections.tsx:86-127, 354-361
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "<Accordion title=\"Freshness risks\">"
   - **Suggested after:** Merge it into Risk flags: "**Content decay**, with an evergreen score."
   - **Why:** The freshness section isn't rendered; content decay appears as a risk flag.
   - **Source:** geo-audit-report.tsx:20-25, 215-226; geo-audit-sections.tsx:286-292
6. **Severity:** medium · **Type:** missing
   - **Before:** "A running scan shows live progress; the finished report can be downloaded."
   - **Suggested after:** "While it runs you see **Scanning AI readiness signals**. Use the download icon to get **PDF** or **JSON**; downloads may be locked on some plans. GEO Audit checks the first site in your workspace."
   - **Why:** There's no step-by-step progress. The export formats and the first-site rule are undocumented.
   - **Source:** geo-audit-running.tsx:6-8, 30; geo-audit-report.tsx:96-127; geo-audit-client.tsx:23
7. **Severity:** medium · **Type:** structure
   - **Before:** "<Step title=\"Build the trust stack\">" "An About page, real contact details and a knowledge-graph entry are cheap wins with outsized effect."
   - **Suggested after:** "Raise your weakest trust-stack pillar first."
   - **Why:** The step points at report sections that no longer exist.
   - **Source:** geo-audit-sections.tsx:86-127
8. **Severity:** low · **Type:** accuracy
   - **Before:** "clean markup, structured data, and content it can parse without executing your application." (Technical readiness) / "whether anything in your configuration blocks them." (AI crawler access)
   - **Suggested after:**
     - Technical readiness: "Checks robots.txt, AI-bot blocking, title, meta description, canonical URL, structured data, llms.txt, content readable without JavaScript, language and AI discovery files."
     - AI crawler access: "Each AI crawler is listed as **Reachable** or **Blocked**."
   - **Why:** More precise, and uses the real labels.
   - **Source:** geo-audit-sections.tsx:218-234, 376-400
9. **Severity:** low · **Type:** missing
   - **Before:** (none)
   - **Suggested after:** Needs product owner: does GEO Audit cost credits?
   - **Why:** The frontend does no credit check for it, and the docs don't say either way.
   - **Source:** packages/types/src/entities.ts:5037-5045 (no GEO-audit key)
## discoverability/ai-visibility/overview.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "Depending on your plan, prompts are run across ChatGPT, Gemini, Claude, Perplexity, Copilot, Grok, DeepSeek, Meta AI, Mistral, Poe and Google's AI Overview."
   - **Suggested after:** "Depending on your plan, prompts run on up to five AI platforms: ChatGPT, Google AI Overview, Perplexity, Claude and Gemini." Needs product owner sign-off on the per-plan split. The code mirrors the backend: Free = ChatGPT; Bit adds AI Overview; Byte adds Perplexity; Infinity runs all five.
   - **Why:** The code lists Grok, DeepSeek, Meta AI, Mistral and Poe as assistants "the GEO engines don't run", and Copilot isn't an engine at all. The same 11-platform list is repeated in prompts.mdx and reference/glossary.mdx.
   - **Source:** W/geo-agent/_components/llm-config.ts:79-82, 178-199
2. **Severity:** high · **Type:** accuracy
   - **Before:** the Tabs table rows "| **Prompts** |" and "| **Content Gaps** |"
   - **Suggested after:** The tab bar is **Overview**, **Recommendations** and **Actions**. Add: "Prompts has its own sidebar item, **Visibility → Prompts**."
   - **Why:** Both tabs are commented out of the tab list.
   - **Source:** W/geo-agent/[siteId]/overview/page.tsx:176-183; apps/web/lib/workspace-nav.ts:97-101
3. **Severity:** high · **Type:** accuracy
   - **Before:** the accordions "Score history", "Prompt and mention summary", "Priority fixes and critical gaps", "Top cited sources and citation domains"
   - **Suggested after:** Describe the Overview tab as it actually renders, in this order:
     1. GEO score card (AI Mentions, Citations, AI Mention Rate, Content Coverage, Sentiment, and the change since the last scan)
     2. Brand Perception
     3. Top AI prompts
     4. **Fixes** (Brand accuracy / GEO visibility, with **View all fixes**)
     5. Top competitors
     6. Competitor heatmap
     7. Site Audit banner
     8. Report history

     Drop Score history and the citations accordion, and link to Citations instead.
   - **Why:** The history chart isn't used, the Critical Gaps card is commented out, there's no citations card, and the fixes card is titled "Fixes".
   - **Source:** overview/page.tsx:253-369 (300-304 commented); geo-hero-score-card.tsx:132-196; geo-agent-fixes-card.tsx:100-160
4. **Severity:** medium · **Type:** accuracy
   - **Before:** the stage table (e.g. "| Indexing pages and mapping your content | Content coverage |")
   - **Suggested after:** List the stages in run order using the banner's wording:
     1. Reading website ("Indexing pages and mapping your content")
     2. Finding rivals
     3. Topics
     4. Buyer questions
     5. LLM prompts
     6. Citations
     7. Competitors
     8. Sentiment
     9. Competitive analysis
     10. Report
   - **Why:** The order is wrong, and "Indexing pages…" is the first stage, not content coverage.
   - **Source:** W/geo-agent/_components/geo-agent-stages.ts:10-13, 23-84
5. **Severity:** medium · **Type:** missing
   - **Before:** "Your headline number, 0–100, on a gauge."
   - **Suggested after:** Add: "It combines Visibility (how often and how well AI recommends you) and Reach (how many engines and topics recommend you at least once). Select **How is this score calculated?** for the details."
   - **Why:** The score is never defined, although the app has an explainer for it.
   - **Source:** W/geo-agent/_components/geo-score-explainer.tsx:247-253, 420, 504
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Fast path** — a shortcut straight to your content gaps or priority fixes when the report finds something urgent."
   - **Suggested after:** "**Fastest path to a better score** — the estimated GEO points you could gain, with **See Recommendations** and **View Priority Fixes**."
   - **Why:** This uses the real title, and the buttons go to Recommendations and Actions, not content gaps.
   - **Source:** geo-agent-fast-path-banner.tsx:27, 102-106
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Actions** | The prioritised action plan |" (and "| **Recommendations** | Ranked fixes — see")
   - **Suggested after:** "| **Recommendations** | What to change, with impact and effort |" / "| **Actions** | Expected impact, top priorities and implementation phases |"
   - **Why:** As written, the two rows say the same thing. These are the real sections.
   - **Source:** geo-agent-action-plan-tab.tsx:606-618
8. **Severity:** low · **Type:** accuracy
   - **Before:** "**Run Analysis** starts a scan. The button shows the credit cost before you commit"
   - **Suggested after:** "**Run Analysis** starts a scan. Hover over it to see the credit cost."
   - **Why:** The cost appears in a tooltip.
   - **Source:** geo-agent-actions.tsx:72-101
9. **Severity:** low · **Type:** missing
   - **Before:** (none)
   - **Suggested after:** "Use the scan window in the top bar (**Latest scan**, **Last 4 scans**, **Last 8 scans**) to average the charts over several runs."
   - **Why:** The control is undocumented, and it appears on Overview, Competitors and Citations.
   - **Source:** W/geo-agent/_components/run-window.tsx:15-19
10. **Severity:** low · **Type:** consistency
    - **Before:** "**Prompt Explorer** opens the tracked prompt set for the site: which prompts are being run, which slots are add-ons, and which are managed by Botric."
    - **Suggested after:** "…which are your **Fixed prompts** and which are **Tracked prompts** managed by Botric."
    - **Why:** The UI says "Fixed prompts", not add-ons. See prompts #5 for the terminology decision.
    - **Source:** geo-agent-prompts-sheet.tsx:338-343

## discoverability/ai-visibility/prompts.mdx

1. **Severity:** medium · **Type:** accuracy
   - **Before:** "The **Prompts** tab is the raw evidence behind your GEO score."
   - **Suggested after:** "The **Prompts** page (**Visibility → Prompts** in the sidebar) is the raw evidence behind your GEO score."
   - **Why:** It has its own route; it isn't a tab.
   - **Source:** W/geo-agent/[siteId]/prompts/page.tsx:5-7; workspace-nav.ts:97-101
2. **Severity:** high · **Type:** accuracy
   - **Before:** the Filtering list ("**Platform** — …", "**Outcome** — mentioned, not mentioned, cites you, cites a competitor, cites both, neither.", "**Intent type** — …")
   - **Suggested after:** "Narrow the list with two filters:
     - **Category** — General, Comparison, Commercial or Branded (and Blog, for prompts built from your posts).
     - **Visibility** — All, Mentioned, Not mentioned, Named and cited, Named not cited, Cited not named, Neither.

     You can also search, or pick **Lost visibility**, **Gained visibility** or **New prompts** to see what changed since the last run."
   - **Why:** There's no Platform filter, and the labels and options differ.
   - **Source:** W/geo-agent/_components/geo-agent-intent-client.tsx:801-820, 984-1000, 1058; prompt-change-ui.tsx:382-402
3. **Severity:** high · **Type:** accuracy
   - **Before:** the "## Intent types" table (Informational … Direct) and the filter list's "Informational, Commercial, Comparison, Buyer intent, Branded, Locational, Adjacent, Direct, General"
   - **Suggested after:** Four categories: **General**, **Comparison**, **Commercial** and **Branded**. Add the note: "Older prompts may show Informational, Transactional or Locational; these now count as General." Rename the section "## Categories".
   - **Why:** Informational and Locational are retired, and "Buyer intent" isn't a type. "Adjacent" and "Direct" are competitor types. The table (8 rows) and the filter list (9 items) also disagree with each other. The glossary and prompt-research.mdx's Tip repeat the old list.
   - **Source:** W/geo-agent/_components/intent-config.ts:4-37; packages/types/src/entities.ts:2013
4. **Severity:** high · **Type:** accuracy
   - **Before:** "**Draft reply** turns a weak answer into a content brief."
   - **Suggested after:** "The **What to do** card shows which engines fell short. **Send to Content Agent** adds the prompt as a blog topic. You can also select several prompts and send them together."
   - **Why:** There's no Draft reply button on the prompt sheet.
   - **Source:** W/geo-agent/_components/prompt-next-step.tsx:139, 193; geo-agent-intent-client.tsx:844-899
5. **Severity:** high · **Type:** accuracy
   - **Before:** "**Add-on prompts** are yours — fixed slots per site, available on paid plans. Locked slots show as **Locked**."
   - **Suggested after:** "**Fixed prompts** are yours. They're pinned in their own slots, never rewritten, and run in every analysis (paid plans only). **Tracked prompts** are managed by Botric, which may replace unlocked ones with fresh suggestions on each run. **Lock** a tracked prompt to keep it."
   - **Why:** The UI calls them "Fixed prompts", and "Lock" is a user action on tracked prompts. **Docs-wide:** "add-on prompt" appears on about 8 pages (core-concepts, overview, prompt-research, account/plans, account/credits, reference/credits, glossary, troubleshooting). The product owner should decide whether the docs switch to "fixed prompt" or the UI changes. "Add-on credits" is a separate term and can stay.
   - **Source:** W/geo-agent/_components/geo-agent-prompts-sheet.tsx:338-356, 424-438, 492-512
6. **Severity:** low · **Type:** accuracy
   - **Before:** "| **Not mentioned** | Invisible for this prompt — no name in the answer, no brand URL in the sources. |"
   - **Suggested after:** "| **Neither** | Invisible for this prompt — no name in the answer, no brand URL in the sources. |"
   - **Why:** "Neither" is the UI label. The glossary's "Prompt outcomes" entry needs the same fix.
   - **Source:** W/geo-agent/_components/mention-state.ts:62-66
7. **Severity:** low · **Type:** accuracy
   - **Before:** "Prompt Explorer, reachable from the toolbar, holds the tracked prompt set:"
   - **Suggested after:** "Select **Prompt Explorer** (or **Add prompts**) above the results list."
   - **Why:** Says where the button actually is.
   - **Source:** geo-agent-intent-client.tsx:1012-1048
8. **Severity:** medium · **Type:** missing
   - **Before:** (none)
   - **Suggested after:** "The score on this page uses five levels: Unseen (0–9), Spotted (10–24), Recognized (25–49), Trusted (50–74) and Authority (75–100)."
   - **Why:** Readers will see these levels here and the Excellent/Good/Fair bands on the overview, with no explanation of either.
   - **Source:** W/geo-agent/_components/visibility-level.ts:14-20; geo-agent-intent-client.tsx:943

## discoverability/ai-visibility/content-gaps.mdx

1. **Severity:** high · **Type:** structure
   - **Before:** "This tab is the shortest route from \"our GEO score is low\" to \"here's what to write.\"" (the whole page assumes a Content Gaps tab)
   - **Suggested after:** Needs product owner. Either:
     - (a) hide the page until the tab returns, or
     - (b) rewrite it around where gaps appear today: the Prompts **Visibility** filter (Named not cited / Cited not named), **Questions you lose** on Competitors, and **Sites to win** on Citations.
   - **Why:** The tab is commented out of the overview and nothing links to it.
   - **Source:** W/geo-agent/[siteId]/overview/page.tsx:179, 300-304, 376-382
2. **Severity:** high · **Type:** consistency
   - **Before:** "A content gap is a prompt where the AI had an answer and it wasn't yours." and description "The prompts where an AI names or cites a competitor instead of you"
   - **Suggested after:** "A content gap is a prompt where an AI names your brand but cites someone else's page as the source." Use this one definition everywhere.
   - **Why:** The docs give three different definitions:
     - This page's opening line, its description and quickstart.mdx ("Prompts where an AI cites a competitor and not you") say it's any prompt you lose.
     - This page's own table and prompts.mdx say it's only *Named, not cited*.
     - The glossary says "answered without citing you — usually while citing a competitor".

     The app matches the table.
   - **Source:** W/geo-agent/_components/mention-state.ts:46-61
3. **Severity:** high · **Type:** accuracy
   - **Before:** "## Anatomy of a gap" (prompt, intent type, platforms, competitor, sources, What to publish)
   - **Suggested after:** Needs product owner. If the tab returns, list the real fields: gap, category, competitors compared, impact, priority, competitor example, why it matters.
   - **Why:** Gap entries have no prompt, intent, platform or source fields.
   - **Source:** W/geo-agent/_components/geo-agent-gap-tab.tsx:95-103
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "Critical-impact gaps sit at the top of the list and also surface on the overview as **Critical gaps**."
   - **Suggested after:** Delete "and also surface on the overview as **Critical gaps**".
   - **Why:** That card is commented out.
   - **Source:** overview/page.tsx:21, 300-304
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "Confirm in [Site Audit → AI Crawlability](/search/site-audit)."
   - **Suggested after:** "Confirm in [Site Audit](/search/site-audit) → Overview → **Crawl readiness**."
   - **Why:** There's no AI Crawlability tab.
   - **Source:** W/site-audit/_components/report-tabs.tsx:196-205; crawl-readiness.tsx
6. **Severity:** low · **Type:** clarity
   - **Before:** "Add the theme as a topic in [Blog Agent](/content/blog-agent) and generate a post built to be cited."
   - **Suggested after:** "In [Blog Agent](/content/blog-agent) → **Ideas**, choose **Add your own topic**. Or send the prompt from the Prompts page with **Send to Content Agent**."
   - **Why:** Uses the real labels.
   - **Source:** W/content-agent/studio/_components/ideas-tab.tsx:132; prompt-next-step.tsx:193

## discoverability/ai-visibility/recommendations.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** the "### Categories" table (Content Gaps / Entity / schema work / Publish the fact / Pitch story / Claim listing)
   - **Suggested after:** "Categories come from each report. Filter by **All**, **Quick Wins**, each category in your report, **Long-Term Strategy** or **Brand Accuracy** (fixes for what models get wrong about you)." Move "Publish the fact" and "Entity / schema work" to Brand Accuracy, and "Claim listing" and "Pitch story" to Citations.
   - **Why:** The table mixes labels from three different features. Without it, the Tip about *Publish the fact* also needs rewording.
   - **Source:** W/geo-agent/_components/geo-agent-recommendation-tab.tsx:81-83, 532-566; brand-perception/utils.ts:70-97; source-config.ts:50-90
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Every recommendation carries:" (Impact / Expected improvement / prompts and platforms / competitor / guidance)
   - **Suggested after:** "Each recommendation shows impact, effort, timeline, why it matters, details, and the competitors it's based on. The summary shows Total, Critical Impact, High Impact, Quick Wins and Expected Improvement for the whole report."
   - **Why:** Recommendations have no prompts or platforms field, and Expected Improvement is a report total, not per item.
   - **Source:** geo-agent-recommendation-tab.tsx:87-123, 186-199
3. **Severity:** high · **Type:** accuracy
   - **Before:** the Actions groupings table (High priority / Long-term strategy / No action) and "Actions are marked **Fixed** once addressed, so the plan reflects real progress rather than resetting each run."
   - **Suggested after:** "The Actions tab shows **Expected Impact** (counts by Critical, High, Medium and Low), **Top Priorities** (filter by category) and **Implementation Phases**." Delete the sentence about marking actions Fixed.
   - **Why:** These groupings don't exist, and actions can't be marked as fixed.
   - **Source:** geo-agent-action-plan-tab.tsx:217-234, 325-334, 481, 606-618
4. **Severity:** low · **Type:** accuracy
   - **Before:** "The highest-impact recommendations also appear on the overview as **Priority fixes**."
   - **Suggested after:** "…also appear in the overview's **Fixes** card, under **GEO visibility**."
   - **Why:** Uses the card's real title.
   - **Source:** geo-agent-fixes-card.tsx:100, 159
5. **Severity:** low · **Type:** consistency
   - **Before:** "<Step title=\"Re-run and compare\">" "Compare against the previous report"
   - **Suggested after:** "Re-run and check **Score history**." If no history view exists, needs product owner.
   - **Why:** There's no compare control for GEO runs.
   - **Source:** W/geo-agent/_components/geo-agent-report-history.tsx:275-297

## discoverability/prompt-research.mdx

1. **Severity:** medium · **Type:** accuracy
   - **Before:** "The left column shows **Your topics** (from your [brand profile](/workspace/brand-profile)) and **Suggested topics**. **Generate more** appends fresh suggestions, and you can add your own."
   - **Suggested after:** "The **Discover prompts** column shows **Your topics** and **Suggested topics**. Choose **Generate topics** to create them from your brand, or add your own. Pick a topic to see suggested prompts. **Regenerate** fetches new suggestions (shown as 20 credits)."
   - **Why:** There's no "Generate more" button, and the Regenerate cost isn't mentioned.
   - **Source:** W/playground/_components/playground-client.tsx:695, 721-750, 900-916
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Promote prompts worth monitoring into your tracked set. They're included from the next GEO run onward."
   - **Suggested after:** "Choose **Import** (or **Import all**), then either **Add to tracked prompts** (locked, uses a tracked slot) or **Add as fixed prompt** (its own slot, paid plans). Imported prompts join your next AI Visibility run."
   - **Why:** These are the real choices.
   - **Source:** W/playground/_components/playground-import-menu.tsx:26, 53-72
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "Add-on prompt slots are fixed per site and set by your plan. When you're at the cap, importing requires removing an existing add-on prompt or upgrading."
   - **Suggested after:** "Your plan sets how many fixed prompt slots each site has. When they're full, delete a fixed prompt in Prompt Explorer, or import into a tracked slot instead."
   - **Why:** Uses the UI term, and adds the tracked-slot alternative.
   - **Source:** packages/types/src/entities.ts:518-522; geo-agent-prompts-sheet.tsx:365-366
4. **Severity:** medium · **Type:** consistency
   - **Before:** "Results use the same vocabulary as [Prompts](/discoverability/ai-visibility/prompts) — mentioned, cited, competitor-only, neither"
   - **Suggested after:** "Results use the same outcomes as [Prompts](/discoverability/ai-visibility/prompts): named and cited, named not cited, cited not named, neither."
   - **Why:** "Same vocabulary" is followed by a different list.
   - **Source:** W/geo-agent/_components/mention-state.ts:37-66
5. **Severity:** low · **Type:** missing
   - **Before:** "Each prompt returns the platform answers, whether you were mentioned or cited, and which competitors appeared."
   - **Suggested after:** Add: "Prompts are tested on the AI engines your plan includes. **Send to Content Agent** turns a result into a blog topic. A failed run refunds your credits."
   - **Why:** All three facts are missing from the page.
   - **Source:** playground-result-card.tsx:61, 201; playground-results-panel.tsx:266
6. **Severity:** low · **Type:** accuracy
   - **Before:** "## Run history"
   - **Suggested after:** "## Past runs"
   - **Why:** Matches the UI heading.
   - **Source:** W/playground/_components/playground-run-history.tsx:48
7. **Severity:** low · **Type:** accuracy
   - **Before:** "Each prompt is tagged with a topic and an intent category."
   - **Suggested after:** "Each prompt is tagged with a topic and a category (General, Comparison, Commercial or Branded). Prompts can be up to 500 characters."
   - **Why:** Lists the real categories and the length limit.
   - **Source:** playground-client.tsx:85, 1190-1191, 1404-1407

## discoverability/citations.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** the type table (Owned / Competitor-owned / Editorial / Community / Docs / Publisher / Other)
   - **Suggested after:** "| **Your site** | Publish |", "| **Review site** | Claim listing |", "| **Forum & community** | Join thread |", "| **Blog & article** | Pitch story |", "| **Video** | Plan video |", "| **Competitor site** | Monitor |", "| **Other** | Reach out |". Rename the columns to "Type | Suggested action".
   - **Why:** These are the real types and actions. The Tip below the table and step 3 ("Editorial, community and publisher domains") need rewording to match.
   - **Source:** W/geo-agent/_components/source-config.ts:50-90, 99-107
2. **Severity:** high · **Type:** accuracy
   - **Before:** "## Content types" (whole section)
   - **Suggested after:** Delete it.
   - **Why:** The content-type config isn't used anywhere.
   - **Source:** W/geo-agent/_components/citation-type-config.ts (no importers)
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "## Top cited sources" "**YouTube** and **Reddit** citations are broken out separately"
   - **Suggested after:** Describe the real sections:
     - Summary tiles
     - **Who the citations mention**
     - **By AI model**
     - **Sites that mention you**
     - **Your pages AI quotes**
     - **All sources** (type filter and search)
     - Cited pages (filter: All pages, YouTube, Reddit, LinkedIn, Medium)
     - **Sites to win**
     - **By source type**

     Add: "Select a source to open its details."
   - **Why:** Matches the page as it renders.
   - **Source:** citations-dashboard/citations-dashboard.tsx:104-162, 194-281, 335, 401, 462; cited-pages.tsx:22-26
4. **Severity:** low · **Type:** accuracy
   - **Before:** "across your latest run"
   - **Suggested after:** "across your latest scan, or averaged over the last 4 or 8 scans"
   - **Why:** The scan window control applies here too.
   - **Source:** W/geo-agent/[siteId]/citations/page.tsx:10-15; run-window.tsx:15-19
5. **Severity:** low · **Type:** clarity
   - **Before:** "Open the top competitor-owned URLs."
   - **Suggested after:** "Open **Sites to win**: the sites AI keeps citing that don't mention you."
   - **Why:** Points to a real section.
   - **Source:** citations-dashboard/sites-to-win.tsx:39-41
6. **Severity:** low · **Type:** clarity
   - **Before:** "How often is one of your URLs among the sources? That's the practical version of your GEO score."
   - **Suggested after:** "How often is one of your URLs among the sources? Check the **Your pages AI quotes** section."
   - **Why:** Points the step to a real section and drops a loose claim about the score.
   - **Source:** citations-dashboard.tsx

## discoverability/competitors.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** the Tabs table (Benchmark / All competitors / Deep analysis) and "Each tab is deep-linkable via `?tab=`."
   - **Suggested after:** Delete both. Describe the page as one dashboard:
     - Stat tiles: **Your rank**, **Mention rate**, **Share of voice** and **Gap to [leader]**
     - **Mention rate** trend
     - **Share of voice**
     - **Head to head** (All / Tracked / AI-found)
     - **Model-by-model gap**
     - **Questions you lose**
   - **Why:** The page has no tabs and no `tab` parameter. navigation.mdx's deep-link example also depends on it.
   - **Source:** W/geo-agent/_components/competitors-dashboard/competitors-dashboard.tsx; overview-sections.tsx:55, 75, 103, 125, 174, 262-263, 298, 544; model-gap-grid.tsx:169; lost-questions.tsx:120
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "## Competitor heatmap" "You and every competitor scored on every AI platform in one grid."
   - **Suggested after:** Delete it here; the heatmap is on the AI Visibility Overview. Replace it with **Model-by-model gap**: "Per AI model, your mention rate against each competitor. Select a cell to see the prompts you lose there."
   - **Why:** This section isn't on the Competitors page. It also duplicates overview.mdx.
   - **Source:** W/geo-agent/[siteId]/overview/page.tsx:334-354; model-gap-grid.tsx:169-171, 350, 401
3. **Severity:** medium · **Type:** accuracy
   - **Before:** the "## Deep analysis" accordions (Gap matrix / Missing prompts / Sources gap)
   - **Suggested after:**
     - "**Questions you lose**: prompts where a competitor was named and you weren't. Select prompts and choose **Write answers** to send them to the Content Agent."
     - "Select a competitor to open **You vs [name]**, including **Sites listing them, not you**."
   - **Why:** These sections are named differently and live elsewhere on the page.
   - **Source:** lost-questions.tsx:120-141, 178; side-sections.tsx:40-145
4. **Severity:** low · **Type:** clarity
   - **Before:** "| **All competitors** | Everyone named in the answers, including brands you never listed |"
   - **Suggested after:** "Brands the scan found on its own are labelled **AI-found**; brands from your Brand Profile are **Tracked**."
   - **Why:** Uses the real labels.
   - **Source:** overview-sections.tsx:262-263, 300-310, 418
5. **Severity:** low · **Type:** consistency
   - **Before:** "<Step title=\"Pull their missing prompts\">"
   - **Suggested after:** "<Step title=\"Open Questions you lose\">"
   - **Why:** This matches the renamed section.
   - **Source:** lost-questions.tsx:120

## content/content-brain.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "A completed **Site Audit** is required. GEO and SERP make the output substantially better; Search Console is optional but is the only signal that reflects real Google demand rather than modelled demand."
   - **Suggested after:** "You need a completed **Site Audit** and **AI Visibility (GEO)** run. On some plans **SERP Intelligence** is also required (needs product owner). **Search Console** is optional, but it's the only signal that reflects real Google demand."
   - **Why:** Both Site Audit and GEO are marked required in the code. SERP is required at a tracked cap of 45 or below, a threshold the code labels "TEMPORARY".
   - **Source:** W/content-agent/_components/content-agent-client.tsx:41-44, 104, 158-161, 389-472
2. **Severity:** medium · **Type:** accuracy
   - **Before:** the "Contributes" column, e.g. "| **SERP Intelligence** | Run on demand | Keyword worthiness and platform gaps that sharpen your content |"
   - **Suggested after:** Use the build screen's wording:
     - Site Audit: "Your pages and their health"
     - AI Visibility: "Prompts you want AI to cite you for"
     - SERP Intelligence: "Search demand for each topic idea" — choose **Run**; available after AI Visibility finishes
     - Search Console: "Real Google clicks and impressions" — choose **Connect**
   - **Why:** "Run on demand" never says how to run it, so a step is missing.
   - **Source:** content-agent-client.tsx:389-487
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "Author name and content preferences shape tone and attribution. The author is pre-filled from your profile."
   - **Suggested after:** "In **Build your Content Brain**, add one or more authors (at least one is required), plus any **Avoid terms** and **Avoid topics**. Choose **Build Brain**, or **Save preferences** to save without building."
   - **Why:** Uses the real labels. "Pre-filled from your profile" isn't confirmed.
   - **Source:** W/content-agent/_components/brain-build-dialog.tsx:70-82, 135-179
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "On a first build, topic discovery is chained automatically so you land on a set of ideas rather than an empty page."
   - **Suggested after:** "After every build, including rebuilds, Botric finds blog topics automatically (20 credits). If you don't have enough credits, the Brain still builds and discovery is skipped."
   - **Why:** Discovery runs on every build, not just the first, and the 20-credit cost isn't mentioned. "Chained" is jargon.
   - **Source:** content-agent-client.tsx:170-206, 345-349; studio-utils.tsx:46
5. **Severity:** low · **Type:** missing
   - **Before:** "The build runs through several stages with live progress."
   - **Suggested after:** "The build runs through four stages: Reading your site, Connecting AI visibility and search data, Writing your brand narrative, and Finding your first blog topics."
   - **Why:** Names the real stages.
   - **Source:** W/content-agent/_components/brain-hub.tsx:35-50
6. **Severity:** low · **Type:** missing
   - **Before:** "It's organised into three views:"
   - **Suggested after:** Add: "…plus **Search performance** when Search Console is connected and **Version history** after a rebuild. **Rebuild new version** is at the bottom."
   - **Why:** Without it, the Rebuilding section never names the button to press.
   - **Source:** content-brain-modal.tsx:100-106, 223-225

## content/blog-agent.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** the Tabs table (Overview / Discover / My Topics / Blogs / History)
   - **Suggested after:** "| **Overview** | Your next step, recent blogs and stats |", "| **Ideas** | Find ideas, add your own and save them; filter **All ideas** / **Saved** |", "| **Blogs** | Ready to publish, Couldn't finish and Published |"
   - **Why:** Discover, My Topics and History now redirect to Ideas.
   - **Source:** W/content-agent/studio/_components/content-studio-client.tsx:24-30, 151-154; ideas-tab.tsx:90-91, 236
2. **Severity:** high · **Type:** accuracy
   - **Before:** "**Discover blog topics** runs a discovery pass against your Brain and returns ranked ideas. Each idea is scored for how likely it is to earn AI citations"
   - **Suggested after:** "Choose **Find new ideas · 20 credits** (or **Find blog ideas** the first time). Each idea shows an **Opportunity Score** (90–100: write these first), **Search Volume**, and signals such as near page one, rising demand or AI referrals."
   - **Why:** Uses the real labels, and the score is an opportunity score, not citation likelihood.
   - **Source:** ideas-tab.tsx:140, 260; idea-row.tsx:47-48; ideas-legend.tsx:10-26
3. **Severity:** high · **Type:** accuracy
   - **Before:** "<Step title=\"Pick a saved topic\">" "From **My Topics**, choose a topic and start generation." and "Status moves through **Generating** to **Ready**."
   - **Suggested after:**
     1. "On **Ideas**, choose **Write blog** on any idea; saving first is optional."
     2. "Check the brief: **Brief** (audience, tone, length), **Angle**, **Keywords**, **Summary**. You can also set country and language."
     3. "Generation costs 200 credits and moves through Researching → Outlining → Writing → Optimizing → Fact-checking → Final review. The idea then shows **Blog ready**."
     4. "One blog is written at a time."
   - **Why:** The tab names are wrong, and the brief step is missing.
   - **Source:** idea-row.tsx:103-107, 159; write-brief-dialog.tsx:90-117; brief-preferences.tsx:27-33; blog-build-loader.tsx:25-30; studio-utils.tsx:47, 59-70, 131-135
4. **Severity:** high · **Type:** accuracy
   - **Before:** the Statuses table (Saved / Generating / Ready / Blog ready / Completed / Failed · refunded / Skipped / Out of scope)
   - **Suggested after:**
     - Idea badges: **Saved**, **Generating**, **Blog ready**, **Failed**.
     - Blogs tab sections: **Ready to publish**, **Couldn't finish** ("Your credits were refunded") and **Published**.
   - **Why:** "Completed", "Failed · refunded", "Skipped" and "Out of scope" are Page Agent labels. account/credits.mdx and reference/credits.mdx repeat the wrong "Failed · refunded" label for blogs.
   - **Source:** studio-utils.tsx:131-135; blogs-tab.tsx:85, 91, 127; website-history-panel.tsx:13-15; page-fix-report.tsx:50-53
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "Each draft is scored on four dimensions:"
   - **Suggested after:** "Each draft is scored on Humanization, Citability, Readability and Originality, plus **Google (SEO)** and **LLM (GEO)** where available."
   - **Why:** Two scores are missing from the list.
   - **Source:** W/content-agent/studio/_components/blog-audit-panel.tsx:59-66, 140-142
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "Check the page is reachable in [Site Audit → AI Crawlability](/search/site-audit)."
   - **Suggested after:** "Check the page is reachable in [Site Audit](/search/site-audit) → Overview → **Crawl readiness**."
   - **Why:** There's no AI Crawlability tab.
   - **Source:** W/site-audit/_components/report-tabs.tsx:196-205
7. **Severity:** low · **Type:** missing
   - **Before:** "Publish to your site, then paste the live URL back into Botric so the post can be tracked."
   - **Suggested after:** "In **Publish your blog**, get the post, put it on your site, then paste the live link."
   - **Why:** Says where to paste the URL.
   - **Source:** publish-blog-dialog.tsx:92-130
8. **Severity:** low · **Type:** missing
   - **Before:** (none)
   - **Suggested after:** "You can also send prompts here from Prompts (**Send to Content Agent**), Prompt Research, and Competitors (**Write answers**)."
   - **Why:** Connects the reader flow between pages.
   - **Source:** prompt-next-step.tsx:193; playground-result-card.tsx:201; lost-questions.tsx:141
9. **Severity:** low · **Type:** clarity
   - **Before:** "Allow a couple of weeks between publishing and expecting a citation."
   - **Suggested after:** Needs product owner.
   - **Why:** This is a timing claim with no source.
   - **Source:** UNVERIFIED

## content/page-agent.mdx

1. **Severity:** medium · **Type:** missing
   - **Before:** "<Step title=\"Generate fixes\">" "Botric reads the page's audit findings and its content, then produces specific rewrites and additions."
   - **Suggested after:** "Choose **Generate fixes · 200 credits**. If it fails, your credits are refunded automatically and you can choose **Retry**. **Regenerate** runs it again."
   - **Why:** The cost is undocumented, and Page Agent is missing from both credits cost tables (account/credits, reference/credits).
   - **Source:** packages/types/src/entities.ts:959; W/content-agent/studio/_components/website-content-panel.tsx:268; page-fixes-view.tsx:265-278
2. **Severity:** medium · **Type:** accuracy
   - **Before:** the "What fixes look like" list ("Missing content sections the page should carry", "Claims to state explicitly rather than imply")
   - **Suggested after:** "Fixes are paste-ready code snippets for markup issues (titles, meta tags, headings and structured data), with a before-and-after preview. Content, image and readability issues are listed as **Out of scope**."
   - **Why:** Content issues are explicitly out of scope.
   - **Source:** packages/types/src/entities.ts:952-957; page-fix-report.tsx:50-53, 140-150
3. **Severity:** low · **Type:** accuracy
   - **Before:** "Generation runs for a minute or two."
   - **Suggested after:** "Generation usually takes a few minutes. The page updates on its own, so you can leave and come back."
   - **Why:** This is the UI's own wording.
   - **Source:** page-fixes-view.tsx:264-265
4. **Severity:** low · **Type:** missing
   - **Before:** "Every audited page, with its audit score and issue count."
   - **Suggested after:** Add: "Search pages, or switch between **Flat list** and **Group by section**."
   - **Why:** The controls are undocumented.
   - **Source:** website-content-panel.tsx:78, 139, 209-210
5. **Severity:** low · **Type:** consistency
   - **Before:** "Page Agent is the other half of the Content Agent."
   - **Suggested after:** Keep it, and define "Content Agent" once in core-concepts as the umbrella name for Blog Agent and Page Agent.
   - **Why:** The sidebar never shows "Content Agent", yet plans, credits and these pages use the name.
   - **Source:** apps/web/lib/workspace-nav.ts:120-126
## support/chat-agent/overview.mdx

1. **Severity:** medium · **Type:** missing
   - **Before:** "<Step title=\"Create the agent\">" "Name it and open its detail page."
   - **Suggested after:** "Choose **Add Chat Agent**, give it a name and pick a purpose (Customer Support, FAQ & Help, Lead Generation, Sales Assistant, Onboarding, Internal Help Desk or Custom), then choose **Create & Configure**. Botric connects all of your workspace's knowledge sources to it."
   - **Why:** The page leaves out the Purpose field, the real button labels and the automatic attach.
   - **Source:** CA/_components/chat-agent-client.tsx:52-58, 198-226, 261, 306, 643
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "with **Total agents**, **Total messages** and each agent's status"
   - **Suggested after:** "with **Total Agents**, **Linked Agents** and **Total Messages**. Each agent shows **Active** or **Disabled**, plus **View Details** and **View Analytics**."
   - **Why:** A third stat is missing, and the labels are wrong.
   - **Source:** chat-agent-client.tsx:461, 521, 547, 582-585, 656-668
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Channels** | Tools the agent can offer — tickets, leads, bookings, web search |"
   - **Suggested after:** "| **Channels** | Tools the agent can offer — tickets, leads, support forms, web search, bookings, welcome popup and exit intent |"
   - **Why:** There are seven channels, not four.
   - **Source:** CAD/channels-tab.tsx:45-90
4. **Severity:** low · **Type:** accuracy
   - **Before:** "| **Settings** | Behaviour, enable/disable and deletion |"
   - **Suggested after:** "| **Settings** | Turn the agent off or on, and delete it |"
   - **Why:** The Settings tab has no behaviour settings.
   - **Source:** CAD/settings-tab.tsx:60-104
5. **Severity:** low · **Type:** consistency
   - **Before:** "[Build & customize](/support/chat-agent/build) covers the first two and the last;"
   - **Suggested after:** "[Build & customise](/support/chat-agent/build) covers Info & Appearance, Knowledge, FAQs and Settings;"
   - **Why:** The build page also covers FAQs, so "first two and the last" is wrong. Use British "customise" (see build #1).
   - **Source:** n/a
6. **Severity:** low · **Type:** accuracy
   - **Before:** "<Step title=\"Test it\">" "Use the preview to ask real questions before anyone else does."
   - **Suggested after:** "On **Info & Appearance → Testing**, open the preview link and ask real questions."
   - **Why:** The side preview is a static mock-up; only the Testing link gives a real conversation.
   - **Source:** CAD/info-appearance-tab.tsx:404-470, 725-790
7. **Severity:** low · **Type:** accuracy
   - **Before:** "On the Free plan the sidebar item shows an **Upgrade** badge."
   - **Suggested after:** "If your plan doesn't include chat agents (Free, for example), the sidebar item shows an **Upgrade** badge."
   - **Why:** The gate depends on how many chatbots the plan grants, not on Free itself.
   - **Source:** apps/web/app/(dashboard)/layout.tsx:398-400

## support/chat-agent/build.mdx

1. **Severity:** low · **Type:** consistency
   - **Before:** "title: Build & customize"
   - **Suggested after:** "title: Build & customise". Also change the matching card titles in overview.mdx.
   - **Why:** The docs otherwise use British spelling ("customizable" in channels.mdx has the same problem).
   - **Source:** n/a (style)
2. **Severity:** high · **Type:** accuracy
   - **Before:** "| **Agent name** | Internal name in your agent list |" / "| **Display name** | What visitors see in the chat header |"
   - **Suggested after:** "| **Agent Name** | The name in the chat header and your agent list |" / "| **Display Name** | The sender name shown on the agent's replies |"
   - **Why:** The two descriptions are the wrong way round.
   - **Source:** CAD/info-appearance-tab.tsx:427-428, 1084-1107, 1744-1745
3. **Severity:** high · **Type:** accuracy
   - **Before:** "### Widget mode" "Three ways to present the agent:" (table with Widget / iframe / Modal)
   - **Suggested after:** "Two options: **Floating Widget**, a chat button that opens on click, or **Modal Button**, where your own button opens the chat in a larger window. The always-open iframe is a deploy option on the Connect tab."
   - **Why:** This setting has no iframe mode.
   - **Source:** info-appearance-tab.tsx:78, 1312-1412
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "- **Brand colour** — the primary accent, pre-filled from your [brand profile](/workspace/brand-profile)."
   - **Suggested after:** "- **Brand Color** — the primary accent across the widget." Whether it's pre-filled from the brand profile needs the product owner.
   - **Why:** The frontend defaults to #2662D9 and never reads the brand profile.
   - **Source:** info-appearance-tab.tsx:107, 200, 1556-1566
5. **Severity:** medium · **Type:** structure
   - **Before:** "Everything on an agent's **Info & Appearance**, **Knowledge**, **FAQs** and **Settings** tabs. A live preview sits beside the form so you can see changes before saving."
   - **Suggested after:** Add: "Info & Appearance has four sub-tabs: **Basic Info** (names and messages), **Appearance** (icon and widget mode), **Advanced Settings** (theme, colours, allowed domains and branding) and **Testing** (preview link). Choose **Save Changes** when you're done."
   - **Why:** Readers can't find fields without the sub-tab names, and the Save step is missing.
   - **Source:** info-appearance-tab.tsx:798-802, 1075, 1267, 1479, 1725-1734
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "- **Widget colours** — header, body, footer, background, user bubble, bot bubble, input box, send button and widget icon, each individually adjustable."
   - **Suggested after:** "- **Widget Colors** — background and text colour for the header, body, bot bubble, user bubble, input box, footer and send button."
   - **Why:** There's no separate "background" row, and the widget icon is an image upload.
   - **Source:** info-appearance-tab.tsx:312-322, 1574-1633
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "- **Show branding** — hide the Botric badge on plans that allow custom branding."
   - **Suggested after:** "- **Show Branding** — show or hide the *Powered by Botric* badge in the widget footer." Whether plans restrict this needs the product owner.
   - **Why:** The toggle has no plan gate in the frontend. deploy.mdx and troubleshooting.mdx make the same claim.
   - **Source:** info-appearance-tab.tsx:1705-1720; packages/types/src/entities.ts:4680
8. **Severity:** medium · **Type:** missing
   - **Before:** "Restrict where the widget will run. Only the domains you list can embed this agent"
   - **Suggested after:** Add: "Your workspace's website is always allowed. Use **Add Domain** for others."
   - **Why:** The UI marks the project URL as "Allowed by default".
   - **Source:** info-appearance-tab.tsx:1647-1660, 1699
9. **Severity:** medium · **Type:** accuracy
   - **Before:** "Source types are grouped as **Websites**, **Files**, **FAQ**, **Text** and **Audio/Video**."
   - **Suggested after:** "Each source shows badges for what it contains (**Websites**, **File**, **Audio/Video**, **FAQ**, **Document**). Use **Connect** / **Connected** to attach or detach it. All sources are connected when the agent is created."
   - **Why:** The labels are wrong, and the page never says how to connect a source.
   - **Source:** CAD/knowledge-tab.tsx:29-33, 189; chat-agent-client.tsx:198-216
10. **Severity:** medium · **Type:** accuracy
    - **Before:** "Banners tell you when something is wrong:" (three items) and "**Some items failed to train** — retry those items."
    - **Suggested after:** "Banners above every tab flag problems: **No knowledge sources connected**, **Knowledge sources are empty**, **Training underway**, **Knowledge source training failed**, **Some knowledge source items failed to train** (failed items are skipped; use **Manage Sources**), **Generating FAQs** and **FAQ generation failed** (**Retry**)." Keep this as the single list and link to it from knowledge-source.mdx.
    - **Why:** There are seven banners, not three, and they use these exact titles.
    - **Source:** CAD/knowledge-status-banner.tsx:88-170; chat-agent-detail-client.tsx:187-191
11. **Severity:** medium · **Type:** accuracy
    - **Before:** "The tab shows **Total FAQs** and marks each as **AI generated**." / "You can edit, delete or **regenerate** the set."
    - **Suggested after:** "The tab shows **Total FAQs**, **Active** and **AI Generated**. Each FAQ is tagged **AI Generated** or **Manual**, has an on/off switch, and can be edited or deleted. **Add New FAQ** writes your own. **Regenerate FAQs** replaces only AI-generated FAQs. If generation fails, choose **Retry Generation**."
    - **Why:** Manual FAQs, the toggle and how regenerate behaves aren't documented.
    - **Source:** CAD/faqs-tab.tsx:34-36, 81-96, 355, 377, 388, 495-497
12. **Severity:** medium · **Type:** accuracy
    - **Before:** "- **Disable chatbot** — take the agent offline without deleting it. The embed stays in place and stops responding."
    - **Suggested after:** "- **Disable Chatbot** — switch the agent off without deleting it. While it's off, it isn't visible on any of your websites."
    - **Why:** This is what the UI says happens.
    - **Source:** CAD/settings-tab.tsx:63-79
13. **Severity:** low · **Type:** accuracy
    - **Before:** "- **Danger zone** — **Delete this chat agent**. Permanent, and it takes the agent's data with it."
    - **Suggested after:** "- **Danger Zone** — **Delete Agent**. This removes the agent and all its conversation history, and can't be undone."
    - **Why:** Uses the exact labels.
    - **Source:** settings-tab.tsx:86, 101, 110
14. **Severity:** low · **Type:** accuracy
    - **Before:** "**Open preview** launches a full-page version, and **Copy preview URL** gives you a link"
    - **Suggested after:** "On the **Testing** sub-tab, **Open preview** opens a full-page version and **Copy preview URL** copies the link."
    - **Why:** Both buttons are icon-only and sit on the Testing sub-tab.
    - **Source:** info-appearance-tab.tsx:659-690, 758-790
15. **Severity:** low · **Type:** missing
    - **Before:** "| **Welcome message** | The greeting that opens every conversation |" / "| **Suggested questions** |"
    - **Suggested after:** Add the limits: up to 500 characters for the welcome message, and up to 4 suggested questions. Also fix the Tip: "Three good ones raise engagement…" should read "Up to four…".
    - **Why:** These limits are enforced in the UI.
    - **Source:** info-appearance-tab.tsx:66, 1136, 1219

## support/chat-agent/channels.mdx

1. **Severity:** high · **Type:** missing
   - **Before:** (no Welcome Popup section; description lists "tickets, leads, support forms, web search, bookings and exit intent")
   - **Suggested after:** Add "## Welcome Popup": "Greets visitors beside the chat launcher. Set a **Title** (up to 80 characters) and a message (up to 140). Choose **Message only** or **Buttons**; each button can open the chat, open a link or send a message. Set **Show after** (0–60 s), **Frequency** (every page load, once per session or once per visitor) and **Show on mobile**." Add "welcome popup" to the description.
   - **Why:** This channel is live and isn't documented.
   - **Source:** CAD/channels-tab.tsx:78-82; welcome-popup-dialog.tsx:163-170, 241-276, 412-466; welcome-popup-config.ts:14-31
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "Set the label the agent uses when offering it."
   - **Suggested after:** "Set a **Trigger Phrase** — the phrase that starts the ticket flow (for example, \"I want to create a support ticket\")."
   - **Why:** The field is a trigger phrase, not an offer label.
   - **Source:** CAD/ticket-dialog.tsx:45-58
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "Configure your Cal.com username, meeting type and event URL."
   - **Suggested after:** "Paste your Cal.com **Event URL** (for example https://cal.com/yourname/30min). Botric reads the username and event type from it."
   - **Why:** There's one input, not three.
   - **Source:** CAD/calcom-dialog.tsx:25-31, 55-97
4. **Severity:** medium · **Type:** missing
   - **Before:** "Receives support form submissions from your own website as leads. Same field types as Lead Generation."
   - **Suggested after:** Add: "The dialog gives you the endpoint URL, the request format and an example to hand to whoever maintains your site's form. Submissions arrive in **Leads** with the source **Website**."
   - **Why:** Without this, readers can't connect their form.
   - **Source:** CAD/support-form-dialog.tsx:167-180, 340-416; ENG/leads/_components/lead-constants.ts:19-20
5. **Severity:** low · **Type:** accuracy
   - **Before:** "Configure the URLs it's allowed to consult."
   - **Suggested after:** "List the **Allowed Websites** it can search, or leave the list empty to let it search the whole internet."
   - **Why:** Uses the exact label and documents the empty-list behaviour.
   - **Source:** CAD/web-agent-dialog.tsx:81-90
6. **Severity:** low · **Type:** missing
   - **Before:** "| **Max triggers** | How many times one visitor can see it |" (and the other threshold rows)
   - **Suggested after:** Add the ranges:
     - Max Triggers: 1–10
     - Trigger Delay: 1–60 s
     - Time Threshold: 5–300 s
     - Edge Threshold: 10–200 px

     Exit-intent forms support text, email, phone and number fields.
   - **Why:** The UI enforces these limits, and the field types differ from Lead Generation.
   - **Source:** CAD/exit-intent-dialog.tsx:130-134, 432-489
7. **Severity:** low · **Type:** accuracy
   - **Before:** "Each is toggled on independently and configured in place; the tab header shows how many are active."
   - **Suggested after:** "Each channel card has an on/off switch and a **Configure** button, and shows **Configured** or **Active**. The header shows how many are active."
   - **Why:** Uses the exact labels.
   - **Source:** CAD/channel-card.tsx:53-84; channels-tab.tsx:189, 242-272
8. **Severity:** low · **Type:** consistency
   - **Before:** "WhatsApp, Slack and Telegram channels are planned and not yet available."
   - **Suggested after:** Needs product owner.
   - **Why:** These channels are commented out in code and don't appear in the app, so the docs announce a roadmap.
   - **Source:** channels-tab.tsx:93-115

## support/chat-agent/deploy.mdx

1. **Severity:** medium · **Type:** accuracy
   - **Before:** "Paste this once, anywhere in your HTML — before `</body>` is conventional."
   - **Suggested after:** "Paste this once into the `<head>` of your site."
   - **Why:** The in-app Connect tab says `<head>`, so the docs contradict the app. The platform table below ("theme footer", "before `</body>`", "Footer code") has the same conflict. Confirm with the product owner which placement is right, then align both.
   - **Source:** CAD/connect-tab.tsx:233-236
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "<Step title=\"Set allowed domains\">" "Restrict the widget to your own domains on the Info & Appearance tab."
   - **Suggested after:** "Add any extra domains under **Info & Appearance → Advanced Settings → Allowed Domains**. Your workspace's website is allowed by default."
   - **Why:** The setting is two levels deep, and the project URL is always allowed.
   - **Source:** info-appearance-tab.tsx:1479, 1644-1660
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Show branding** is a per-agent toggle on Info & Appearance. Turn it off and save."
   - **Suggested after:** "**Show Branding** is a per-agent toggle under **Info & Appearance → Advanced Settings**. Turn it off and choose **Save Changes**."
   - **Why:** Gives the exact location and button label.
   - **Source:** info-appearance-tab.tsx:1705-1733
4. **Severity:** low · **Type:** accuracy
   - **Before:** "Use **Open preview** and ask the questions your visitors actually ask."
   - **Suggested after:** "On **Info & Appearance → Testing**, use **Open preview** and ask the questions your visitors actually ask."
   - **Why:** Says where the button is.
   - **Source:** info-appearance-tab.tsx:758-790
5. **Severity:** low · **Type:** missing
   - **Before:** "Then load the script with the container id:"
   - **Suggested after:** "Then load the script — in `<head>` for site-wide use, or in `<body>` on one page. `data-container-id` must match the container's `id`."
   - **Why:** This matches the in-app steps.
   - **Source:** connect-tab.tsx:308-330
6. **Severity:** low · **Type:** structure
   - **Before:** "## Troubleshooting" (three accordions)
   - **Suggested after:** Keep this section and link to it from reference/troubleshooting.mdx, or the other way round.
   - **Why:** The same three problems and fixes appear on both pages.
   - **Source:** n/a
7. **Severity:** low · **Type:** clarity
   - **Before:** "| **Squarespace / Wix** | Settings → Custom code injection |"
   - **Suggested after:** Needs product owner, or split into two rows.
   - **Why:** The two platforms use different menus. Third-party paths can't be checked against this codebase.
   - **Source:** UNVERIFIED

## support/chat-agent/analytics.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "## Headline metrics" (table: Total conversations, Resolution rate, Avg response time, Customer satisfaction)
   - **Suggested after:** Replace with the real panels:
     - **Chat Sessions Trends**
     - **Conversation Trends** (total queries, resolved, resolution rate)
     - **Visitor Distribution by Country**
     - **Conversation Categories**
     - **Leads Trend**
     - **Tickets & Bookings**
     - **Most Asked Questions**
     - **Recent Conversations**

     Add: "Choose the period: Last 7 days, Last 30 days (default), Last 90 days or All time."
   - **Why:** Avg response time and Customer satisfaction don't exist.
   - **Source:** CA/[chatbotId]/analytics/_components/agent-analytics-content.tsx:38, 88-133; DASH/date-range-selector.tsx:13-17
2. **Severity:** medium · **Type:** accuracy
   - **Before:** the "## Answer quality" table (Confident / Tentative / Unanswered)
   - **Suggested after:** "**Conversation Categories** splits queries into **Confident Answers**, **Tentative Answers**, **Support Requests** and **Unanswered**."
   - **Why:** There are four buckets, not three.
   - **Source:** DASH/conversation-categories.tsx:26-30, 45-66
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "It covers that agent only; the workspace [dashboard](/workspace/dashboard) aggregates across all of them."
   - **Suggested after:** "Most panels cover this agent only. **Leads Trend** and **Tickets & Bookings** currently show workspace-wide totals." The product owner should confirm this is intended.
   - **Why:** Those two charts use workspace stats.
   - **Source:** agent-analytics-content.tsx:42, 117-126
4. **Severity:** low · **Type:** accuracy
   - **Before:** "reachable from the agent's detail view"
   - **Suggested after:** "Open it with **View Analytics** on the agent's card or detail page."
   - **Why:** Uses the exact label.
   - **Source:** chat-agent-client.tsx:547, 700-705; CAD/chat-agent-detail-client.tsx:181-184
5. **Severity:** low · **Type:** consistency
   - **Before:** "<Step title=\"Watch resolution rate after each change\">"
   - **Suggested after:** "Watch the resolution rate in **Conversation Trends**"
   - **Why:** Points to where the metric actually appears.
   - **Source:** DASH/conversation-trends.tsx:72-84

## support/conversations.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** the ticket status table (Open / In Progress / Resolved / Closed / Addressed)
   - **Suggested after:** Three rows only: **Open**, **In Progress**, **Closed**.
   - **Why:** "Resolved" and "Addressed" aren't ticket statuses.
   - **Source:** packages/types/src/entities.ts:3153; ENG/tickets/_components/ticket-constants.ts:4-11
2. **Severity:** high · **Type:** accuracy
   - **Before:** the call status table (Pending / Tentative / Cancelled / Did Not Happen)
   - **Suggested after:** **Pending**, **Addressed**, **Cancelled**, **Did Not Happen**.
   - **Why:** "Tentative" doesn't exist for calls, and "Addressed" is missing.
   - **Source:** ENG/calls/_components/call-constants.ts:4-19
3. **Severity:** medium · **Type:** accuracy
   - **Before:** the Logs category table (Support / Knowledge Gap / Unclear)
   - **Suggested after:** Add "| **Tentative** | The agent answered with low confidence |" and "| **Resolved** | Fully answered |". Add: "Filter by agent and by tag."
   - **Why:** There are five tags, not three.
   - **Source:** ENG/logs/_components/log-constants.ts:1-7; logs-list-client.tsx:104-130
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "Open one to see the full conversation that produced it, the customer's details, and to add an internal comment."
   - **Suggested after:** "Open one to see its **Messages**, the customer's details, its status and priority, and to add **Admin Notes**."
   - **Why:** Uses the exact labels.
   - **Source:** ENG/tickets/[ticketId]/_components/message-content-card.tsx:17-20; ENG/_components/admin-comment-card.tsx:31-49
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "Open a lead for the full detail view and the session transcript that produced it."
   - **Suggested after:** "Open a lead to see **Lead Information**, set its **Status** (Open, In Progress or Closed) and add **Admin Notes**."
   - **Why:** There's no transcript on the lead detail page, and lead statuses aren't documented.
   - **Source:** ENG/leads/[leadId]/_components/lead-detail-client.tsx:76-85; lead-constants.ts:4-12
6. **Severity:** low · **Type:** accuracy
   - **Before:** "Entries are tagged with where they came from — **Chatbot** or **Website**"
   - **Suggested after:** "Leads are tagged with their source — **Chatbot** or **Website** — and you can filter by it."
   - **Why:** Only leads have a source.
   - **Source:** lead-constants.ts:14-21; leads-list-client.tsx:97-100, 153
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "Conversations is available on the Byte and Infinity plans."
   - **Suggested after:** Needs product owner.
   - **Why:** The in-app copy says Byte/Infinity, but the gate is a feature flag that a code comment says is on for all paid plans.
   - **Source:** ENG/conversations/_components/conversations-tabs-client.tsx:69; useSubscriptionGate.ts:102-109, 142
8. **Severity:** low · **Type:** clarity
   - **Before:** "Rows created inside the recent activity window are marked as new. The window is set server-side, so the row pills and the sidebar badge always agree."
   - **Suggested after:** "Recent items are marked **New**. The tab counters and the sidebar badge count the same items."
   - **Why:** "Set server-side" is developer jargon.
   - **Source:** conversations-tabs-client.tsx:35-36, 96-119
9. **Severity:** low · **Type:** consistency
   - **Before:** "| **Knowledge Gap** | The agent had no good answer |"
   - **Suggested after:** Keep it, but add a glossary note. "Knowledge Gap" here (a chat question your knowledge base can't answer) is a different idea from "content gap" (a GEO prompt).
   - **Why:** Similar names for different concepts confuse readers.
   - **Source:** n/a

## account/profile.mdx

1. **Severity:** high · **Type:** missing
   - **Before:** (no section; page ends with "## Signing out" and "## Next steps")
   - **Suggested after:** Add "## Deleting your account":
     - "**Delete account** is at the bottom of the page."
     - "If you created the organisation, this deletes it, every workspace and its data, and cancels your subscription immediately. Unused credits are lost. You must remove every other member first."
     - "If you're a member, you're removed from the organisation and your sign-in is deleted."
     - "To confirm, slide to continue, then type DELETE."
   - **Why:** This page has a destructive action, and the docs don't mention it.
   - **Source:** apps/web/app/(dashboard)/settings/_components/settings-content.tsx:298-318; delete-account-dialog.tsx:20, 84-93, 182, 198, 220
2. **Severity:** high · **Type:** accuracy
   - **Before:** "**Log out** sits in the sidebar user menu."
   - **Suggested after:** "**Sign out** sits in the user menu at the bottom of the sidebar. See [Account setup](/getting-started/account-setup)."
   - **Why:** The label is "Sign out". The section also repeats account-setup.
   - **Source:** packages/ui/src/components/app-sidebar.tsx:491, 510-516
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Email address** | Your sign-in identifier — managed through your authentication method |"
   - **Suggested after:** "| **Email** | Used to sign in. It's locked here — contact support to change it. |"
   - **Why:** The field is labelled "Email" and is read-only.
   - **Source:** settings-content.tsx:271-279
4. **Severity:** medium · **Type:** missing
   - **Before:** "## Your details"
   - **Suggested after:** Add: "When you edit a field, a bar appears with **Discard** and **Save changes**. The card at the top shows your **Role**, **Organization** and **Member since** date."
   - **Why:** The page never says how to save.
   - **Source:** settings-content.tsx:227-231, 320-344
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **First name** | Shown in the sidebar and used as the default blog author |"
   - **Suggested after:** "| **First name** | Shown in the sidebar user menu |". Confirm the blog-author claim with the product owner.
   - **Why:** The blog byline reads the sign-in (Clerk) user's full name, not this field.
   - **Source:** apps/web/app/(dashboard)/layout.tsx:555-558; content-agent/studio/_components/blog-view.tsx:217, 244
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Owner** | Everything, including billing and deleting workspaces |" / "| **Admin** | Manage workspaces and team; rename and delete workspaces |"
   - **Suggested after:** Needs product owner.
   - **Why:**
     - The frontend only gates workspace rename and delete (Owner and Admin). It doesn't gate the billing pages.
     - The code disagrees on whether an Admin role exists: layout.tsx maps 0/1/2 to Owner/Admin/Member, but the API settings page says "Orgs only use owner and member today".
   - **Source:** layout.tsx:581-583; settings-content.tsx:37; settings/api/_components/api-settings-content.tsx:40-42
7. **Severity:** low · **Type:** consistency
   - **Before:** "| **Member** | Use the product; no workspace rename or delete |"
   - **Suggested after:** Keep one Roles table, on manage-admins.mdx, and link to it from here.
   - **Why:** The table appears on two pages with different wording ("Use the product" vs "Full product access").
   - **Source:** n/a

## account/workspaces.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "**Add workspace** starts [onboarding](/getting-started/onboarding) again."
   - **Suggested after:** "Choose **Add Workspace** in the workspace switcher at the top of the sidebar. This starts [onboarding](/getting-started/onboarding) again."
   - **Why:** Settings → Workspaces has no Add button. **Create workspace** appears only when the list is empty.
   - **Source:** settings/workspaces/_components/workspaces-content.tsx:156-173; packages/ui/src/components/workspace-switcher.tsx:195
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Deleting a workspace is permanent. It removes the site, every audit and GEO report, all knowledge sources, chat agents, conversations and generated content. There is no undo."
   - **Suggested after:** "Deleting a workspace can't be undone. The chat widget on your site stops working straight away. SEO and AI Visibility reports, knowledge sources, leads, tickets and analytics are no longer available. Used credits aren't refunded. To confirm, slide to continue, then type the workspace name."
   - **Why:** This matches the dialog's own list and its confirm steps. Whether data is purged or only made inaccessible is for the product owner.
   - **Source:** apps/web/app/(dashboard)/_components/delete-workspace-dialog.tsx:20-25, 101-104, 128, 149, 171
3. **Severity:** high · **Type:** missing
   - **Before:** (no section)
   - **Suggested after:** Add "## Prompt balance" for plans where prompts are shared:
     - "Your plan's prompts are shared across workspaces. The card shows how many are in use and how many are free."
     - "Use **Adjust prompts** on a workspace to move prompts between workspaces."
     - "If a new workspace needs more free prompts than you have, **Add Workspace** shows *Needs N free* and brings you here."
     - Which plans this applies to: needs product owner.
   - **Why:** A whole feature on this page is undocumented.
   - **Source:** workspaces-content.tsx:64-70, 112-146, 242-259; prompt-balance-card.tsx:44-70; layout.tsx:622-633
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "After a delete, Botric moves you to your next most recent workspace."
   - **Suggested after:** "After a delete, Botric moves you to the workspace you last used, or your newest one."
   - **Why:** The code prefers the last-used workspace.
   - **Source:** layout.tsx:589-616
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "the control routes you to [Plans](/account/plans) instead — unless you're on the top plan, where there's nothing to upgrade to."
   - **Suggested after:** "the control shows **Upgrade** and takes you to [Plans](/account/plans). On the top plan it shows **Limit reached** and is disabled."
   - **Why:** The current text doesn't say what happens on the top plan.
   - **Source:** layout.tsx:636-644, 720-721; workspace-switcher.tsx:186-201
6. **Severity:** low · **Type:** missing
   - **Before:** "lists every workspace your organization owns."
   - **Suggested after:** Add: "Each row shows its status (Active, Paused or Archived), URL, created date, and how many sites and agents it has."
   - **Why:** Describes what's on the page.
   - **Source:** workspaces-content.tsx:26-30, 184-219

## account/manage-admins.mdx

1. **Severity:** low · **Type:** accuracy
   - **Before:** "<Step title=\"Choose Add new admin\">" / "Or **Invite member** if your team is empty."
   - **Suggested after:** "Choose **Add New Admin**" / "Or **Invite Member** if your team is empty."
   - **Why:** Matches the exact casing.
   - **Source:** settings/admins/_components/admins-content.tsx:112, 122, 138
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Name, email address and role."
   - **Suggested after:** "**Email address** (required), **First name** and **Last name** (optional), and **Role**. Then choose **Invite**."
   - **Why:** These are the real fields and the submit label.
   - **Source:** admins/add/_components/invite-admin-content.tsx:29-34, 93, 108, 122, 136-150, 175
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "Invitations can be resent from the member list."
   - **Suggested after:** "To resend a pending invitation, use the resend icon (↻) in its **Actions** column."
   - **Why:** The control is an unlabelled icon, and it only shows on Pending rows.
   - **Source:** admins-content.tsx:192-200
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Remove member** revokes access immediately and frees the seat. Work they created — content, agents, reports — stays in the organization."
   - **Suggested after:** "To remove someone, use the bin icon on their row and confirm **Remove**. You can't remove yourself." Whether their work stays: needs product owner.
   - **Why:** There's no "Remove member" label. Whether their work is kept is decided by the backend.
   - **Source:** admins-content.tsx:202-209, 220-226
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "## Roles" (table Owner / Admin / Member)
   - **Suggested after:** Needs product owner. Add: "You choose a role when you invite someone. It can't be changed later from this page."
   - **Why:** The member list has no Role column and no way to change a role. The code also disagrees on whether Admin exists (see profile #6).
   - **Source:** admins-content.tsx:148-151; api-settings-content.tsx:40-42
6. **Severity:** low · **Type:** clarity
   - **Before:** "Everyone you invite gets access to every workspace in the organization."
   - **Suggested after:** Needs product owner.
   - **Why:** Workspace-level access isn't visible in the frontend.
   - **Source:** UNVERIFIED
7. **Severity:** low · **Type:** accuracy
   - **Before:** "Seat usage counts pending invitations as well as active members."
   - **Suggested after:** Needs product owner.
   - **Why:** The backend decides this (usage.admin_seats). The frontend fallback counts every listed member.
   - **Source:** admins-content.tsx:38-41

## account/plans.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "description: Compare tiers, start a trial, and upgrade or downgrade."
   - **Suggested after:** "description: Compare tiers, start a trial and upgrade."
   - **Why:** There's no downgrade control. The code comment reads "No downgrades".
   - **Source:** settings/plans/_components/plans-content.tsx:780-797
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Paid plans are billed **monthly** or **yearly**. Yearly is the cheaper effective rate; switch at any time and the change is prorated."
   - **Suggested after:** "Paid plans are billed monthly or yearly. Turn on the **Yearly** switch on a plan to see the saving. To move an active monthly plan to yearly, use **Switch to yearly** on [Subscription](/account/subscription). You see a preview first, and your remaining monthly balance is credited. You can't switch from yearly back to monthly."
   - **Why:** Only monthly → yearly exists, and it's on the Subscription page.
   - **Source:** plans-content.tsx:750-766; settings/subscription/_components/subscription-content.tsx:786-787, 1021-1049, 1297-1371
3. **Severity:** high · **Type:** accuracy
   - **Before:** "- **Plan credits per cycle** — granted at the start of each billing period"
   - **Suggested after:** Add: "On Free, plan credits are a one-time grant of 800 credits."
   - **Why:** The UI shows "800 credits (one-time)" for Free.
   - **Source:** plans-content.tsx:127-131, 227-233, 309
4. **Severity:** high · **Type:** missing
   - **Before:** "The comparison table groups features into four sections."
   - **Suggested after:** "The comparison table groups features into five sections." Also:
     - Add **Addon Prompts** to AI Agents.
     - Add **MCP & API access** and **Ask AI** to Features.
     - Add the **AI engines** section ("Engines queried").
   - **Why:** The real table has five sections and more rows than the docs list.
   - **Source:** plans-content.tsx:63-102, 875-899
5. **Severity:** medium · **Type:** clarity
   - **Before:** "| Plan | Tracked prompts per site |" (Free 5 / Bit 10 / Byte 20 / Infinity 25)
   - **Suggested after:** Keep the numbers, but needs product owner: they are frontend fallbacks, and the server sends the real cap. Add: "The comparison table shows plan totals (per site × workspaces), with add-on prompts in a separate row." Keep this table here only and link to it from reference/credits.mdx.
   - **Why:** Users will see different, multiplied figures in the table. The same table is also duplicated in reference/credits.mdx.
   - **Source:** apps/web/lib/hooks/use-workspace-create-cost.ts:7-13; packages/api-client/src/hooks/useSubscriptionGate.ts:15-25; plans-content.tsx:86-87, 212-216
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "Additional entitlements gate individual pages: knowledge base, conversations, integrations, prompt research and omni-channel."
   - **Suggested after:** "Some sidebar items show an **Upgrade** lock when your plan doesn't include them: Knowledge Source, Chat Agent, Conversations, Integrations, Blog Agent, Page Agent, Prompt Research and Ask."
   - **Why:** Omni-channel isn't a sidebar gate, and Chat Agent, Content Agent and Ask were missing.
   - **Source:** apps/web/app/(dashboard)/layout.tsx:96-106, 394-415
7. **Severity:** medium · **Type:** missing
   - **Before:** "## Trials" (no steps)
   - **Suggested after:** "Choose **Start free trial**, then **Continue**. Add your card and choose **Start trial**. You pick monthly or yearly in the dialog. To end the trial early, choose **Convert to paid**."
   - **Why:** The section is a how-to with no steps.
   - **Source:** plans-content.tsx:343-356, 785, 795; start-trial-dialog.tsx:90-152
8. **Severity:** medium · **Type:** missing
   - **Before:** "| **Paid → Higher paid** | A proration preview shows exactly what you'll be charged now before you confirm |"
   - **Suggested after:** "| **Paid → Higher paid** | A **Confirm Upgrade** dialog shows your current and new plan, the credit from your current plan, and **Amount due today** |"
   - **Why:** Uses the exact dialog labels.
   - **Source:** plans-content.tsx:905-951
9. **Severity:** medium · **Type:** structure
   - **Before:** "## Downgrading and cancelling"
   - **Suggested after:** "## Cancelling and resubscribing". Add:
     - "There's no self-serve downgrade." (Needs product owner: how to downgrade?)
     - "If your subscription has expired, choose **Resubscribe** on your previous plan or a higher one, then **Continue to Checkout**."
   - **Why:** The heading promises downgrade steps that don't exist, and the resubscribe path is missing.
   - **Source:** plans-content.tsx:787-790; resubscribe-dialog.tsx:50-53, 90
10. **Severity:** low · **Type:** accuracy
    - **Before:** "If you're on one, the page says so and upgrade controls are hidden"
    - **Suggested after:** "If you're on one, the page shows *You're on a Custom Plan* with **Contact Support** and **Schedule a Call**."
    - **Why:** Matches the real content.
    - **Source:** plans-content.tsx:393-421
11. **Severity:** low · **Type:** clarity
    - **Before:** "| **Free → Paid** | Stripe Checkout; access changes as soon as payment succeeds |"
    - **Suggested after:** "| **Free → Paid** | You pay on a secure checkout page; access changes as soon as payment succeeds |"
    - **Why:** "Stripe Checkout" is vendor jargon for this audience. Which flow is used is decided by the backend.
    - **Source:** plans-content.tsx:550-572

## account/subscription.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "The status chip appears in the top bar throughout the app, so you always know where you stand."
   - **Suggested after:** "When something needs your attention, a chip appears in the top bar: days left in a trial, **Payment failed** / **Approve payment**, or **Subscription expired**. It's hidden on the Plans, Subscription and Credits pages."
   - **Why:** The chip only shows for trial, payment due and expired.
   - **Source:** apps/web/app/(dashboard)/_components/subscription-status-chip.tsx:11, 29-82
2. **Severity:** high · **Type:** accuracy
   - **Before:** "then the subscription expires and access drops to free-tier limits."
   - **Suggested after:** "then the subscription expires and paid access ends."
   - **Why:** The dialog says "your subscription expires and access ends". A fallback to Free limits is unverified.
   - **Source:** cancel-subscription-dialog.tsx:55-56; useSubscriptionGate.ts:39
3. **Severity:** high · **Type:** missing
   - **Before:** "**Cancel subscription** stops future renewals."
   - **Suggested after:** Add:
     - "To confirm, slide to continue, then type CANCEL."
     - "If you cancel during a trial, you aren't charged and access continues until the trial ends."
   - **Why:** The confirm steps and the trial behaviour are undocumented.
   - **Source:** cancel-subscription-dialog.tsx:20, 54-56, 99, 137; subscription-content.tsx:775-777
4. **Severity:** high · **Type:** accuracy
   - **Before:** "Removing your only card while on a paid plan means the next renewal will fail. Add the replacement before removing the old one."
   - **Suggested after:** "You can't remove your default card while a subscription or trial is active. Add the new card, choose **Set default**, then remove the old one."
   - **Why:** The Remove button is hidden for the default card in that state.
   - **Source:** subscription-content.tsx:531, 589-614, 676-678
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "If a renewal fails, Stripe retries. Once retries are exhausted the subscription moves to **Payment due** and a recovery banner appears across the app."
   - **Suggested after:** "If a renewal fails, the subscription moves to **Payment Due**. A payment dialog opens, and the top-bar chip reads **Payment failed** (or **Approve payment** if your bank needs to confirm). Use **Update payment**, **Retry with saved card** or **Pay now**. Access returns once payment goes through."
   - **Why:**
     - When retries are exhausted the subscription becomes Expired ("Subscription expired after payment failures"), not Payment Due.
     - Outside the Subscription page there's no banner, only a dialog and the chip.
   - **Source:** subscription-content.tsx:873, 882-885; payment-due-banner.tsx:74-86; dunning-recovery-dialog.tsx:39-57; payment-due-dialog.tsx:84-91, 348
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "| **Payment due** | Renewal payment failed after all retries | Restricted — fix payment |"
   - **Suggested after:** "| **Payment Due** | A renewal payment failed or needs your bank's approval | Paid features paused; your data is safe |"
   - **Why:** Uses the real label and meaning.
   - **Source:** subscription-content.tsx:76; payment-due-dialog.tsx:348
7. **Severity:** medium · **Type:** missing
   - **Before:** (no sections)
   - **Suggested after:** Add short sections:
     - **Switch to yearly**: preview, then confirm.
     - **Billing details**: billing email and address for invoices, on every plan.
     - **Credits summary**: Available, Plan and Addon credits, with **Manage**.
   - **Why:** These are visible features of the page.
   - **Source:** subscription-content.tsx:1021-1049, 1216-1291, 1297-1371; billing-details-section.tsx:89-187
8. **Severity:** low · **Type:** accuracy
   - **Before:** "A cancelled subscription can be reactivated before it expires — access simply continues and billing resumes."
   - **Suggested after:** "Before it expires, choose **Reactivate plan** to undo the cancellation. Nothing is charged now; your card is billed at the next renewal."
   - **Why:** Adds the button label and the no-charge detail.
   - **Source:** subscription-content.tsx:1056-1076, 1390-1392
9. **Severity:** low · **Type:** consistency
   - **Before:** "| **Canceled** |" (table) vs "A cancelled subscription" (body)
   - **Suggested after:** Keep **Canceled** only where it quotes the UI label, and use "cancelled" in prose.
   - **Why:** Otherwise the mixed spelling looks like a typo.
   - **Source:** subscription-content.tsx:73-77

## account/credits.mdx

1. **Severity:** medium · **Type:** accuracy
   - **Before:** "amber when it's running low, red when it's nearly out."
   - **Suggested after:** "amber below 50 credits and red at zero."
   - **Why:** These are the exact thresholds.
   - **Source:** apps/web/app/(dashboard)/_components/credit-pill.tsx:68-89
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Each entry shows the feature, the amount, and the balance before and after."
   - **Suggested after:** "Each entry shows the activity, amount, source, status, balance after and date."
   - **Why:** There's no balance-before column.
   - **Source:** settings/credits/_components/credits-content.tsx:446, 525-530
3. **Severity:** high · **Type:** accuracy
   - **Before:** "A failed blog generation, for example, appears as **Failed · refunded**."
   - **Suggested after:** "The refund appears as its own line (for example *Site Audit refund*), and the original charge is marked **refunded**. A failed blog appears under **Couldn't finish** in Blog Agent."
   - **Why:** "Failed · refunded" is a Page Agent label. Blogs show "Couldn't finish".
   - **Source:** credits-content.tsx:387-388, 429-440; content-agent/studio/_components/blogs-tab.tsx:91; website-history-panel.tsx:15
4. **Severity:** high · **Type:** missing
   - **Before:** "Choose a pack from the credit catalogue and confirm the purchase."
   - **Suggested after:** "Under **Buy credits**, choose **Buy** on a pack and confirm. If your bank needs extra approval, payment opens in a new tab. Add-on packs need an active paid plan. They aren't available on Free, during a trial, or when your subscription is cancelled, expired or payment due."
   - **Why:** The purchase restrictions and the new-tab step are undocumented.
   - **Source:** credits-content.tsx:241-246, 272, 295-309, 588-593
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "opens a dialog showing what's required, what's available and the shortfall — broken down by the parts of the run. From there you can buy a pack or upgrade your plan."
   - **Suggested after:** "opens **Not enough credits**, showing what's required and how many you're short. When you're creating a workspace, it also breaks down the first audit and GEO report. Choose **Buy add-on credits** (active paid plans only) or **Upgrade plan**."
   - **Why:**
     - The dialog doesn't show the available balance.
     - The breakdown only appears when creating a workspace.
     - The same claim recurs in reference/credits.mdx and reference/troubleshooting.mdx.
   - **Source:** apps/web/app/(dashboard)/_components/insufficient-credits-dialog.tsx:57-65, 131-175
6. **Severity:** medium · **Type:** missing
   - **Before:** (Feature costs table)
   - **Suggested after:** Add rows **Domain Overview search** (per search) and **Ask** (per question, varies). Exact Ask pricing (a code comment says "5 + 2 per tool call, max 30"): needs product owner.
   - **Why:** Both features are charged but missing from the table.
   - **Source:** credits-content.tsx:63-68; packages/types/src/entities.ts:5038-5046
7. **Severity:** medium · **Type:** clarity
   - **Before:** "Current per-unit prices are shown on the Credits page under **Feature costs**"
   - **Suggested after:** "The **Feature costs** card shows the current price of a Site Audit, GEO Agent prompt and Chat Agent message batch. Other costs appear on the action before you commit."
   - **Why:** The card lists only those three.
   - **Source:** credits-content.tsx:178-211
8. **Severity:** medium · **Type:** structure
   - **Before:** "## Feature costs" … "## Running out"
   - **Suggested after:** Keep balance, history and buying here. Move the costs and the GEO billing rule to reference/credits.mdx and link to it.
   - **Why:** The cost table, the GEO warning and "Running out" are near-duplicates of reference/credits.mdx and will drift apart.
   - **Source:** n/a
9. **Severity:** low · **Type:** accuracy
   - **Before:** "Granted at the start of each billing cycle and reset when the cycle rolls over. Unused plan credits don't carry forward."
   - **Suggested after:** Add: "On Free, plan credits are a one-time grant." Also add: "Add-on packs are used oldest first."
   - **Why:** Matches the plans page and the credits page text.
   - **Source:** plans-content.tsx:127-131, 309; credits-content.tsx:129

## account/invoices.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "| **Payment due** | Awaiting payment |"
   - **Suggested after:** "| **Pending** | Awaiting payment |"
   - **Why:** The invoice statuses are Paid, Pending and Failed.
   - **Source:** settings/invoices/_components/invoices-content.tsx:24-26
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Each invoice shows its date, type, amount and status." (and "### Invoice types")
   - **Suggested after:** "Each invoice shows its **Date**, **Plan**, **Interval**, **Amount**, **Status** and a download link." Remove "Invoice types", or check it with the product owner.
   - **Why:** The table has no type column and doesn't show credits granted.
   - **Source:** invoices-content.tsx:145-161, 172-218
3. **Severity:** medium · **Type:** missing
   - **Before:** "## What's listed"
   - **Suggested after:** Add: "Cards at the top show **Total spent**, **Invoices** and **Last payment**."
   - **Why:** These are visible on the page but undocumented.
   - **Source:** invoices-content.tsx:58-74, 116-127
4. **Severity:** low · **Type:** clarity
   - **Before:** "Each invoice links to a downloadable PDF hosted by our payment provider"
   - **Suggested after:** "Use the download icon (**Download PDF**) on any invoice."
   - **Why:** Names the real control.
   - **Source:** invoices-content.tsx:193-205
5. **Severity:** low · **Type:** accuracy
   - **Before:** "Invoices are issued in USD."
   - **Suggested after:** Needs product owner.
   - **Why:** The UI shows amounts with "$", but the currency is set by the backend and Stripe.
   - **Source:** invoices-content.tsx:38-40

## account/contact-support.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "Slide to confirm and the ticket is created."
   - **Suggested after:** "Choose **Submit Ticket**."
   - **Why:** This form has no slide control.
   - **Source:** settings/contact-support/_components/contact-support-content.tsx:293-296
2. **Severity:** high · **Type:** accuracy
   - **Before:** "Which workspace the issue relates to, if any."
   - **Suggested after:** "Choose the workspace the issue relates to. This field is required."
   - **Why:** Validation shows "Please select a workspace".
   - **Source:** contact-support-content.tsx:58, 190-195
3. **Severity:** high · **Type:** accuracy
   - **Before:** "**Previous tickets** lists everything you've raised with its current status — **Open**, **In Progress**, **Resolved** or **Closed** — and any replies from our team."
   - **Suggested after:** "**Previous Tickets** lists your tickets with their ID, subject, type, severity, status (**Open**, **In Progress**, **Resolved** or **Closed**), date and any attachment."
   - **Why:** Replies aren't shown.
   - **Source:** contact-support-content.tsx:306; tickets/_components/previous-tickets-content.tsx:21-26, 163-181
4. **Severity:** medium · **Type:** missing
   - **Before:** "Add a **phone number** if you'd like a call back."
   - **Suggested after:** Add: "You can attach one file with **Attach File**. The subject can be up to 200 characters, and the description must be 10–5,000 characters."
   - **Why:** The attachment option and the limits are undocumented.
   - **Source:** contact-support-content.tsx:50-57, 247-283
5. **Severity:** medium · **Type:** consistency
   - **Before:** "| **Walkthrough call** | [Book 30 minutes](https://calendly.com/botric-ai/30min) |"
   - **Suggested after:** Needs product owner. The app uses "Request Demo" → https://calendly.com/botric-ai.
   - **Why:** This conflicts with introduction.mdx ("15-minute"), and the app links somewhere else.
   - **Source:** contact-support-content.tsx:347-356; apps/web/app/(dashboard)/layout.tsx:752
6. **Severity:** low · **Type:** accuracy
   - **Before:** "It's also reachable from the **Support** link in the top bar."
   - **Suggested after:** "It's also reachable from the **Support** icon in the top bar and from **Contact Support** in the user menu."
   - **Why:** It's an icon, and there's a second way in.
   - **Source:** packages/ui/src/components/top-nav.tsx:183-197; app-sidebar.tsx:479-482
7. **Severity:** low · **Type:** clarity
   - **Before:** "The page's own quick tips, and they're the right ones:"
   - **Suggested after:** "Quick tips:"
   - **Why:** The original sentence is self-referential filler.
   - **Source:** contact-support-content.tsx:365-383
8. **Severity:** low · **Type:** accuracy
   - **Before:** "| **Business hours** | Mon–Fri, 9:00 AM – 6:00 PM EST |"
   - **Suggested after:** No change. Optionally confirm with the product owner that EST (and not IST, given the +91 number) is intended.
   - **Why:** It matches the app, but a US time zone next to an Indian phone number may confuse readers.
   - **Source:** contact-support-content.tsx:330, 338

## (missing page) Settings → API & MCP

1. **Severity:** high · **Type:** missing
   - **Before:** (no page; no .mdx mentions it)
   - **Suggested after:** A new page, account/api.mdx, under Account & Billing. It should cover:
     - Availability: Byte and up, with **Upgrade to Byte** shown otherwise.
     - Creating and revoking read-only API keys, scoped to all workspaces or one.
     - Connection guides for Claude Code, Cursor, Claude Desktop and the REST API.
     - The limit of 120 requests per minute per key.
   - **Why:** This user-facing settings page (Beta) is undocumented, and the Plans table lists "MCP & API access".
   - **Source:** apps/web/lib/workspace-nav.ts:178; settings/api/_components/api-settings-content.tsx:100-120, 197-221, 294-296; create-api-key-dialog.tsx:137-165; connect-panel.tsx:52-116; usage-card.tsx:13, 36; plans-content.tsx:97-99
## reference/credits.mdx

1. **Severity:** medium · **Type:** missing
   - **Before:** the "## What costs what" table
   - **Suggested after:** Add these rows:
     - "| Page Agent fixes | 200 credits per page | Refunded if generation fails |"
     - "| Prompt suggestions (Regenerate) | 20 credits | Prompt Research |" (needs product owner)
     - "| Domain Overview search | Per search | |"
     - "| Ask | Per question, varies | |" (exact pricing needs product owner)
   - **Why:** All four features are charged but missing from the table.
   - **Source:** packages/types/src/entities.ts:959, 5038-5046; settings/credits/_components/credits-content.tsx:63-68; W/playground/_components/playground-client.tsx:900-916
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "a failed blog shows **Failed · refunded**."
   - **Suggested after:** "a failed blog appears under **Couldn't finish** with *Your credits were refunded*."
   - **Why:** "Failed · refunded" is the Page Agent label, not the blog one.
   - **Source:** W/content-agent/studio/_components/blogs-tab.tsx:91; website-history-panel.tsx:15
3. **Severity:** medium · **Type:** accuracy
   - **Before:** "Botric blocks the run before it starts and shows a dialog with:" (requires / available / shortfall, broken down by component)
   - **Suggested after:** "Botric blocks the run and shows **Not enough credits**: what the action requires and how many credits you're short. When you're creating a workspace, it also lists the first audit and GEO costs. Choose **Buy add-on credits** (active paid plans only) or **Upgrade plan**."
   - **Why:** The dialog doesn't show your available balance, and the breakdown only appears when creating a workspace.
   - **Source:** apps/web/app/(dashboard)/_components/insufficient-credits-dialog.tsx:57-65, 79-175
4. **Severity:** low · **Type:** accuracy
   - **Before:** "The **Run Analysis** button shows the exact figure before you commit."
   - **Suggested after:** "Hover over **Run Analysis** to see the exact figure before you run it."
   - **Why:** The figure appears in a tooltip, not on the button.
   - **Source:** W/geo-agent/_components/geo-agent-actions.tsx:72-101
5. **Severity:** low · **Type:** missing
   - **Before:** "| **Add-on credits** | When you buy a pack | No — they survive cycle resets |"
   - **Suggested after:** Add: "Packs can only be bought on an active paid plan, and are used oldest first." Whether add-on credits ever expire needs the product owner.
   - **Why:** These rules are in the UI but missing here.
   - **Source:** credits-content.tsx:129, 296-300
6. **Severity:** low · **Type:** accuracy
   - **Before:** "| **Plan credits** | At the start of each billing cycle |"
   - **Suggested after:** "| **Plan credits** | At the start of each billing cycle (one-time on Free) |"
   - **Why:** Free credits are a one-time grant.
   - **Source:** settings/plans/_components/plans-content.tsx:127-131, 309
7. **Severity:** low · **Type:** structure
   - **Before:** "### Tracked prompt caps by plan" (table)
   - **Suggested after:** Replace with a link to the same table on account/plans.mdx.
   - **Why:** The table is duplicated. The values are also only frontend fallbacks; the server sends the real cap.
   - **Source:** packages/api-client/src/hooks/useSubscriptionGate.ts:15-24, 93-100
8. **Severity:** low · **Type:** clarity
   - **Before:** "Onboarding shows the required amount and warns existing subscribers when their balance is short; the server enforces the limit regardless."
   - **Suggested after:** "Onboarding warns you if your balance is too low to create the workspace."
   - **Why:** "Server enforces" is developer jargon.
   - **Source:** step-website-url.tsx:203-235
9. **Severity:** low · **Type:** clarity
   - **Before:** "Run GEO weekly rather than daily — AI answers don't move fast enough to justify more."
   - **Suggested after:** Check with the product owner whether plans include a scheduled weekly run, and mention it if they do.
   - **Why:** The plans include a "Weekly AI Visibility Audit" flag that no docs page mentions.
   - **Source:** apps/web/app/(onboarding)/onboarding/plans/_components/plan-data.ts:95-97

## reference/glossary.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "**Intent type** — What the person asking wants — informational, commercial, comparison, buyer intent, branded, locational, adjacent, direct or general."
   - **Suggested after:** "**Category** (intent type) — The kind of question a prompt is: **General**, **Comparison**, **Commercial** or **Branded**. Prompts built from your blog posts are tagged **Blog**."
   - **Why:** Most of the old list is retired or isn't an intent type.
   - **Source:** W/geo-agent/_components/intent-config.ts:1-31; packages/types/src/entities.ts:433-438, 2013
2. **Severity:** high · **Type:** accuracy
   - **Before:** "**Answer engine** — An AI system that answers a question directly instead of returning links — ChatGPT, Gemini, Claude, Perplexity, Copilot, Grok, DeepSeek, Meta AI, Mistral, Poe, and Google's AI Overview."
   - **Suggested after:** "**Answer engine** — An AI system that answers a question directly instead of returning links, such as ChatGPT, Google AI Overview, Perplexity, Claude and Gemini (the engines Botric tests)."
   - **Why:** Botric only runs five engines.
   - **Source:** W/geo-agent/_components/llm-config.ts:79-82, 180-199
3. **Severity:** high · **Type:** consistency
   - **Before:** "**Content gap** — A prompt where an AI answered without citing you — usually while citing a competitor."
   - **Suggested after:** "**Content gap** — A prompt where an AI names your brand but cites someone else's page as the source."
   - **Why:** The old definition contradicts the glossary's own "Prompt outcomes" entry and the app.
   - **Source:** W/geo-agent/_components/mention-state.ts:46-61
4. **Severity:** medium · **Type:** consistency
   - **Before:** "**not mentioned** (invisible)" (in Prompt outcomes) and "**Add-on prompt** — A prompt you added yourself"
   - **Suggested after:** "**neither** (invisible)". For add-on prompts, use "**Fixed prompt**", or whichever term the product owner chooses (see prompts #5).
   - **Why:** Matches the UI labels.
   - **Source:** mention-state.ts:62-66; geo-agent-prompts-sheet.tsx:338-343
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Trust stack** — The corroborating signals that make a brand safe to cite — an about page, contact details, a LinkedIn presence, knowledge-graph entries."
   - **Suggested after:** "**Trust stack** — The signals that make a brand safe to cite, graded in GEO Audit across technical, identity, social, academic and consistency pillars."
   - **Why:** The GEO Audit sections behind the old wording were removed.
   - **Source:** W/geo-audit/_components/geo-audit-sections.tsx:86-127, 354-361
6. **Severity:** low · **Type:** missing
   - **Before:** (none)
   - **Suggested after:** Add entries for:
     - **Ask**
     - **Domain Overview**
     - **Content Agent** (Blog Agent + Page Agent)
     - **Fixed prompt**
     - **Prompt Explorer**
     - **Scan window**
     - **Visibility level** (Unseen → Authority)
     - **AI Readiness Score**
   - **Why:** These are user-facing terms with no definition anywhere in the docs.
   - **Source:** apps/web/lib/workspace-nav.ts:60, 79-83; visibility-level.ts:14-20; run-window.tsx:15-19; geo-audit-report.tsx:86-87
7. **Severity:** low · **Type:** consistency
   - **Before:** "Bands: 90–100 excellent, 80–89 good, 70–79 fair, below 70 needs improvement."
   - **Suggested after:** Keep it, pending the product owner's decision between "Poor" and "Needs improvement" (see dashboard #5).
   - **Why:** The app uses both words for the lowest band.
   - **Source:** W/dashboard/_components/utils.ts:13-18
8. **Severity:** low · **Type:** consistency
   - **Before:** "**GEO (Generative Engine Optimization)** — Optimizing to be named and cited"
   - **Suggested after:** "**GEO (Generative Engine Optimization)** — Optimising to be named and cited"
   - **Why:** Keep the proper name as it is, but use British spelling in the explanation.
   - **Source:** n/a (style)

## reference/troubleshooting.mdx

1. **Severity:** high · **Type:** accuracy
   - **Before:** "<Accordion title=\"The page list is empty\">" "Botric couldn't crawl internal links. Use the step's **retry**."
   - **Suggested after:** Delete it.
   - **Why:** Onboarding no longer has a page-selection step.
   - **Source:** apps/web/app/(onboarding)/onboarding/_components/onboarding-flow.tsx:1010-1011
2. **Severity:** medium · **Type:** accuracy
   - **Before:** "The brand step retries automatically, and the competitors step has its own retry. If it keeps failing, your site may be blocking crawlers — check that with [Site Audit → AI Crawlability](/search/site-audit) once your workspace exists."
   - **Suggested after:** "On the brand step, choose **Try again**, or fill in the details by hand. The competitors step also has **Try again** and lets you add competitors yourself. If it keeps failing, your site may be blocking crawlers. Check [Site Audit](/search/site-audit) → Overview → **Crawl readiness** once your workspace exists."
   - **Why:** Both retries are manual, and there's no AI Crawlability tab.
   - **Source:** step-brand-details.tsx:346-356; step-competitors.tsx:180-189; W/site-audit/_components/report-tabs.tsx:196-205
3. **Severity:** low · **Type:** accuracy
   - **Before:** "Go back to the brand step, sharpen the summary and core topics, and the competitor search will re-run."
   - **Suggested after:** "…then choose **Search again** on the Competitors step, or add competitors yourself."
   - **Why:** Uses the real button label.
   - **Source:** step-competitors.tsx:183-189
4. **Severity:** medium · **Type:** accuracy
   - **Before:** "<Accordion title=\"I abandoned onboarding at the plans step\">" "Start onboarding again from **Add workspace**."
   - **Suggested after:** "Nothing was created. Sign in again and you'll go back to onboarding." The product owner should confirm the redirect.
   - **Why:** A brand-new account with no workspace has no workspace switcher, so there's no **Add Workspace** to choose.
   - **Source:** apps/web/app/(dashboard)/layout.tsx:597-602 (no-workspace → onboarding)
5. **Severity:** medium · **Type:** accuracy
   - **Before:** "Retry those items; if a file keeps failing, re-save it in a supported format (PDF, DOCX, PPTX, TXT, MD)."
   - **Suggested after:** "The agent page shows **Some knowledge source items failed to train**. Choose **Manage Sources**; failed items are skipped. If a file keeps failing, re-save it as PDF, DOCX, PPTX, TXT or MD."
   - **Why:** There's no per-item retry.
   - **Source:** CAD/knowledge-status-banner.tsx:163-171; knowledge-source/_components/utils.ts:1-3
6. **Severity:** medium · **Type:** accuracy
   - **Before:** "The FAQs tab offers **Regenerate**."
   - **Suggested after:** "The agent page shows **FAQ generation failed** with **Retry**, and the FAQs tab offers **Retry Generation**."
   - **Why:** Uses the real labels.
   - **Source:** knowledge-status-banner.tsx:147-150; faqs-tab.tsx:345-355
7. **Severity:** medium · **Type:** accuracy
   - **Before:** "**Show branding** is a per-agent toggle on **Info & Appearance**, and requires a plan with custom branding."
   - **Suggested after:** "**Show Branding** is a per-agent toggle under **Info & Appearance → Advanced Settings**. Turn it off and choose **Save Changes**." Whether a plan requirement applies needs the product owner.
   - **Why:** The frontend doesn't gate this toggle by plan.
   - **Source:** info-appearance-tab.tsx:1705-1720
8. **Severity:** low · **Type:** accuracy
   - **Before:** "<Accordion title=\"An integration tile shows Upgrade\">"
   - **Suggested after:** "<Accordion title=\"An integration tile shows Upgrade to unlock\">"
   - **Why:** Matches the exact tile label.
   - **Source:** W/integrations/_components/integrations-client.tsx:230
9. **Severity:** medium · **Type:** accuracy
   - **Before:** "Plan credits reset each billing cycle and don't carry forward. Add-on credits do carry forward"
   - **Suggested after:** Keep it. Add: "On Free, credits are a one-time grant and don't refill."
   - **Why:** This is a common question from Free users.
   - **Source:** plans-content.tsx:127-131, 309
10. **Severity:** low · **Type:** accuracy
    - **Before:** "Your subscription is **payment due** or **expired**."
    - **Suggested after:** "Your subscription is **Payment Due** or **Expired**. Use the chip in the top bar (**Fix** or **Resubscribe**)."
    - **Why:** Matches the UI labels and points readers to the quickest route.
    - **Source:** subscription-status-chip.tsx:29-82
11. **Severity:** low · **Type:** consistency
    - **Before:** "<Card title=\"Book a walkthrough\" … >" "Thirty minutes with the team."
    - **Suggested after:** Needs product owner (15 vs 30 minutes). See introduction #4.
    - **Why:** The call length is inconsistent across three pages.
    - **Source:** apps/web/app/(dashboard)/layout.tsx:746, 752

---

## Facts that could not be verified (need the product owner)

The frontend can't settle these. They come from the backend API, Stripe metadata, Clerk, or third parties.

**Plans and credits**
1. Plan prices, credits per plan, and limits per tier: workspaces, sites, seats, chatbots and message-history days. These come from Stripe metadata through the API. Only Free's 800 one-time credits is hard-coded.
2. Tracked-prompt caps of 5/10/20/25. These are frontend fallbacks, and the server sends the real value. The same applies to fixed-prompt slots (default 5 on paid plans, 0 on Free).
3. AI engines per plan. Free = ChatGPT, Bit adds AI Overview, Byte adds Perplexity, Infinity runs all 5. The frontend says it "mirrors the backend".
4. Credit prices for Site Audit, GEO per prompt, chat per 200 messages and Domain Overview. Ask is "5 + 2 per tool call, max 30" according to a code comment only. Also unverified: whether GEO Audit costs credits, and whether Prompt Research "Regenerate · 20 credits" is really charged.
5. Credit pack sizes and prices. Whether add-on credits ever expire (the schema has no expiry field).
6. Site Audit page caps per plan (Free 10, Bit 50, Byte 100, Infinity 200, in packages/types) and grade-to-score thresholds (backend).
7. SERP Intelligence being required at 45 or fewer tracked prompts. The code calls this "TEMPORARY".

**Billing and invoices**
8. Trial is limited to one per organisation. The `isTrialUsed` field exists, but no UI logic uses it.
9. Free → paid via Stripe Checkout vs a proration preview, and whether plan credits are granted on upgrade.
10. The dunning retry schedule. When does Payment Due become Expired?
11. Whether access drops to Free limits after expiry, or ends entirely.
12. Invoice currency (the UI always shows $). Whether the PDF is hosted by the payment provider.
13. How a customer downgrades, since no self-serve path exists.

**Roles and team**
14. Whether the Admin role exists. layout.tsx maps 0/1/2 to Owner/Admin/Member. api-settings-content.tsx says "owner and member only".
15. What each role can do server-side, especially billing.
16. Whether pending invites count as seats. Whether a removed member's work stays. Whether invitees get every workspace.

**Accounts and sign-in**
17. The organisation being created at sign-up (backend).
18. Google and email accounts with the same address being one account, and single-use codes (Clerk).
19. Where a brand-new user lands if they abandon onboarding at Choose Plan.

**Data retention and deletion**
20. Workspace delete: purge, or "inaccessible"? The dialog says "can't be undone from here".
21. Whether deleting a knowledge item stops answers immediately.
22. Whether past monthly reports keep GSC/GA4 data after a disconnect.
23. GA4 backfill depth: a code comment says 90 days, the disconnect dialog says 30.
24. When the first monthly report appears.

**Product decisions**
25. GEO Audit: a code comment calls it "retired", but it's still in the sidebar.
26. Content Gaps tab: removed for good, or coming back?
27. Site management: where users add or delete a site. The list page is unreachable.
28. Brand colours pre-filling the chat agent (the frontend default is #2662D9).
29. Whether Show Branding is plan-gated.
30. Which plans include Conversations, channels and agent analytics. The in-app copy says Byte/Infinity, but the code gates on a flag that is on for all paid plans.
31. Whether agent analytics showing workspace-wide Leads Trend and Tickets & Bookings is intended.
32. WhatsApp, Slack and Telegram channels (commented out in code). Weekly scheduled AI Visibility (a plan flag no doc mentions).

**Copy and labels**
33. The onboarding "Topics: first is primary" claim.
34. The blog author being pre-filled from Profile (the byline uses the Clerk user name).
35. Brand-perception wording ("ranked by how much they cost your positioning score").
36. Below-70 band word: "Poor" (dashboard) vs "Needs improvement" (score cards).

**Widget behaviour (external script)**
37. Allowed Domains being enforced, disabled agents being hidden, and `allow="microphone"` enabling voice input.
38. Widget script placement: `<head>` (in-app) vs before `</body>` (docs).

**Third-party and contact details**
39. Platform install paths for WordPress, Shopify, Webflow, Squarespace and Wix.
40. Founder call length (15 vs 30 minutes), the calendly URL (/30min vs the base link), and Ved's name and role.
41. Support hours stated in EST alongside a +91 phone number.

**Advice with no source**
42. "Allow a couple of weeks before expecting a citation."
43. "Run GEO weekly rather than daily."
