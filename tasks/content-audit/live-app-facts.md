# Live app facts — st-app.botric.ai (checked 2026-12-21, workspace "Botricc")

Observed in the staging app in Chrome (read-only, nothing clicked that changes data). These outrank the code when they disagree.

## Sidebar (workspace)
Untitled group: Dashboard · Ask (BETA) · Brand Profile · Knowledge Source
SEARCH: Site Audit · GEO Audit · Domain Overview
VISIBILITY: AI Visibility (GEO) · Prompts · Prompt Research · Citations (New) · Competitors (New) · Analytics
CONTENT: Blog Agent · Page Agent
CUSTOMER SUPPORT: Chat Agent · Conversations
MORE: Reports · Integrations
- No "Discoverability" or "Workspace" group label. No "Get Started" item. GEO Audit IS still in the sidebar. Analytics sits under VISIBILITY.
- Credits balance shows in the top bar ("35,257 credits").

## User menu (bottom of sidebar)
Settings · Manage Admins · API & MCP (BETA) · Contact Support · Sign out

## Dashboard (/w/<id>/dashboard) — set-up workspace, no setup cards visible
- Top row: AI Mention Rate · AI Agent Visits · 7d · Share of Voice (with rank "#8 of 11") · Fixes ("Fix now") · Support · 30d (Chats / Leads / Tickets, "Open Chat Agent")
- Site profile: Domain Authority (0–100) · Backlinks · Organic Traffic · Referring Domains
- Needs Attention (alerts, e.g. "Audit overdue", "Your site has low AI visibility")
- AI Visibility (GEO) card: score 36 labelled **"Poor"**; "AI engines tested 5"; "Content gaps 16" → links to AI Visibility Overview; "Get cited by sources that skip you" → Citations; "Prompts tracked each run" → Prompts
- Site Audit card: score + category scores **Indexability · Crawl & Security · AI Crawlability · AI Readiness**; Open issues → Review
- Top AI Prompts Mentioning You (prompt types seen: Branded, Comparison, General)
- Brand Perception (Positioning clarity, "Edit Brand Profile →")

## AI Visibility (GEO) page
- Tabs: **Overview · Recommendations · Actions** (no Content Gaps tab). Content gaps surface as "content opportunities" in a banner on Overview.
- "25 prompts tested across 5 platforms": **Perplexity, ChatGPT, AI Overview, Claude, Gemini**
- Same score 36 labelled **"Needs improvement"** here → app is inconsistent with the dashboard ("Poor"). Product-owner decision.
- Buttons: Run Analysis · See Recommendations · View Priority Fixes · Report History

## Site Audit report page
- Tabs: **Overview · Technical Audit · Priority Fixes · Page Reports**
- Overview sections: Audit Overview (Audited URLs, Total issues, Critical issues) · Indexability · AI Readiness · **Crawl readiness** (View robots.txt) · Page Reports · Category Scores · Audit History
- Button: "Resync audit"

---
# Full sweep (2026-12-21, later) — every sidebar + Settings screen, read-only

## Routes (sidebar label → path under /w/<id>/)
Dashboard → dashboard · Ask → ask · Brand Profile → brand-profile · Knowledge Source → knowledge-source · Site Audit → site-audit/<site> · GEO Audit → geo-audit · Domain Overview → domain-overview · AI Visibility (GEO) → geo-agent/<site>/overview · Prompts → geo-agent/<site>/prompts · Prompt Research → playground · Citations → geo-agent/<site>/citations · Competitors → geo-agent/<site>/competitors · Analytics → analytics · Blog Agent → content-agent/blog · Page Agent → content-agent/website · Chat Agent → chat-agent · Conversations → engagements/conversations · Reports → reports · Integrations → integrations

## Ask (BETA)
Chat assistant over your workspace data. Left list "Chats" (Today / This week / Older, "Show older"). Suggested questions e.g. "How visible am I in AI search?", "Give me an overview of my data", "Which sources cite competitors but not me?", "What changed since the last run?", "How is my AI traffic trending?", "Show this week's leads", "Which pages should I fix first?". Button "Send". Costs credits per question (credit history shows "Ask Question" entries of ~7–30 credits, refunds on failure). Plan: Byte and Infinity only ("Ask AI" row in plan table).

## Brand Profile
Buttons: Business Profile Sync · Save changes. Fields: BRAND/WEBSITE NAME · WHERE ARE YOUR CUSTOMERS (country picker) · PROMPT LANGUAGE · SUMMARY · TOPICS ("Add another…") · BRAND COLORS (hex) · OTHER NAMES YOU'RE KNOWN BY. Section "Competitors" with "Add competitor".

## Knowledge Source
Heading "Knowledge Sources", button "Add Knowledge Source"; per-source card "<domain> Knowledge Base", "Knowledge Items" with "Add Item"; tabs by type e.g. "Websites"; table columns Website · Total · Synced · In Progress · Failed · Size · Status · Added · Actions.

## GEO Audit (still live)
Page "AI Readiness Score for <domain>", button "Re-run". Sections: AI Readiness · Citability · Trust stack · AI crawler access · Query intent coverage · Technical readiness · Risk flags · Top citability gains · Score breakdown.

## Domain Overview
"Look up any domain": input "Enter a domain, e.g. botric.ai", toggle "With subdomains", country picker, "Search"; recent lookups listed as chips.

## Prompts (geo-agent/<site>/prompts)
Visibility Score with tiers **Unseen · Spotted · Recognized · Trusted · Authority**. Visibility Mix: Named and cited · Named, not cited · Cited, not named · Neither (mention rate, citation rate). "Changes since <date>": Lost visibility · Gained visibility · New prompts. Filters Category / Visibility. Buttons "Add prompts", "Prompt Explorer". Table "Prompt Results": PROMPT · LATEST · SENTIMENT · COMPETITORS · SINCE LAST RUN; "Search Prompts"; "Select gaps". Help: "Reading the engine glyph".

## Prompt Research (playground)
"Discover prompts": suggested topics as chips, "Generate topics", "Add your own topic…" + Add. "Your prompts" textarea. Prompt types: **General · Comparison · Commercial · Branded** (4). "Select a topic", "Test prompts". "Past runs".

## Citations
"Showing Last 8 scans". Sections: Who the citations mention · By AI model · Sites that mention you · Your pages AI quotes · All sources (count). Filters: All · Mention you · Only competitors · No brand; "Search sites"; Type filter. Source types seen: Video · Forum & community · Your site · Competitor site · Review site · Blog & article · Other.

## Competitors
"Showing Last 8 scans". Mention rate · last 8 scans (You vs competitors); Share of voice; Head to head with filter All · Tracked · AI-found, "+ Track", "Show all N AI-found brands"; Model-by-model gap ("click any cell to compare"); "Questions you lose · N" with "Write answers". No tabs.

## Analytics
Tabs: **AI Traffic · Google Analytics · Google Search Console (New)**; "Sync"; ranges 7d/30d/60d/90d. AI Traffic: AI-driven traffic per assistant (seen: ChatGPT, Perplexity, Gemini, Claude), AI Traffic over Time, AI Traffic by Assistant, Pages receiving AI traffic (PAGE · AI TRAFFIC · ENGAGEMENT RATE · CLICKS · IMPRESSIONS), By AI assistant (VISITS · VISITORS · NEW VISITORS).

## Blog Agent (content-agent/blog)
Tabs **Overview · Ideas · Blogs**. Stats: Ideas to write · Saved topics · Ready to publish · Published. Steps: Find ideas → Write a blog → Publish it. Buttons "Read it", "I've published it", "Or write your next blog". "Have a topic in mind?" input + "Write blog"; suggestions from "Prompts you track".

## Page Agent (content-agent/website)
"Fix your pages — Pick a page and the agent drafts paste-ready fixes for its issues. **200 credits per page**." Table PAGE · SCORE · ISSUES · FIXES; per-row fix button; status like "4 issues, 4 in scope, 4 fixed, 0 omitted, 0 skipped, 0 failed" or "No fixes yet".

## Chat Agent
List "Chat Agents", "Add Chat Agent" (shows LIMIT REACHED at plan cap), per agent "View Details" / "View Analytics".
Agent page tabs: **Info & Appearance · Knowledge · Channels · FAQs · Connect · Settings**. Info & Appearance sub-sections: Basic Info · Appearance · Advanced Settings · Testing; fields Agent Name · Display Name · Welcome Message ("Add Message") · Placeholder Text · suggested questions ("Add Question"); "Save Changes"; Preview: Chatbot / Widget.
Channels (7): **Ticket System · Lead Generation · Support Form · Web Agent · Cal.com · Welcome Popup · Exit Intent** — each Enabled/Disabled + Configure.
Connect: versions **Widget (Recommended) · iframe · Modal**; "Place the script in the **<head>** of your website. It loads asynchronously…" (settles decision 6).

## Conversations (engagements/conversations)
Tabs **Logs · Tickets · Leads · Calls**; filters All Agents / All Conversations; table Agent · Messages · Tags · Last Activity · Actions ("View").

## Reports
Tabs **Monthly Reports · AI Visibility (GEO) · Site Audit**. Monthly report "<Month YYYY> report", "Download PDF", month picker. Sections: AI visibility score · Key insights · Performance by AI engine (ENGINE · MENTIONS · CITATION RATE · POSITION · SENTIMENT · VISITS SENT) · Top AI prompts · Share of voice · AI engine performance (ChatGPT, Google AI Overviews, Perplexity, Claude, Gemini) · Your most cited pages · Mentions and citations per scan · Site health · Technical SEO health · Important fixes · Google Search · Close to page one · Website traffic · Traffic channels · Visits from AI engines · Audience · Most viewed pages · Where AI visitors land · Blog performance · Most read · Botric agents · Recent activity.

## Integrations
Live: **Google Search Console**, **Google Analytics** ("N connected", "Manage"). Coming Soon: Gmail · Zoho CRM · HubSpot · WhatsApp Business · Google Calendar.

## Settings (org level, /settings/...)
Nav: Profile · Workspaces · Manage Admins · API & MCP (BETA) · Plans · Subscription · Credits · Invoices · Contact Support.
- **Profile:** Details — First name · Last name · Organization name; Discard / Save changes; **Delete account**.
- **Workspaces:** "Prompt balance — N prompts on your plan, N in use, N free. Every workspace keeps at least 30." Per-workspace allocation. Cards: status Active, site URL, created date, sites / agents / prompts counts.
- **Manage Admins:** "Invite and manage team members in your organization", "Add New Admin"; table Name · Email · Status · Actions. (No role column shown.)
- **API & MCP (BETA):** "API keys — Read-only keys for the REST API and MCP server", "Create key"; table NAME · KEY · ACCESS (e.g. "All workspaces") · CREATED · LAST USED · Actions; full key shown once. "Connect": Claude Code (MCP), Cursor (MCP), Claude Desktop (MCP), REST API (HTTP), "API reference" link; terminal command pattern `claude mcp add --transport http botric <api-host>/mcp --header "Authorization: Bearer YOUR_API_KEY"` (host differs per environment — don't hardcode the staging host).
- **Plans:** see table below; "Compare all plans"; yearly toggle (Bit save 20%, Byte save 8%, Infinity save 9%).
- **Subscription:** plan + status, PRICE, BILLING PERIOD, NEXT RENEWAL (Auto-renews); "Switch to yearly — Save up to 17%… remaining monthly balance credited", "Preview savings"; "Cancel subscription — Access continues until period ends"; Credits summary (Available / Plan / Addon packs, "Manage"); Payment Methods ("Add card", "Set default", "Remove"); Billing details ("Edit address", billing email).
- **Credits:** "Plan credits used first, then addon packs (oldest first)." Feature costs: **Site Audit 100 credits per run · GEO Agent 20 credits per prompt · Chat Agent 100 credits per 200 messages** (Page Agent 200 per page, shown on Page Agent; Ask charged per question). Buy credits (one-time addon packs): **1,000 = $10 · 2,000 = $20 · 10,000 = $100**. History table: Activity · Amount · Source · Status (Consumed / Refunded) · Balance · Date.
- **Invoices:** totals (Total spent, Invoices count, Last payment); table DATE · PLAN · INTERVAL · AMOUNT · STATUS (Paid) · INVOICE. Addon pack purchases appear as rows with no plan/interval.
- **Contact Support:** form Problem Type · Severity · Workspace · Subject · Description · Phone Number (optional) · Attachment (optional) · "Submit Ticket"; also Email Support · Phone Support; Business Hours Mon–Fri 9:00 AM – 6:00 PM EST.

## Plans table (live, /settings/plans)
| | Free | Bit | Byte | Infinity |
|---|---|---|---|---|
| Price | $0 | $15/mo | $49/mo (Best Value) | $149/mo |
| Plan credits | 800 one-time | 1,500 / cycle | 5,000 / cycle | 15,000 / cycle |
| Trial credits | — | 1,500 | 1,500 | 1,500 |
| Workspaces | 1 | 1 | 1 | 5 |
| Sites | 1 | 1 | 1 | 5 |
| Chatbots | — | 1 | 1 | 5 |
| Message history (days) | — | 60 | 90 | 120 |
| Admin seats | 1 | 1 | 2 | 5 |
| Site Audit | ✓ | ✓ | ✓ | ✓ |
| GEO Agent | ✓ | ✓ | ✓ | ✓ |
| Prompts | 5 | 10 | 20 | 125 |
| Addon prompts | — | 5 | 5 | 25 |
| Content Agent | — | ✓ | ✓ | ✓ |
| Reports & Analytics | — | ✓ | ✓ | ✓ |
| Custom Branding | — | ✓ | ✓ | ✓ |
| Video/Audio Knowledge | — | — | ✓ | ✓ |
| MCP & API access | — | — | ✓ | ✓ |
| Ask AI | — | — | ✓ | ✓ |
| Engines | ChatGPT | + AI Overview | + Perplexity | + Claude, Gemini (all 5) |
Plan names in the app: Free, Bit, Byte, Infinity (a "Custom" plan exists in code = Infinity engines).

## Resolved decisions (by what the live app shows)
1. Get Started checklist → retired; Dashboard setup deck (4 cards) — applied in group 1.
2. GEO Audit → still in the sidebar and working: keep and document it as it is.
3. Content Gaps → no tab; gaps appear as "content opportunities" on AI Visibility Overview, the dashboard ("Content gaps N"), and "Select gaps" on Prompts. Keep the page URL, rewrite it to say where gaps now show.
4. Admin role → Manage Admins shows no roles: NEEDS PRODUCT OWNER, don't invent.
5. Plans → table above.
6. Widget script → `<head>` (app text).
7. Lowest band → app inconsistent (dashboard "Poor", AI Visibility "Needs improvement"). Docs use "Needs improvement"; product team to fix the dashboard.
8. Conversations → needs a chat agent; Chatbots row is "—" on Free, so Bit and up.
9. Walkthrough call → 30 minutes.
10. New pages → yes for Ask, Domain Overview, API & MCP (they are live in the app).
