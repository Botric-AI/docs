# Content review 01 — Get Started

Proposals only. Nothing in the docs has changed yet.

## Legend

- **[ ] approve / [ ] reject** — tick one per change. Approved changes get applied as find-and-replace: each **Before** block is copied word for word from the current `.mdx` and appears only once in its file.
- **Type** — accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **DECISION: n** — follows what the app does today on an open decision you haven't answered yet. Reject it to keep the current docs wording.
  - DECISION 1: the Get Started checklist is retired, so the docs describe the Dashboard setup cards instead.
  - DECISION 2: the lowest score band ("Poor" or "Needs improvement"). **No page in this group names a score band, so no change here is tagged 2.**
  - DECISION 3: the walkthrough call length, 15 or 30 minutes.
- **NEEDS PRODUCT OWNER** — the code can't settle this, so the **After** keeps the current text. Approving means "ask the product owner".
- **Source** — `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `W/` = `app/(dashboard)/w/[workspaceId]/`, `ONB/` = `app/(onboarding)/onboarding/_components/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). The live app overrides the code if they disagree.

## Summary

- [ ] **42 changes** across 6 pages
  - introduction.mdx: 9
  - getting-started/quickstart.mdx: 5
  - getting-started/account-setup.mdx: 6
  - getting-started/onboarding.mdx: 11
  - getting-started/navigation.mdx: 6
  - getting-started/core-concepts.mdx: 5
- [ ] **3 tagged DECISION**: DECISION 1 ×2 (introduction #5, quickstart #4) and DECISION 3 ×1 (introduction #7)
- [ ] **1 tagged NEEDS PRODUCT OWNER** (account-setup #3)

---

## introduction.mdx

### 1. Give the page its own sidebar label  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** structure
- **Before:**
```mdx
title: Welcome to Botric
description: The answer engine platform — track how AI describes your brand, fix what it gets wrong, and turn the traffic it sends into conversations.
```
- **After:**
```mdx
title: Welcome to Botric
sidebarTitle: What is Botric
description: The answer engine platform — track how AI describes your brand, fix what it gets wrong, and turn the traffic it sends into conversations.
```
- **Why:** Right now the docs sidebar opens with two welcome entries ("Home" and "Welcome to Botric"). This label makes the second one distinct. It only adds a key; nothing is removed.
- **Source:** n/a (docs structure, engineer.md 1.3)

### 2. Sidebar table matches the real app sidebar  — [ ] approve  [ ] reject
- **Where:** How the product is organised
- **Type:** accuracy
- **Before:**
```mdx
Everything you do happens inside a **workspace** — one brand, one website. The sidebar groups a workspace's tools the same way this documentation does:

| Section | What lives there |
| --- | --- |
| **Workspace** | Dashboard, Brand Profile, Knowledge Source, Reports, Analytics, Integrations |
| **Search** | [Site Audit](/search/site-audit), [GEO Audit](/search/geo-audit) |
| **Discoverability** | [AI Visibility (GEO)](/discoverability/ai-visibility/overview), [Prompt Research](/discoverability/prompt-research), [Citations](/discoverability/citations), [Competitors](/discoverability/competitors) |
| **Content** | [Blog Agent](/content/blog-agent), [Page Agent](/content/page-agent) |
| **Customer Support** | [Chat Agent](/support/chat-agent/overview), [Conversations](/support/conversations) |
```
- **After:**
```mdx
Everything you do happens inside a **workspace** — one brand, one website. The workspace sidebar groups its tools like this:

| Sidebar group | What lives there |
| --- | --- |
| *(no heading)* | [Dashboard](/workspace/dashboard), Ask (Beta), [Brand Profile](/workspace/brand-profile), [Knowledge Source](/workspace/knowledge-source) |
| **Search** | [Site Audit](/search/site-audit), [GEO Audit](/search/geo-audit), Domain Overview |
| **Visibility** | [AI Visibility (GEO)](/discoverability/ai-visibility/overview), [Prompts](/discoverability/ai-visibility/prompts), [Prompt Research](/discoverability/prompt-research), [Citations](/discoverability/citations), [Competitors](/discoverability/competitors), [Analytics](/workspace/analytics) |
| **Content** | [Blog Agent](/content/blog-agent), [Page Agent](/content/page-agent) |
| **Customer Support** | [Chat Agent](/support/chat-agent/overview), [Conversations](/support/conversations) |
| **More** | [Reports](/workspace/reports), [Integrations](/workspace/integrations) |

The [Content Brain](/content/content-brain) lives inside Blog Agent.
```
- **Why:** The app has no "Workspace" or "Discoverability" group. Analytics, Reports and Integrations sit in other groups, and the table leaves out Ask, Domain Overview and Prompts. The old Workspace row also had no links. Ask and Domain Overview have no docs page yet, so they aren't linked.
- **Source:** lib/workspace-nav.ts:55-150 (Blog Agent = "Brain/topics/blogs studio" at :121); live app (Sidebar)

### 3. Settings includes API & MCP, opened from the user menu  — [ ] approve  [ ] reject
- **Where:** How the product is organised
- **Type:** missing
- **Before:**
```mdx
Account-level settings — profile, team, plans, credits and invoices — sit outside any workspace under **Settings**. See [Account & Billing](/account/profile).
```
- **After:**
```mdx
Account-level settings — profile, team, API & MCP access, plans, credits and invoices — sit outside any workspace under **Settings**. Open it from the user menu at the bottom of the sidebar. See [Account & Billing](/account/profile).
```
- **Why:** Settings has an **API & MCP** (Beta) page. The text also never said where to find Settings.
- **Source:** lib/workspace-nav.ts:174-184; packages/ui/src/components/app-sidebar.tsx:458-482; live app (User menu)

### 4. Onboarding has no page-picking step  — [ ] approve  [ ] reject
- **Where:** Start here → Run onboarding
- **Type:** accuracy
- **Before:**
```mdx
    A four-step wizard reads your website, drafts your brand profile, finds your competitors and picks the pages to audit. See [Onboarding](/getting-started/onboarding).
```
- **After:**
```mdx
    A short wizard reads your website, drafts your brand profile and finds your competitors. Botric then picks the pages for your first audit itself. See [Onboarding](/getting-started/onboarding).
```
- **Why:** The wizard has 3 to 6 steps depending on the account. There's no Pages step: the server picks the pages (`autoSelect`).
- **Source:** ONB/onboarding-flow.tsx:344, 836-838, 896-899

### 5. Replace the retired checklist with the dashboard setup cards  — [ ] approve  [ ] reject  — DECISION: 1
- **Where:** Start here → Work the Get Started checklist
- **Type:** accuracy
- **Before:**
```mdx
  <Step title="Work the Get Started checklist">
    Six tasks take you from a fresh workspace to a live chat agent and your first AI-optimized blog post.
  </Step>
```
- **After:**
```mdx
  <Step title="Finish setting up">
    The **Set up your workspace** cards at the top of your dashboard walk you through four steps: connect Google Analytics and Search Console, launch a chat agent and generate your first AI-optimised blog post. See [Quickstart](/getting-started/quickstart).
  </Step>
```
- **Why:** The Get Started page now redirects to the Dashboard. Its checklist became a 4-card deck titled "Set up your workspace".
- **Source:** W/get-started/page.tsx:3-10; W/dashboard/_components/setup-deck.tsx:50-94, 226; W/dashboard/_components/dashboard-content.tsx:75-76

### 6. First reports fill in on the dashboard  — [ ] approve  [ ] reject
- **Where:** Start here → Read your first reports
- **Type:** clarity
- **Before:**
```mdx
    Site Audit and AI Visibility both run automatically at the end of onboarding. Your scores are waiting on the workspace dashboard.
```
- **After:**
```mdx
    Site Audit and AI Visibility both start automatically at the end of onboarding, and you land on the workspace dashboard. Your scores appear there as each run finishes, usually within a few minutes.
```
- **Why:** When onboarding finishes, the runs are still going. The dashboard opens on its "in progress" state and fills in by itself.
- **Source:** ONB/onboarding-flow.tsx:900-913; W/dashboard/_components/visibility-panels.tsx:195-206

### 7. Walkthrough call length  — [ ] approve  [ ] reject  — DECISION: 3
- **Where:** Start here (Tip)
- **Type:** consistency
- **Before:**
```mdx
  Prefer a guided tour? Ved, our founder, runs 15-minute onboarding calls for new accounts — [book a slot](https://calendly.com/botric-ai/30min). Most customers get fully live faster with a quick call.
```
- **After:**
```mdx
  Prefer a guided tour? Ved, our founder, runs 30-minute onboarding calls for new accounts — [book a slot](https://calendly.com/botric-ai/30min). Most customers get fully live faster with a quick call.
```
- **Why:** The text says 15 minutes but the link slug is `/30min`. account/contact-support.mdx ("Book 30 minutes") and reference/troubleshooting.mdx ("Thirty minutes") both say 30. The app gives no length: every app link goes to the plain `https://calendly.com/botric-ai`. If the call is really 15 minutes, reject this and fix the link and the other two pages instead.
- **Source:** app/(dashboard)/layout.tsx:751; app/(dashboard)/settings/contact-support/_components/contact-support-content.tsx:355; ONB/help-widget.tsx:24

### 8. British spelling in the Fix card  — [ ] approve  [ ] reject
- **Where:** What Botric does → Fix card
- **Type:** consistency
- **Before:**
```mdx
    Turn the gaps into ranked actions, AI-optimized blog posts, and page-level fixes you can apply.
```
- **After:**
```mdx
    Turn the gaps into ranked actions, AI-optimised blog posts, and page-level fixes you can apply.
```
- **Why:** The rest of the docs use British spelling (organised, colours). Change 5 fixes the other "optimized" on this page.
- **Source:** n/a (style)

### 9. Core concepts card lists what the page covers  — [ ] approve  [ ] reject
- **Where:** Popular pages → Core concepts card
- **Type:** consistency
- **Before:**
```mdx
    Organizations, workspaces, sites, agents and credits — how they relate.
```
- **After:**
```mdx
    Organizations, workspaces, sites, prompts, runs, agents and credits — how they relate.
```
- **Why:** The card now lists the same seven concepts as the Core concepts page headings.
- **Source:** n/a (docs-internal, core-concepts.mdx H2s)

---

## getting-started/quickstart.mdx

### 1. Real wizard steps, optional questions and the plan step  — [ ] approve  [ ] reject
- **Where:** 2. Complete onboarding
- **Type:** accuracy
- **Before:**
```mdx
Onboarding is a four-step wizard. Give it your website URL and it does most of the rest.

<Steps>
  <Step title="Website">
    Name the workspace, paste your website URL, and pick your target market (one country).
  </Step>
  <Step title="Brand">
    Botric reads your site and drafts your brand name, summary, up to five core topics and your brand colours. Correct anything that's wrong — every later agent reads this.
  </Step>
  <Step title="Competitors">
    Botric finds competitors for each of your topics. Keep up to five, add your own, drop the rest.
  </Step>
  <Step title="Pages">
    Choose which of your site's pages the first audit should crawl.
  </Step>
</Steps>

If you're a brand-new account you'll pick a plan straight after — free, or a paid plan with a 7-day trial. Your workspace and first runs are created once the plan is active.
```
- **After:**
```mdx
Onboarding is a short wizard. Give it your website URL and it does most of the rest.

<Steps>
  <Step title="Website Setup">
    Paste your website URL — the workspace name fills in from it. Then choose where your customers are (one country) and your search language.
  </Step>
  <Step title="Brand Context">
    Botric reads your site and drafts your brand name, summary, up to five topics and your brand colours. Correct anything that's wrong — every later agent reads this.
  </Step>
  <Step title="Competitors">
    Botric finds competitors for each of your topics. Keep up to five, add your own, drop the rest.
  </Step>
</Steps>

New accounts also see two optional questions, **About You** and **How You Found Us**. You can skip both. There's no page step: Botric picks the pages for your first audit itself.

If you're a brand-new account, the last step is **Choose Plan**. Choose **Continue with Free** (no card needed), or start a paid plan with a 7-day free trial (you add a card). Your workspace and first runs are created once the plan is active.
```
- **Why:** The step titles now match the app. The URL comes first and fills in the name, and "Search language" was missing. The Pages step is gone, the two optional steps weren't mentioned, and choosing a plan is now a step inside the wizard.
- **Source:** ONB/onboarding-sidebar.tsx:24-59, 78-83; ONB/onboarding-flow.tsx:103-111, 315-344; ONB/step-website-url.tsx:165-171, 248, 275, 301, 326; ONB/step-choose-plan.tsx:75-79, 145-155; ONB/step-about-you.tsx:196; ONB/step-found-us.tsx:99

### 2. First runs: Botric picks the pages and starts the runs one after the other  — [ ] approve  [ ] reject
- **Where:** 3. Let the first runs finish
- **Type:** accuracy
- **Before:**
```mdx
The moment your workspace exists, Botric fires two jobs in parallel:

- **Site Audit** — crawls the pages you selected and scores technical health.
- **AI Visibility (GEO)** — asks your tracked prompts across the AI platforms on your plan and scores how often you're named and cited.

Both take a few minutes. You can leave the page; progress banners and the sidebar badges pick up where you left off.
```
- **After:**
```mdx
As soon as your workspace exists, Botric starts two jobs:

- **Site Audit** — crawls the pages Botric picked (your home page first, up to your plan's page limit) and scores technical health.
- **AI Visibility (GEO)** — asks your tracked prompts across the AI platforms on your plan and scores how often you're named and cited.

Both take a few minutes. You land on the dashboard straight away, and its cards fill in as each run finishes. You can leave the page. While a run is in progress, **Site Audit** and **AI Visibility (GEO)** show a spinner in the sidebar.
```
- **Why:** You don't select the pages any more. The GEO run is triggered after the audit, not alongside it. The sidebar shows a spinner, not a "progress banner".
- **Source:** ONB/onboarding-flow.tsx:836-838, 895-913; lib/workspace-nav.ts:40-43, 76, 95; packages/ui/src/components/app-sidebar.tsx:281

### 3. Dashboard labels: no "Site Health"  — [ ] approve  [ ] reject
- **Where:** 4. Read your scores
- **Type:** accuracy
- **Before:**
```mdx
Open **Dashboard** in the workspace sidebar. You get two headline numbers:

- **Site Health** — 0–100, from the latest Site Audit.
- **AI Visibility (GEO)** — 0–100, from the latest GEO run.
```
- **After:**
```mdx
Open **Dashboard** in the workspace sidebar ([how the sidebar is organised](/getting-started/navigation)). The top row shows **AI Mention Rate**, **AI Agent Visits · 7d**, **Share of Voice** and **Fixes**. Below it, two panels each give a 0–100 score:

- **AI Visibility (GEO)** — from the latest GEO run.
- **Site Audit** — from the latest Site Audit.
```
- **Why:** No dashboard element is called "Site Health". The score panels are titled "AI Visibility (GEO)" and "Site Audit". This also gives Navigating Botric its first inbound link (engineer.md 5.5).
- **Source:** W/dashboard/_components/summary-stats.tsx:311, 362, 443, 593; W/dashboard/_components/visibility-panels.tsx:320, 437; live app (Dashboard)

### 4. Setup cards replace the Get Started checklist  — [ ] approve  [ ] reject  — DECISION: 1
- **Where:** 5. Work the Get Started checklist
- **Type:** accuracy
- **Before:**
```mdx
## 5. Work the Get Started checklist

**Get Started** in the sidebar tracks six tasks and shows your progress as a ring:

| Task | Where it goes |
| --- | --- |
| Run Site Audit | [Site Audit](/search/site-audit) |
| Review AI Visibility (GEO) | [AI Visibility](/discoverability/ai-visibility/overview) |
| Add Knowledge Sources | [Knowledge Source](/workspace/knowledge-source) |
| See Agents Traffic | [Integrations](/workspace/integrations) → connect GA4 |
| Launch Chat Agent | [Chat Agent](/support/chat-agent/overview) |
| Generate a Blog | [Blog Agent](/content/blog-agent) |

Steps that your plan doesn't include show an **Upgrade** button instead and link to [Plans](/account/plans).
```
- **After:**
```mdx
## 5. Finish setting up your workspace

The **Set up your workspace** cards at the top of your Dashboard track four steps and show your progress as *N of 4 done*:

| Step | Button | Where it goes |
| --- | --- | --- |
| See Agents Traffic | **Connect GA4** | [Integrations](/workspace/integrations#connecting-google-analytics) |
| Connect Search Console | **Connect GSC** | [Integrations](/workspace/integrations#connecting-google-search-console) |
| Launch Chat Agent | **Launch** | [Chat Agent](/support/chat-agent/overview) |
| Generate a Blog | **Generate** | [Blog Agent](/content/blog-agent) |

**Skip** sends a card to the back of the stack. Steps your plan doesn't include show an **Upgrade** button instead and link to [Plans](/account/plans). When all four are done, the cards shrink to a one-line **Setup complete** message you can dismiss.
```
- **Why:** Get Started isn't in the sidebar any more, and its route redirects to the Dashboard. Three of the old tasks are gone and Search Console is new. Progress shows as a bar with "N of 4 done", not a ring. The integration links now go straight to the right section.
- **Source:** W/get-started/page.tsx:3-10; W/dashboard/_components/setup-deck.tsx:51-94, 147-154, 182-191, 216-231, 321-341; lib/workspace-nav.ts:55-150; live app (Sidebar: no Get Started item)

### 5. Last section is "Next steps", not a numbered step  — [ ] approve  [ ] reject
- **Where:** 6. Pick your next move
- **Type:** structure
- **Before:**
```mdx
## 6. Pick your next move
```
- **After:**
```mdx
## Next steps
```
- **Why:** It isn't a step, and "Next steps" is the closing heading used across the site.
- **Source:** n/a (engineer.md 6.3)

---

## getting-started/account-setup.mdx

### 1. Exact sign-up field labels and button  — [ ] approve  [ ] reject
- **Where:** Sign up → Choose a method
- **Type:** accuracy
- **Before:**
```mdx
    **Sign up with Google** completes in one redirect. Otherwise enter your **first name**, **last name** and **email address**.
```
- **After:**
```mdx
    **Sign up with Google** completes in one redirect. Otherwise enter your **First Name**, **Last Name** and **Email**, then choose **Continue with Email**.
```
- **Why:** These are the real labels. The step also never named the button that sends the code.
- **Source:** app/(auth)/sign-up/page.tsx:412, 428, 446, 466, 514

### 2. Name the "Use a different email" control  — [ ] approve  [ ] reject
- **Where:** Sign up → Verify your email
- **Type:** accuracy
- **Before:**
```mdx
    We send a six-digit code. Enter it to finish. If it doesn't arrive, wait for the 30-second cooldown and choose **Resend code**, or go back and use a different email.
```
- **After:**
```mdx
    We send a six-digit code. Enter it to finish. If it doesn't arrive, wait for the 30-second cooldown and choose **Resend code**, or choose **Use a different email**.
```
- **Why:** The page has a **Use a different email** control, and reference/troubleshooting.mdx already uses that label. The six-digit code and 30-second cooldown are confirmed.
- **Source:** app/(auth)/sign-up/page.tsx:115, 119, 365, 381

### 3. Google vs email sign-in note contradicts itself  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Sign in (Note)
- **Type:** clarity
- **Before:**
```mdx
  Use the same method you signed up with. A Google-created account and an email-created account with the same address are the same account, but Google sign-in is the quickest route back in.
```
- **After:**
```mdx
  Use the same method you signed up with. A Google-created account and an email-created account with the same address are the same account, but Google sign-in is the quickest route back in.
```
- **Why:** The note tells readers to use the same method, then says the method doesn't matter. Account linking happens in Clerk or the backend, so the frontend code can't settle it. If both methods open the same account, a suggested rewrite is: "You can sign in with either method. If your Google account uses the same email address, both open the same Botric account."
- **Source:** UNVERIFIED (Clerk / backend)

### 4. The plan is chosen inside onboarding  — [ ] approve  [ ] reject
- **Where:** What exists after sign-up
- **Type:** accuracy
- **Before:**
```mdx
| Subscription | When you pick a plan | Free, or a paid plan with a 7-day trial |
```
- **After:**
```mdx
| Subscription | At the **Choose Plan** step of onboarding | Free, or a paid plan with a 7-day trial |
```
- **Why:** For new accounts, choosing a plan is the last step of the wizard.
- **Source:** ONB/onboarding-flow.tsx:315-318; ONB/onboarding-sidebar.tsx:55-58; app/(onboarding)/onboarding/plans/_components/plan-data.ts:8

### 5. "Sign out", with a confirm step  — [ ] approve  [ ] reject
- **Where:** Signing out
- **Type:** accuracy
- **Before:**
```mdx
Open the user menu at the bottom of the sidebar and choose **Log out**. Signing out clears cached workspace data on that device.
```
- **After:**
```mdx
Open the user menu at the bottom of the sidebar, choose **Sign out** and confirm. Signing out clears cached workspace data on that device. If you haven't finished your first onboarding yet, use **Log out** at the bottom of the setup sidebar instead.
```
- **Why:** The workspace user menu says "Sign out" and then shows a confirm dialog. The onboarding sidebar does say "Log out", but only before you have a workspace.
- **Source:** packages/ui/src/components/app-sidebar.tsx:491, 509-516; ONB/onboarding-sidebar.tsx:119-135; live app (User menu)

### 6. Email can't be changed in Profile; end with a link to onboarding  — [ ] approve  [ ] reject
- **Where:** Changing your details
- **Type:** missing / structure
- **Before:**
```mdx
Your name and organization name are editable under **Settings → Profile**.

<Card title="Profile settings" icon="id-card" href="/account/profile">
  Update your name and organization details.
</Card>
```
- **After:**
```mdx
Your name and organization name are editable under [Settings → Profile](/account/profile). Your email address is what you sign in with, and you can't change it there. Contact support to change it.

## Next steps

<Card title="Onboarding" icon="wand-magic-sparkles" href="/getting-started/onboarding">
  Set up your first workspace — the wizard you land in straight after sign-up.
</Card>
```
- **Why:** The Email field in Profile is locked ("Used to sign in. Contact support to change it."). After signing up, people land in onboarding, so the page should point there next. The Profile link moves inline.
- **Source:** app/(dashboard)/settings/_components/settings-content.tsx:272-278; engineer.md 5.3

---

## getting-started/onboarding.mdx

### 1. Description: the wizard isn't four steps  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
description: The four-step wizard that reads your website, builds your brand profile, and starts your first audit.
```
- **After:**
```mdx
description: The setup wizard that reads your website, builds your brand profile, finds your competitors and starts your first audit.
```
- **Why:** The wizard has 3 to 6 steps depending on the account.
- **Source:** ONB/onboarding-flow.tsx:344

### 2. Lead: what's saved, and which steps you'll see  — [ ] approve  [ ] reject
- **Where:** Lead paragraph
- **Type:** accuracy / missing
- **Before:**
```mdx
Onboarding runs the first time you sign in, and again whenever you add a workspace. Nothing is saved to your account until the final step — you can move backwards and change anything.
```
- **After:**
```mdx
Onboarding runs the first time you sign in, and again whenever you add a workspace. Your workspace isn't created until the final step — you can move backwards and change anything.

A brand-new account sees up to six steps: **Website Setup**, **About You**, **Brand Context**, **How You Found Us**, **Competitors** and **Choose Plan**. About You and How You Found Us are optional. When you add another workspace later, you only see **Website Setup**, **Brand Context** and **Competitors**.
```
- **Why:** Your progress is saved to an onboarding session on the server, but the workspace isn't created until the end. The step list and the two optional steps weren't documented.
- **Source:** ONB/use-onboarding-session.ts:55-62; ONB/onboarding-flow.tsx:248-249, 330-344; ONB/onboarding-sidebar.tsx:24-59, 78-83

### 3. Website Setup: four fields, in the app's order  — [ ] approve  [ ] reject
- **Where:** Step 1 — Website
- **Type:** accuracy
- **Before:**
```mdx
## Step 1 — Website

Three fields:

- **Workspace name** — how this brand appears in the workspace switcher.
- **Website URL** — the site Botric will read, audit and track.
- **Target market** — a single country. Competitor discovery and prompt generation are anchored to this market, and your GEO scores are reported for it.
```
- **After:**
```mdx
## Website Setup

Four fields:

- **Website URL** — the site Botric will read, audit and track.
- **Workspace Name** — how this brand appears in the workspace switcher. It fills in from your URL and must be unique.
- **Where are your customers?** — a single country. Competitor discovery and prompt generation are anchored to this market, and your GEO scores are reported for it.
- **Search language** — the language of the prompts Botric tracks for you.
```
- **Why:** The URL comes first and fills in the name, the labels are different, and Search language was missing. The heading drops its number because step numbers change by account (Brand Context is step 2 or 3). No other page links to these heading anchors.
- **Source:** ONB/step-website-url.tsx:161-177, 248, 275, 285, 292-293, 297-301, 326; ONB/onboarding-flow.tsx:404-407

### 4. Credit warning only shows when you're short  — [ ] approve  [ ] reject
- **Where:** Step 1 — Website (Note)
- **Type:** accuracy
- **Before:**
```mdx
  If you already have a paid subscription, this step also shows the credit cost of creating a workspace and warns you when your balance is short. See [How credits work](/reference/credits).
```
- **After:**
```mdx
  If you already have a plan, this step warns you when you don't have enough credits to create the workspace (its first Site Audit and AI Visibility report). It shows the credits needed and your balance, with **Buy credits** and **Upgrade** buttons. See [How credits work](/reference/credits#workspace-creation).
```
- **Why:** The cost only appears when your balance is short. The check runs for any existing subscription, including Free. The link now goes straight to the right section.
- **Source:** ONB/step-website-url.tsx:203-240; ONB/onboarding-flow.tsx:308-313, 1163-1171

### 5. Add the optional About You step; rename Brand Context; mention the Visibility Snapshot  — [ ] approve  [ ] reject
- **Where:** Step 2 — Brand
- **Type:** missing / accuracy
- **Before:**
```mdx
## Step 2 — Brand

Botric pre-fills what it learned from your site. Review it carefully — every downstream agent reads this profile.
```
- **After:**
```mdx
## About You (optional)

New accounts get three quick questions while Botric reads the site: **What's your main goal?**, **Your role** and **AI engines you care about**. Answer them, or choose **Skip for now**.

## Brand Context

Botric pre-fills what it learned from your site. Review it carefully — every downstream agent reads this profile. On the left, a read-only **Visibility Snapshot** shows your site's Domain Authority, Backlinks, Organic Traffic and Referring Domains.
```
- **Why:** About You is a real step for new sign-ups and wasn't documented. The step is titled "Brand Context", and the snapshot panel is on screen but was never mentioned.
- **Source:** ONB/step-about-you.tsx:110, 156, 173, 196; ONB/onboarding-flow.tsx:332-342, 563-565; ONB/onboarding-sidebar.tsx:40-41; ONB/step-brand-details.tsx:164-169, 245

### 6. Brand fields: real labels plus "Other names"  — [ ] approve  [ ] reject
- **Where:** Step 2 — Brand (table)
- **Type:** accuracy / missing
- **Before:**
```mdx
| **Brand name** | How the AI engines are asked about you, and how mentions are matched |
| **Brand summary** | The positioning your AI answers are measured against |
| **Core topics** (up to 5) | Competitor discovery, prompt generation and content topics |
| **Brand colours** | Chat agent theming, extracted from your favicon |
```
- **After:**
```mdx
| **Brand/Website Name** | How the AI engines are asked about you, and how mentions are matched |
| **Summary** | The positioning your AI answers are measured against |
| **Topics** (up to 5, at least 1) | Competitor discovery, prompt generation and content topics |
| **Other names you're known by** (optional, up to 10) | Short forms, abbreviations and former names. An AI answer that uses one counts as a mention of you |
| **Brand Colors** (Primary, Secondary, Accent) | Chat agent theming, extracted from your favicon |
```
- **Why:** These are the field labels on screen. The aliases field was missing. "Brand Colors" keeps the app's US spelling because it's a UI label. The "Chat agent theming" claim is left as it is (see report).
- **Source:** ONB/step-brand-details.tsx:289, 294-296, 366, 388, 410, 414-431, 438-445; lib/brand-aliases-field.tsx:33, 53-59; lib/brand-aliases.ts:14; ONB/onboarding-flow.tsx:586-598

### 7. Topics can't be reordered  — [ ] approve  [ ] reject
- **Where:** Step 2 — Brand
- **Type:** accuracy
- **Before:**
```mdx
Topics are ordered — the first is treated as primary. You can add, remove and reorder them.
```
- **After:**
```mdx
Topics keep the order you add them in — the first is treated as primary. You can add and remove them, and you need at least one to continue.
```
- **Why:** There's no reorder control, only Add and remove. The first topic does act as the primary: it's the default topic for competitors you track by hand.
- **Source:** ONB/step-brand-details.tsx:39-125, 429-431, 464; W/geo-agent/_components/use-tracked-competitors.ts:93-95

### 8. Add How You Found Us; Competitors: real controls and the one-competitor minimum  — [ ] approve  [ ] reject
- **Where:** Step 3 — Competitors
- **Type:** missing / accuracy
- **Before:**
```mdx
## Step 3 — Competitors

Botric searches for competitors against each of your core topics and pre-selects up to **five**, split across your topics rather than filled by whichever topic returned results first.

You can:

- Toggle any suggestion on or off (five selected, maximum).
- Add a competitor manually by name and website.
- Retry the search if it failed or returned nothing useful.
```
- **After:**
```mdx
## How You Found Us (optional)

New accounts are asked **Where did you first hear about us?** while competitors load. Choose **Skip** if you'd rather not say.

## Competitors

Botric searches for competitors against each of your topics and pre-selects up to **five**, split across your topics rather than filled by whichever topic returned results first.

You can:

- Tick or untick any suggestion (five selected, maximum).
- Add your own competitor by name and website. If you have more than one topic, also pick the topic it competes on.
- Choose **Try again** if the search failed, or **Search again** for a fresh list. If the search is slow, choose **Add competitors yourself**.

You need at least one competitor selected to continue.
```
- **Why:** How You Found Us comes between Brand Context and Competitors for new accounts and wasn't documented. These are the real button labels. The topic picker and the one-competitor minimum were missing.
- **Source:** ONB/onboarding-flow.tsx:103-111, 149-193; ONB/step-found-us.tsx:48, 56, 99; ONB/step-competitors.tsx:146-147, 159-163, 182-189, 287-292, 305-316, 323, 331-395

### 9. Remove the Pages step; plan selection becomes the Choose Plan step  — [ ] approve  [ ] reject
- **Where:** Step 4 — Pages; Plan selection
- **Type:** accuracy
- **Before:**
```mdx
## Step 4 — Pages

Botric crawls your site for internal links and groups them. Select the pages the first Site Audit should analyse.

<Tip>
  Include your homepage, your main product or service pages, and your pricing and about pages. Those are the pages AI engines cite most often.
</Tip>

## Plan selection

**Brand-new accounts** go to the plans screen after step 4. Nothing is created until a plan is active — so if you leave here, you don't end up with a half-built workspace. Pick **Free**, or start a paid plan with a **7-day trial**.

**Existing subscribers** skip this screen. The workspace, site and first runs are created immediately.
```
- **After:**
```mdx
## Choose Plan

**Brand-new accounts** finish with **Choose Plan**. Nothing is created until a plan is active — so if you leave here, you don't end up with a half-built workspace. Choose **Continue with Free** (no card needed). Or pick a paid plan, then choose **Start 7-day trial**: you add a card, and it's only charged if you keep the plan.

Your plan also sets how many pages your first Site Audit covers. Botric picks those pages itself, starting with your home page, so there's no page step.

**Existing subscribers** skip this step. The workspace, site and first runs are created immediately.
```
- **Why:** The Pages step was removed and the audit runs with `autoSelect`. Choosing a plan is now a step inside the wizard, and these are its real labels and card wording.
- **Source:** ONB/onboarding-flow.tsx:273-275, 315-331, 836-838, 896-899; ONB/step-choose-plan.tsx:36-39, 75-79, 127, 143-155, 164; app/(onboarding)/onboarding/plans/_components/trial-checkout-dialog.tsx:121-123, 235

### 10. Runs are sequential; you land on the Dashboard  — [ ] approve  [ ] reject
- **Where:** What happens on completion
- **Type:** accuracy
- **Before:**
```mdx
4. **Site Audit** starts on the pages you chose.
5. **AI Visibility (GEO)** starts in parallel.
6. You land on **Get Started** in the new workspace.

Both runs take a few minutes. If the GEO run fails to start, the AI Visibility page offers an inline retry.
```
- **After:**
```mdx
4. **Site Audit** starts on the pages Botric picked.
5. **AI Visibility (GEO)** starts straight after.
6. You land on the workspace **Dashboard**. Its cards fill in as the runs finish.

Both runs take a few minutes. If the GEO run fails to start, choose **Run Analysis** on the AI Visibility page.
```
- **Why:** The redirect goes to /dashboard, because Get Started is retired. GEO is triggered after the audit trigger returns. The retry button is called **Run Analysis**.
- **Source:** ONB/onboarding-flow.tsx:891-913; live app (AI Visibility buttons: Run Analysis)

### 11. End with next steps  — [ ] approve  [ ] reject
- **Where:** Changing things later (end of page)
- **Type:** structure
- **Before:**
```mdx
  <Card title="Site Audit" icon="globe" href="/search/site-audit">
    Re-run the audit or change which pages are crawled.
  </Card>
</CardGroup>
```
- **After:**
```mdx
  <Card title="Site Audit" icon="globe" href="/search/site-audit">
    Re-run the audit or change which pages are crawled.
  </Card>
</CardGroup>

## Next steps

<CardGroup cols={2}>
  <Card title="Workspace dashboard" icon="gauge" href="/workspace/dashboard">
    Where you land after onboarding, and what every card means.
  </Card>
  <Card title="Navigating Botric" icon="compass" href="/getting-started/navigation">
    The sidebar, top bar and workspace switcher.
  </Card>
</CardGroup>
```
- **Why:** The page only pointed to editing pages, not to where the reader goes next (engineer.md 5.3).
- **Source:** ONB/onboarding-flow.tsx:913

---

## getting-started/navigation.mdx

### 1. Workspace switcher: menu location, exact label, limit states  — [ ] approve  [ ] reject
- **Where:** The workspace sidebar
- **Type:** accuracy
- **Before:**
```mdx
At the top sits the **workspace switcher**. It lists every workspace you can access, lets owners and admins rename or delete one, and offers **Add workspace** — which starts [onboarding](/getting-started/onboarding) again.
```
- **After:**
```mdx
At the top sits the **workspace switcher**. It lists every workspace you can access, lets owners and admins rename or delete one from its **⋯** menu, and offers **Add Workspace** — which starts [onboarding](/getting-started/onboarding) again. At your plan's workspace limit, **Add Workspace** shows an **Upgrade** badge instead, or **Limit reached** if you're already on the top plan.
```
- **Why:** The label is **Add Workspace**, and the limit states weren't documented. Flag for the product team: the delete item in the ⋯ menu reads "Delete project", which looks like a UI label bug.
- **Source:** packages/ui/src/components/workspace-switcher.tsx:36-49, 166-180, 195-201; app/(dashboard)/layout.tsx:583, 720-727

### 2. Six sidebar groups, as the app shows them  — [ ] approve  [ ] reject
- **Where:** The workspace sidebar (AccordionGroup)
- **Type:** accuracy
- **Before:**
```mdx
Below it, the workspace's tools in five groups:

<AccordionGroup>
  <Accordion title="Overview (untitled group)">
    - **Get Started** — the six-task setup checklist
    - **Dashboard** — headline scores and engagement
    - **Brand Profile** — your brand context and competitors
    - **Knowledge Source** — the content that trains your agents
    - **Reports** — monthly reports and full run histories
    - **Analytics** — AI traffic, Google Analytics and Search Console
    - **Integrations** — connect external accounts
  </Accordion>
  <Accordion title="SEARCH">
    - **Site Audit** — technical health, page-level grades, priority fixes
    - **GEO Audit** — how ready your site is to be cited by AI engines
  </Accordion>
  <Accordion title="DISCOVERABILITY">
    - **AI Visibility (GEO)** — the main visibility report
    - **Prompt Research** — test prompts before committing them to tracking
    - **Citations** — which sources AI answers pull from
    - **Competitors** — benchmarking and share of voice
  </Accordion>
  <Accordion title="CONTENT">
    - **Blog Agent** — Content Brain, topic discovery, blog generation
    - **Page Agent** — page-by-page fixes for audited pages
  </Accordion>
  <Accordion title="CUSTOMER SUPPORT">
    - **Chat Agent** — build, theme and deploy your chatbot
    - **Conversations** — logs, tickets, leads and calls
  </Accordion>
</AccordionGroup>
```
- **After:**
```mdx
Below it, the workspace's tools in six groups:

<AccordionGroup>
  <Accordion title="Top of the sidebar (no heading)">
    - **[Dashboard](/workspace/dashboard)** — headline scores and engagement
    - **Ask** (Beta) — ask about your visibility, citations, traffic, audits or leads
    - **[Brand Profile](/workspace/brand-profile)** — your brand context and competitors
    - **[Knowledge Source](/workspace/knowledge-source)** — the content that trains your agents
  </Accordion>
  <Accordion title="SEARCH">
    - **[Site Audit](/search/site-audit)** — technical health, page-level grades, priority fixes
    - **[GEO Audit](/search/geo-audit)** — how ready your site is to be cited by AI engines
    - **Domain Overview** — organic traffic, ranking keywords and top pages for any domain, from Google data
  </Accordion>
  <Accordion title="VISIBILITY">
    - **[AI Visibility (GEO)](/discoverability/ai-visibility/overview)** — the main visibility report
    - **[Prompts](/discoverability/ai-visibility/prompts)** — the prompts tracked on every run
    - **[Prompt Research](/discoverability/prompt-research)** — test prompts before committing them to tracking
    - **[Citations](/discoverability/citations)** — which sources AI answers pull from
    - **[Competitors](/discoverability/competitors)** — benchmarking and share of voice
    - **[Analytics](/workspace/analytics)** — AI traffic, Google Analytics and Search Console
  </Accordion>
  <Accordion title="CONTENT">
    - **[Blog Agent](/content/blog-agent)** — Content Brain, topic discovery, blog generation
    - **[Page Agent](/content/page-agent)** — page-by-page fixes for audited pages
  </Accordion>
  <Accordion title="CUSTOMER SUPPORT">
    - **[Chat Agent](/support/chat-agent/overview)** — build, theme and deploy your chatbot
    - **[Conversations](/support/conversations)** — logs, tickets, leads and calls
  </Accordion>
  <Accordion title="MORE">
    - **[Reports](/workspace/reports)** — monthly reports and full run histories
    - **[Integrations](/workspace/integrations)** — connect external accounts
  </Accordion>
</AccordionGroup>
```
- **Why:** Get Started is gone. The group is called VISIBILITY, not DISCOVERABILITY. Ask, Domain Overview and Prompts were missing, and Reports, Analytics and Integrations sit in other groups. The placeholder title "Overview (untitled group)" is gone, and every documented item now links to its page (engineer.md 3.7). Ask and Domain Overview have no page yet.
- **Source:** lib/workspace-nav.ts:55-150; W/ask/_components/composer-bar.tsx:31; W/domain-overview/_components/domain-overview-client.tsx:308-310; W/dashboard/_components/visibility-panels.tsx:310; live app (Sidebar)

### 3. Badges: spinner state, theme-coloured count, lock icon  — [ ] approve  [ ] reject
- **Where:** Badges
- **Type:** accuracy
- **Before:**
```mdx
| Red on **Site Audit** | Total technical issues in the latest audit |
| Red on **AI Visibility (GEO)** | Content gaps found in the latest GEO run |
| Blue on **Conversations** | New logs, tickets, leads and calls in the recent window |

An **Upgrade** pill on an item means your plan doesn't include it. Selecting it opens [Plans](/account/plans).
```
- **After:**
```mdx
| Red on **Site Audit** | Total technical issues in the latest audit |
| Red on **AI Visibility (GEO)** | Content gaps found in the latest GEO run |
| Spinner on **Site Audit** or **AI Visibility (GEO)** | A run is in progress |
| Count on **Conversations** | New logs, tickets, leads and calls in the recent window |

A lock icon on an item means your plan doesn't include it. Hover over it to see **Upgrade**. Selecting the item opens [Plans](/account/plans).
```
- **Why:** The Conversations count uses the theme colour, not a fixed blue. The spinner state wasn't documented. A plan-locked item shows a lock, and "Upgrade" only appears on hover.
- **Source:** lib/workspace-nav.ts:35-46, 74-76, 93-95, 138; packages/ui/src/components/app-sidebar.tsx:280-302, 331; packages/ui/src/components/upgrade-button.tsx:20-59

### 4. Top bar: exact thresholds, chip states, real buttons, per-page details  — [ ] approve  [ ] reject
- **Where:** The top bar
- **Type:** accuracy
- **Before:**
```mdx
- **Credit pill** — your remaining credit balance. It turns amber as the balance runs low and red when it's nearly out. Selecting it opens [Credits](/account/credits).
- **Subscription chip** — shows trial, cancellation or payment-due states.
- **What's new** — release announcements.
- **Docs, demo and support** links.

On Site Audit and AI Visibility detail pages the top bar also shows the site's favicon, its domain, the scan status (*Scanning…*, *Scan Complete*, *Scan failed*) and the market the scores cover.
```
- **After:**
```mdx
- **Credit pill** — your remaining credit balance. It turns amber below 50 credits and red at zero. Selecting it opens [Credits](/account/credits).
- **Subscription chip** — appears only when something needs attention: days left in your trial, **Payment failed** or **Approve payment**, or **Subscription expired**.
- **What's new** — release announcements.
- **Book a demo**, **Docs** and **Support** buttons, plus a light/dark theme toggle.

On Site Audit and AI Visibility pages the top bar also shows the site's favicon and domain. AI Visibility adds the scan status (*Scanning…*, *Scan Complete*, *Scan failed*) and the market the scores cover. Site Audit adds the last run time, page count and error count.
```
- **Why:** These are the exact colour thresholds. The chip has no cancellation state. The buttons are labelled differently, and the theme toggle wasn't mentioned. Site Audit doesn't show scan status or the market.
- **Source:** app/(dashboard)/_components/credit-pill.tsx:71-89; app/(dashboard)/_components/subscription-status-chip.tsx:29-85; packages/ui/src/components/top-nav.tsx:147-205; W/geo-agent/[siteId]/layout.tsx:56-107; W/site-audit/_components/site-detail-client.tsx:307-346

### 5. Settings: where to open it, API & MCP, the back link  — [ ] approve  [ ] reject
- **Where:** Settings
- **Type:** accuracy / missing
- **Before:**
```mdx
Selecting **Settings** replaces the workspace sidebar with the account sidebar: Profile, Workspaces, Manage Admins, Plans, Subscription, Credits, Invoices, Contact Support. A **back** control at the top returns you to the workspace you came from.
```
- **After:**
```mdx
Open **Settings** from the user menu at the bottom of the sidebar. It replaces the workspace sidebar with the account sidebar: Profile, Workspaces, Manage Admins, API & MCP (Beta), Plans, Subscription, Credits, Invoices, Contact Support. **Back to** *your workspace's name* at the top returns you to the workspace you came from.

The same user menu also has shortcuts to **Manage Admins**, **API & MCP** and **Contact Support**, and **Sign out**.
```
- **Why:** API & MCP was missing, and the page never said where Settings is. The back link shows the workspace's name. (It's written without angle brackets, which would break MDX.)
- **Source:** lib/workspace-nav.ts:174-184; packages/ui/src/components/app-sidebar.tsx:345-362, 458-491; app/(dashboard)/layout.tsx:735-738; live app (User menu)

### 6. Deep links: fix the broken example, list valid tabs, add next steps  — [ ] approve  [ ] reject
- **Where:** Deep links (end of page)
- **Type:** accuracy / missing / structure
- **Before:**
````mdx
```
/w/<workspaceId>/site-audit/<siteId>?tab=technical-audit
/w/<workspaceId>/geo-agent/<siteId>/competitors?tab=deep-analysis
/w/<workspaceId>/engagements/conversations?tab=tickets
/w/<workspaceId>/reports?tab=geo&site=<siteId>
```
````
- **After:**
````mdx
```text
/w/<workspaceId>/site-audit/<siteId>?tab=technical-audit
/w/<workspaceId>/engagements/conversations?tab=tickets
/w/<workspaceId>/reports?tab=geo&site=<siteId>
/w/<workspaceId>/reports?tab=site-audit&site=<siteId>
```

Valid `tab` values:

| Page | `tab` values |
| --- | --- |
| Site Audit | `overview`, `technical-audit`, `fixes`, `pages` |
| Conversations | `logs`, `tickets`, `leads`, `calls` |
| Reports | `monthly`, `geo`, `site-audit` — add `&site=<siteId>` to pick the site |

## Next steps

<CardGroup cols={2}>
  <Card title="Workspace dashboard" icon="gauge" href="/workspace/dashboard">
    What every card on the dashboard means.
  </Card>
  <Card title="Core concepts" icon="diagram-project" href="/getting-started/core-concepts">
    Organizations, workspaces, sites, prompts, runs, agents and credits.
  </Card>
</CardGroup>
````
- **Why:** The GEO Competitors page doesn't read a `tab` parameter, so the old example link didn't work. Readers can't build links without the valid values. The code fence gets a language (engineer.md 3.9), and the page no longer ends on a code block (engineer.md 5.2).
- **Source:** W/geo-agent/[siteId]/competitors/ (no `tab`/`searchParams` read); W/site-audit/_components/site-detail-client.tsx:53, 127; W/engagements/conversations/_components/conversations-tabs-client.tsx:18-23, 41; W/reports/_components/reports-tabs-client.tsx:22-26, 46-50

---

## getting-started/core-concepts.mdx

### 1. Seven concepts, not six  — [ ] approve  [ ] reject
- **Where:** frontmatter and lead
- **Type:** accuracy
- **Before:**
```mdx
description: Organizations, workspaces, sites, prompts, agents and credits — and how they relate.
icon: diagram-project
---

Six ideas explain almost everything in Botric.
```
- **After:**
```mdx
description: Organizations, workspaces, sites, prompts, runs, agents and credits — and how they relate.
icon: diagram-project
---

Seven ideas explain almost everything in Botric.
```
- **Why:** The page has seven concept headings: Organization, Workspace, Site, Prompts, Reports and runs, Agents, Credits. The description left out runs.
- **Source:** n/a (docs-internal)

### 2. Link straight to the workspace-creation cost  — [ ] approve  [ ] reject
- **Where:** Workspace (Note)
- **Type:** structure
- **Before:**
```mdx
  Creating a workspace costs credits, because it kicks off a Site Audit and a GEO run. See [How credits work](/reference/credits).
```
- **After:**
```mdx
  Creating a workspace costs credits, because it kicks off a Site Audit and a GEO run. See [How credits work](/reference/credits#workspace-creation).
```
- **Why:** The link names a topic, so it should land on that section (reference/credits.mdx has `## Workspace creation`). The fact itself checks out: the create gate counts the first audit and GEO report.
- **Source:** ONB/step-website-url.tsx:209-211; engineer.md 5.4

### 3. Tracked cap is per site  — [ ] approve  [ ] reject
- **Where:** Prompts (table)
- **Type:** accuracy
- **Before:**
```mdx
| **Tracked prompts** | Generated and refilled by Botric | The set refills to your plan's cap on every run |
```
- **After:**
```mdx
| **Tracked prompts** | Generated and refilled by Botric | The set refills to your site's tracked cap on every run |
```
- **Why:** The cap is set per site. On plans where prompts are shared, it's that site's share minus any pinned slots. The billing sentence below still holds.
- **Source:** W/geo-agent/_components/geo-agent-site-context.tsx:197-201

### 4. Free credits are one-time; spending order; add-ons need an active paid plan  — [ ] approve  [ ] reject
- **Where:** Credits
- **Type:** accuracy
- **Before:**
```mdx
- **Plan credits** — granted each billing cycle, reset when the cycle rolls over.
- **Add-on credits** — bought as packs; they don't expire with the cycle.

Add-on credits are consumed after plan credits. When a run would exceed your balance, Botric blocks it and offers to top up.
```
- **After:**
```mdx
- **Plan credits** — on paid plans, granted each billing cycle and reset when the cycle rolls over. On Free they're a one-time grant.
- **Add-on credits** — bought as packs; they don't expire with the cycle.

Plan credits are used first, then add-on packs, oldest first. When a run would exceed your balance, Botric blocks it and offers to buy add-on credits (on an active paid plan) or to upgrade.
```
- **Why:** Free credits are a one-time grant (800). The spending order is the app's own wording. Add-ons can only be bought on an active paid plan; on Free or a trial you're only offered an upgrade.
- **Source:** app/(dashboard)/settings/plans/_components/plans-content.tsx:127-131, 310; app/(dashboard)/settings/credits/_components/credits-content.tsx:129, 297, 311; app/(dashboard)/_components/insufficient-credits-dialog.tsx:64-65, 142-176

### 5. End with next steps  — [ ] approve  [ ] reject
- **Where:** How they fit together (end of page)
- **Type:** structure
- **Before:**
````mdx
         ├── Knowledge sources ── Chat agents ── Conversations
         └── Content Brain ── Topics ── Blogs / Page fixes
```
````
- **After:**
````mdx
         ├── Knowledge sources ── Chat agents ── Conversations
         └── Content Brain ── Topics ── Blogs / Page fixes
```

## Next steps

<CardGroup cols={2}>
  <Card title="Quickstart" icon="rocket" href="/getting-started/quickstart">
    From sign-up to your first AI visibility report.
  </Card>
  <Card title="How credits work" icon="coins" href="/reference/credits">
    What every run costs and where the balance comes from.
  </Card>
</CardGroup>
````
- **Why:** The page ended on a code block with no way forward (engineer.md 5.2).
- **Source:** n/a (docs structure)
