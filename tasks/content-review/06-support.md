# Content review 06 — Customer Support

Proposals only. Nothing in the docs has changed yet.

## Legend

- **[ ] approve / [ ] reject** — tick one per change. Approved changes get applied as find-and-replace: each **Before** block is copied word for word from the current `.mdx` and appears only once in its file.
- **Type** — accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **NEEDS PRODUCT OWNER** — the live app and the code can't settle this, so the **After** keeps the current text (or the disputed clause). Approving means "ask the product owner".
- **Source** — `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `CA/` = `app/(dashboard)/w/[workspaceId]/chat-agent/`, `CAD/` = `CA/[chatbotId]/_components/`, `ENG/` = `app/(dashboard)/w/[workspaceId]/engagements/`, `DASH/` = `app/(dashboard)/w/[workspaceId]/dashboard/_components/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). The live app overrides the code if they disagree.

## Summary

- [ ] **57 changes** across 6 pages
  - support/chat-agent/overview.mdx: 7
  - support/chat-agent/build.mdx: 13
  - support/chat-agent/channels.mdx: 9
  - support/chat-agent/deploy.mdx: 14
  - support/chat-agent/analytics.mdx: 7
  - support/conversations.mdx: 7
- [ ] **Biggest fixes:** ticket statuses (Resolved and Addressed don't exist), call statuses (no Tentative, Addressed was missing), Logs tags (5, not 3), agent analytics metrics (Avg response time and Customer satisfaction don't exist), the Welcome Popup channel (live, undocumented), Agent Name and Display Name described the wrong way round, widget script placement (`<head>`, resolved decision 6), and Conversations plan availability (Bit and up, resolved decision 8).
- [ ] **4 tagged NEEDS PRODUCT OWNER**: build #7 (brand colour pre-fill clause), channels #9 (WhatsApp/Slack/Telegram), deploy #6 (`allow="microphone"`), deploy #11 (third-party platform menu paths).

---

## support/chat-agent/overview.mdx

### 1. Short sidebar label and a fuller description  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** structure
- **Before:**
```mdx
title: Chat Agent overview
description: An AI assistant on your website, trained on your own content.
```
- **After:**
```mdx
title: Chat Agent overview
sidebarTitle: Overview
description: An AI assistant for your website that answers from your own content and captures leads, tickets and bookings.
```
- **Why:** The sidebar group already says Chat Agent, so "Overview" is enough there. The old description was under the 70-character minimum and left out what the agent does.
- **Source:** n/a (engineer.md 2.2)

### 2. Real stat labels and card actions on the agent list  — [ ] approve  [ ] reject
- **Where:** The agent list
- **Type:** accuracy
- **Before:**
```mdx
The Chat Agent page lists every agent in the workspace, with **Total agents**, **Total messages** and each agent's status. From here you create a new agent or open an existing one.
```
- **After:**
```mdx
The **Chat Agents** page lists every agent in the workspace. Three counts sit at the top: **Total Agents**, **Linked Agents** (agents with at least one knowledge source connected) and **Total Messages**. Each agent card shows **Active** or **Disabled**. Choose **View Details** to open the agent, or **View Analytics** to see its [analytics](/support/chat-agent/analytics).
```
- **Why:** There are three stats, not two, and the labels are capitalised. The page never said how to open an agent or its analytics.
- **Source:** CA/_components/chat-agent-client.tsx:461, 521-522, 548, 582-585, 620, 655-668; live app (Chat Agent)

### 3. Creation flow with Purpose, real buttons and automatic knowledge link  — [ ] approve  [ ] reject
- **Where:** Building one
- **Type:** missing
- **Before:**
```mdx
  <Step title="Create the agent">
    Name it and open its detail page.
  </Step>
  <Step title="Configure it">
    Six tabs: **Info & Appearance**, **Knowledge**, **Channels**, **FAQs**, **Connect** and **Settings**.
  </Step>
  <Step title="Test it">
    Use the preview to ask real questions before anyone else does.
  </Step>
  <Step title="Deploy">
    Copy one script tag onto your site.
  </Step>
```
- **After:**
```mdx
  <Step title="Create the agent">
    Choose **Add Chat Agent**, enter a **Name** and pick a **Purpose**: Customer Support, FAQ & Help, Lead Generation, Sales Assistant, Onboarding, Internal Help Desk or Custom. Choose **Create & Configure**. Botric connects all of the workspace's knowledge sources to the new agent and opens its page.
  </Step>
  <Step title="Configure it">
    Six tabs: **Info & Appearance**, **Knowledge**, **Channels**, **FAQs**, **Connect** and **Settings**.
  </Step>
  <Step title="Test it">
    On **Info & Appearance → Testing**, open the preview link and ask real questions before anyone else does.
  </Step>
  <Step title="Deploy">
    Copy the snippet from the **Connect** tab onto your site.
  </Step>
```
- **Why:** The page left out the Purpose field, the button labels and the fact that all sources are attached automatically. The side preview is a static mock-up; only the Testing link gives a real conversation. Connect offers three snippets, not just one script tag.
- **Source:** CA/_components/chat-agent-client.tsx:52-58, 199-228, 249-306, 646, 718; CAD/info-appearance-tab.tsx:509-522, 728-794; live app (Chat Agent)

### 4. Tab table: seven channels, accurate Settings row, and a docs-page column  — [ ] approve  [ ] reject
- **Where:** The six tabs
- **Type:** accuracy
- **Before:**
```mdx
| Tab | What it covers |
| --- | --- |
| **Info & Appearance** | Details and look — name, messages, colours, widget mode |
| **Knowledge** | Which knowledge sources the agent uses |
| **Channels** | Tools the agent can offer — tickets, leads, bookings, web search |
| **FAQs** | Auto-generated question and answer pairs |
| **Connect** | Deployment snippets |
| **Settings** | Behaviour, enable/disable and deletion |

[Build & customize](/support/chat-agent/build) covers the first two and the last; [Channels](/support/chat-agent/channels) and [Deploy](/support/chat-agent/deploy) have their own pages.
```
- **After:**
```mdx
| Tab | What it covers | Docs page |
| --- | --- | --- |
| **Info & Appearance** | Names, messages, icons, widget mode, colours, allowed domains and a preview link | [Build & customise](/support/chat-agent/build) |
| **Knowledge** | Which knowledge sources the agent uses | [Build & customise](/support/chat-agent/build) |
| **Channels** | Tools the agent can offer — tickets, leads, support forms, web search, bookings, a welcome popup and exit intent | [Channels](/support/chat-agent/channels) |
| **FAQs** | Question and answer pairs generated from your knowledge, plus your own | [Build & customise](/support/chat-agent/build) |
| **Connect** | Embed snippets for the widget, iframe and modal | [Deploy](/support/chat-agent/deploy) |
| **Settings** | Turn the agent off or on, and delete it | [Build & customise](/support/chat-agent/build) |
```
- **Why:** There are seven channels, not four. The Settings tab has no behaviour settings. The old sentence said the build page covers "the first two and the last", which left out FAQs; a column maps each tab to its page instead. British "customise" matches the build page's new title.
- **Source:** CAD/channels-tab.tsx:40-90; CAD/settings-tab.tsx:60-104; CAD/faqs-tab.tsx:376-388; CAD/connect-tab.tsx:110-130; live app (Chat Agent: tabs, 7 channels)

### 5. Leads also come from your own site form  — [ ] approve  [ ] reject
- **Where:** What the agent produces
- **Type:** accuracy
- **Before:**
```mdx
| Contact details it captured | Leads |
```
- **After:**
```mdx
| Contact details it captured, plus Support Form submissions from your own site | Leads |
```
- **Why:** The Support Form channel sends website form submissions to Leads with the source Website.
- **Source:** CAD/support-form-dialog.tsx:188-192; ENG/leads/_components/lead-constants.ts:13-19

### 6. Plan limits, message history and credit cost  — [ ] approve  [ ] reject
- **Where:** Plan requirements
- **Type:** accuracy
- **Before:**
```mdx
Chat agents need a plan that grants at least one chatbot. On the Free plan the sidebar item shows an **Upgrade** badge. Your plan also sets how many agents you can have, how long message history is retained, and whether you can remove Botric branding.
```
- **After:**
```mdx
Chat agents need a paid plan. Free includes none, so on Free the **Chat Agent** item in the sidebar shows an **Upgrade** badge.

| | Bit | Byte | Infinity |
| --- | --- | --- | --- |
| Chat agents | 1 | 1 | 5 |
| Message history | 60 days | 90 days | 120 days |

The agent limit counts agents across all your workspaces. When you reach it, **Add Chat Agent** shows **Upgrade**, or **Limit reached** if no higher plan is available.

Chat agent messages use credits: 100 credits for every 200 messages. See [How credits work](/reference/credits).
```
- **Why:** Gives the real numbers from the live plan table and the credit cost from Settings → Credits. The badge depends on the plan granting zero chatbots, not on Free by name. The branding clause is dropped: every plan that includes a chat agent also includes Custom Branding.
- **Source:** live app (Plans table: Chatbots, Message history, Custom Branding; Credits: "Chat Agent 100 credits per 200 messages"; Chat Agent: LIMIT REACHED); app/(dashboard)/layout.tsx:398-400; CA/_components/chat-agent-client.tsx:575-580, 641-647; packages/ui/src/components/upgrade-button.tsx:31, 87

### 7. British spelling on the Next steps card  — [ ] approve  [ ] reject
- **Where:** Next steps
- **Type:** consistency
- **Before:**
```mdx
  <Card title="Build & customize" icon="palette" href="/support/chat-agent/build">
    Name, messages, appearance and behaviour.
```
- **After:**
```mdx
  <Card title="Build & customise" icon="palette" href="/support/chat-agent/build">
    Names, messages, appearance, knowledge and FAQs.
```
- **Why:** Matches the build page's new title. That page covers knowledge and FAQs too; it has no "behaviour" settings.
- **Source:** n/a (style); CAD/settings-tab.tsx:60-104

---

## support/chat-agent/build.mdx

### 1. Clearer title, British spelling, fuller description  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** consistency
- **Before:**
```mdx
title: Build & customize
description: Name your agent, write its messages, theme it to your brand, and connect its knowledge.
```
- **After:**
```mdx
title: Build and customise a chat agent
sidebarTitle: Build & customise
description: Name your agent, write its messages, theme it to your brand, connect its knowledge, manage its FAQs, and switch it off or delete it.
```
- **Why:** "Build & customize" means little in a browser tab or search result. The docs use British spelling. The description now covers the FAQs and Settings sections too.
- **Source:** n/a (engineer.md 2.2; expert.md build #1)

### 2. Intro: the preview belongs to Info & Appearance  — [ ] approve  [ ] reject
- **Where:** Intro
- **Type:** clarity
- **Before:**
```mdx
Everything on an agent's **Info & Appearance**, **Knowledge**, **FAQs** and **Settings** tabs. A live preview sits beside the form so you can see changes before saving.
```
- **After:**
```mdx
This page covers an agent's **Info & Appearance**, **Knowledge**, **FAQs** and **Settings** tabs. On Info & Appearance, a preview sits beside the form so you can see changes before you save.
```
- **Why:** The first sentence had no verb. The preview only appears on the Info & Appearance tab.
- **Source:** CAD/info-appearance-tab.tsx:1741-1755

### 3. Sub-tabs, Save Changes, and Agent Name / Display Name the right way round  — [ ] approve  [ ] reject
- **Where:** Info & Appearance → Identity
- **Type:** accuracy
- **Before:**
```mdx
## Info & Appearance

### Identity

| Field | Purpose |
| --- | --- |
| **Agent name** | Internal name in your agent list |
| **Display name** | What visitors see in the chat header |
| **Agent icon** | The avatar in the conversation |
```
- **After:**
```mdx
## Info & Appearance

This tab has four sub-tabs:

- **Basic Info** — names and messages.
- **Appearance** — the agent icon, the widget mode, and the widget icon or modal button.
- **Advanced Settings** — theme, colours, allowed domains and branding.
- **Testing** — a preview link.

One **Save Changes** button covers all four. Until you choose it, the tab shows **You have unsaved changes**.

### Identity

On **Basic Info**:

| Field | Purpose |
| --- | --- |
| **Agent Name** | The name in the chat header and in your agent list |
| **Display Name** | The name the agent uses when it talks to your visitors |
```
- **Why:** The two name descriptions were the wrong way round. Without the sub-tab names, readers can't find the fields. The Save step was missing. Agent Icon moves to the Appearance section (change 6) because that's the sub-tab it's on.
- **Source:** CAD/info-appearance-tab.tsx:798-802, 1043-1047, 1084-1107, 1730-1735, 1744-1745; live app (Info & Appearance sub-sections)

### 4. Exact labels and limits for the conversation fields  — [ ] approve  [ ] reject
- **Where:** Info & Appearance → Conversation
- **Type:** missing
- **Before:**
```mdx
| **Welcome message** | The greeting that opens every conversation |
| **Initial messages** | Additional opening messages |
| **Placeholder text** | Hint text in the input box |
| **Suggested questions** | Clickable prompts that give visitors somewhere to start |
```
- **After:**
```mdx
| **Welcome Message** | The first message visitors see when they open the chat. Up to 500 characters |
| **Initial Messages** | Up to three more greetings shown after the welcome message. Add them with **Add Message** |
| **Placeholder Text** | Hint text in the chat input box |
| **Suggested Questions** | Up to four quick-reply buttons that give visitors somewhere to start. Add them with **Add Question** |
```
- **Why:** The app enforces these limits and uses these labels.
- **Source:** CAD/info-appearance-tab.tsx:66, 1123-1136, 1147-1190, 1199-1204, 1217-1260

### 5. Tip matches the four-question limit  — [ ] approve  [ ] reject
- **Where:** Info & Appearance → Tip
- **Type:** accuracy
- **Before:**
```mdx
  Suggested questions are the highest-leverage field on this tab. Three good ones raise engagement more than any styling change — use the top questions from your [Conversations logs](/support/conversations).
```
- **After:**
```mdx
  Suggested questions are the most useful field on this tab. Fill all four with the questions visitors ask most. Find them in **Most Asked Questions** on the agent's [analytics](/support/chat-agent/analytics), or in your [Conversations](/support/conversations) logs.
```
- **Why:** You can add four, not three. The engagement claim had no source. Most Asked Questions is the quickest place to find the top questions.
- **Source:** CAD/info-appearance-tab.tsx:1219, 1250; DASH/most-asked-questions.tsx:43

### 6. Appearance: Floating Widget or Modal Button (no iframe mode)  — [ ] approve  [ ] reject
- **Where:** Info & Appearance → Widget mode
- **Type:** accuracy
- **Before:**
```mdx
### Widget mode

Three ways to present the agent:

| Mode | Behaviour |
| --- | --- |
| **Widget** | Floating chat button on every page, opens when clicked |
| **iframe** | Always-open assistant embedded directly on a page |
| **Modal** | Opens in a larger window when your own button is clicked |

In modal mode you also set the **button label** (default *Ask AI*) and its colours.
```
- **After:**
```mdx
### Appearance

On **Appearance**:

- **Agent Icon** — the avatar in the chat header and beside the agent's messages. JPG, PNG, WEBP or SVG, up to 1 MB.
- **Widget Mode** — how the agent appears on your site:
  - **Floating Widget** — a chat button that opens the chat when clicked. Set its **Widget Icon** (same file types and size).
  - **Modal Button** — a button on your page opens the chat in a larger window. Set the **Button Label** (default *Ask AI*) and **Button Colors**.

The always-open iframe isn't a widget mode. You choose it on the [Connect tab](/support/chat-agent/deploy#iframe) when you deploy.
```
- **Why:** This setting has only two options; the iframe is a deploy option on Connect. Agent Icon sits on this sub-tab.
- **Source:** CAD/info-appearance-tab.tsx:78, 1267-1476

### 7. Theming: exact labels, real colour list, branding toggle  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (pre-fill clause)
- **Where:** Info & Appearance → Theming
- **Type:** accuracy
- **Before:**
```mdx
### Theming

- **Brand colour** — the primary accent, pre-filled from your [brand profile](/workspace/brand-profile).
- **Theme mode** — light or dark.
- **Widget colours** — header, body, footer, background, user bubble, bot bubble, input box, send button and widget icon, each individually adjustable.
- **Show branding** — hide the Botric badge on plans that allow custom branding.
```
- **After:**
```mdx
### Theming

On **Advanced Settings**:

- **Theme Mode** — **Light** or **Dark**. Sets the widget's default colour scheme.
- **Brand Color** — the primary accent across the widget, pre-filled from your [brand profile](/workspace/brand-profile).
- **Widget Colors** — a background and a text colour for the header, body, bot bubble, user bubble, input box and footer, plus a background colour for the send button.
- **Show Branding** — show or hide the *Powered by Botric* badge in the widget footer.
```
- **Why:** There's no separate "background" row, and the widget icon is an image upload, not a colour. The branding toggle has no plan gate in the app, and every plan with a chat agent includes Custom Branding. **NEEDS PRODUCT OWNER:** the "pre-filled from your brand profile" clause is kept as it is. The frontend falls back to #2662D9 and never reads the brand profile, but the backend might set it when the agent is created. Ask the product owner and delete the clause if it isn't true.
- **Source:** CAD/info-appearance-tab.tsx:106-124, 200, 303-322, 1479-1720; live app (Plans: Custom Branding)

### 8. Allowed Domains: your site is allowed by default  — [ ] approve  [ ] reject
- **Where:** Info & Appearance → Allowed domains
- **Type:** missing
- **Before:**
```mdx
Restrict where the widget will run. Only the domains you list can embed this agent — worth setting before you go live so nobody else can load your agent on their site.
```
- **After:**
```mdx
Also on **Advanced Settings**, **Allowed Domains** restricts where the widget will load. Your workspace's website is always allowed and is marked *Allowed by default*. Use **Add Domain** for any other domain, such as a staging site. Set this before you go live so nobody else can load your agent on their site.
```
- **Why:** The app shows the project URL as allowed by default, which the docs never mentioned. It also says which sub-tab the setting is on.
- **Source:** CAD/info-appearance-tab.tsx:1644-1701

### 9. Knowledge: connect switch, real badges, all seven banners  — [ ] approve  [ ] reject
- **Where:** Knowledge
- **Type:** accuracy
- **Before:**
```mdx
Choose which of the workspace's [knowledge sources](/workspace/knowledge-source) this agent reads. Source types are grouped as **Websites**, **Files**, **FAQ**, **Text** and **Audio/Video**.

Banners tell you when something is wrong:

- **Knowledge sources are empty** — nothing to answer from.
- **Training underway** — indexing in progress.
- **Some items failed to train** — retry those items.
```
- **After:**
```mdx
Choose which of the workspace's [knowledge sources](/workspace/knowledge-source) this agent reads. A new agent starts with every source connected. Each source has a switch: on shows **Connected**, off shows **Connect**. Each source also shows counts of what it holds, such as **Websites**, **File**, **Audio/Video**, **FAQ** and **Document**. To add a source, choose **Add New Sources**.

A banner above the agent's tabs tells you when something needs attention:

| Banner | What it means |
| --- | --- |
| **No knowledge sources connected** | The agent has nothing to answer from. Choose **Add Sources** |
| **Knowledge sources are empty** | The connected sources have no content yet. Choose **Manage Sources** |
| **Training underway** | Your sources are still being processed. The agent can't answer until training finishes |
| **Knowledge source training failed** | No item trained. Re-train or replace your sources with **Manage Sources** |
| **Generating FAQs** | Training is done and FAQs are being written, usually in 30–60 seconds |
| **FAQ generation failed** | FAQs couldn't be generated. Choose **Retry** |
| **Some knowledge source items failed to train** | Failed items are skipped and the agent answers from the rest. Choose **Manage Sources** to fix them |
```
- **Why:** The type labels were wrong ("Files", "Text") and the page never said how to connect a source. There are seven banners with these exact titles. There's no per-item retry.
- **Source:** CAD/knowledge-tab.tsx:29-33, 57-83, 138-143, 186-194; CAD/knowledge-status-banner.tsx:83-173; CA/_components/chat-agent-client.tsx:199-218

### 10. FAQs: counts, manual FAQs, on/off switch and what Regenerate does  — [ ] approve  [ ] reject
- **Where:** FAQs
- **Type:** accuracy
- **Before:**
```mdx
Once training finishes, Botric generates FAQs from your knowledge sources — usually within 30–60 seconds. The tab shows **Total FAQs** and marks each as **AI generated**.

You can edit, delete or **regenerate** the set. If generation fails, the tab offers a retry.
```
- **After:**
```mdx
Once training finishes, Botric generates FAQs from your knowledge sources, usually within 30–60 seconds. If none have been generated yet, choose **Generate FAQs**. Counts at the top show **Total FAQs**, **Active** and **AI Generated**.

Each FAQ is tagged **AI Generated** or **Manual**. Use its switch to turn it on or off, or edit or delete it.

- **Add New FAQ** — write your own question and answer.
- **Regenerate FAQs** — replaces every AI-generated FAQ with a new set. FAQs you added yourself are kept.
- **Retry Generation** — shows if generation fails.
```
- **Why:** Manual FAQs, the on/off switch and how Regenerate treats your own FAQs weren't documented.
- **Source:** CAD/faqs-tab.tsx:34-36, 81-102, 344-356, 376-388, 397, 492-498

### 11. Settings: exact labels and a Warning on delete  — [ ] approve  [ ] reject
- **Where:** Settings
- **Type:** accuracy
- **Before:**
```mdx
- **Disable chatbot** — take the agent offline without deleting it. The embed stays in place and stops responding.
- **Danger zone** — **Delete this chat agent**. Permanent, and it takes the agent's data with it.
```
- **After:**
```mdx
- **Disable Chatbot** — switch the agent off without deleting it. While it's off, it isn't visible on any of your websites. Switch it back on at any time.
- **Danger Zone** — **Delete Agent** removes the agent for good.

<Warning>
  Deleting an agent also deletes all its conversation history, and it can't be undone. If you only need the agent offline, use **Disable Chatbot** instead.
</Warning>
```
- **Why:** Uses the app's labels and the app's own description of what disabling does. Workspace and site deletion get a Warning, so agent deletion should too.
- **Source:** CAD/settings-tab.tsx:60-115 (dialog text at :110); engineer.md 3.3

### 12. Preview is a mock-up; testing happens on the Testing sub-tab  — [ ] approve  [ ] reject
- **Where:** Preview and testing
- **Type:** accuracy
- **Before:**
```mdx
The preview panel renders the chat interface and the website appearance (widget or modal) as you edit. **Open preview** launches a full-page version, and **Copy preview URL** gives you a link to share with a colleague before you deploy.
```
- **After:**
```mdx
The **Preview** panel beside the form updates as you edit. **Chatbot** shows the chat interface and the second view shows how the widget or modal looks on a website. It's a picture of the agent, so you can't chat with it.

To have a real conversation, open the **Testing** sub-tab. It shows a preview URL with two buttons: **Open preview** opens the agent in a new browser tab, and **Copy preview URL** copies the link so you can share it with a colleague before you deploy.
```
- **Why:** Both buttons are icon-only and sit on the Testing sub-tab, not in the preview panel. The side preview is static.
- **Source:** CAD/info-appearance-tab.tsx:509-522, 666-693, 728-794; live app (Preview: Chatbot / Widget)

### 13. Channels card lists all seven  — [ ] approve  [ ] reject
- **Where:** Next steps
- **Type:** accuracy
- **Before:**
```mdx
    Tickets, leads, bookings, web search and exit intent.
```
- **After:**
```mdx
    Tickets, leads, support forms, web search, bookings, a welcome popup and exit intent.
```
- **Why:** Support Form and Welcome Popup were missing.
- **Source:** CAD/channels-tab.tsx:40-90; live app (7 channels)

---

## support/chat-agent/channels.mdx

### 1. Specific title, short sidebar label, all seven channels  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
title: Channels
description: The tools your chat agent can offer — tickets, leads, support forms, web search, bookings and exit intent.
```
- **After:**
```mdx
title: Chat agent channels
sidebarTitle: Channels
description: The seven tools your chat agent can offer — tickets, leads, support forms, web search, bookings, a welcome popup and exit intent.
```
- **Why:** "Channels" alone means nothing in a browser tab or search result. Welcome Popup was missing.
- **Source:** CAD/channels-tab.tsx:40-90; engineer.md 2.2

### 2. Card controls and badges, with exact labels  — [ ] approve  [ ] reject
- **Where:** Intro
- **Type:** accuracy
- **Before:**
```mdx
Channels turn the agent from something that answers questions into something that does work. Each is toggled on independently and configured in place; the tab header shows how many are active.
```
- **After:**
```mdx
Channels turn the agent from something that answers questions into something that does work. The **Channels** tab has seven, each on its own card. Every card has an on/off switch and a **Configure** button. A card shows **Configured** once it's set up and **Active** while it's switched on. The header shows how many are active.

If you switch on a channel that isn't set up yet, its settings open first so you can configure it.
```
- **Why:** Uses the app's labels and explains what happens on first enable.
- **Source:** CAD/channel-card.tsx:52-86; CAD/channels-tab.tsx:189-197, 241-243

### 3. Ticket System sets a trigger phrase, not a label  — [ ] approve  [ ] reject
- **Where:** Ticket System
- **Type:** accuracy
- **Before:**
```mdx
Lets visitors create support tickets directly through the chat agent. Set the label the agent uses when offering it.
```
- **After:**
```mdx
Lets visitors create support tickets directly through the chat agent. Set a **Trigger Phrase**: the phrase that starts the ticket flow, for example *I want to create a support ticket*. Use words your visitors would say, and keep it specific to tickets.
```
- **Why:** The only field is a trigger phrase. The advice comes from the app's own tips.
- **Source:** CAD/ticket-dialog.tsx:45-69

### 4. Lead Generation: field limit, defaults and exact type labels  — [ ] approve  [ ] reject
- **Where:** Lead Generation
- **Type:** missing
- **Before:**
```mdx
Captures visitor information with a customizable form during the conversation. Build the form from fields of type **text**, **email**, **phone**, **number** or **text area**, each optionally required.
```
- **After:**
```mdx
Captures visitor information with a form during the conversation. Build the form from up to eight fields. Each field has a type (**Text**, **Email**, **Phone**, **Number** or **Text Area**) and can be required. Quick-add buttons add **Name**, **Email** and **Phone**. A new form starts with **Name** and **Email**, both required.
```
- **Why:** Adds the 8-field limit and the defaults, and uses the app's labels. Also drops US "customizable".
- **Source:** CAD/leads-dialog.tsx:46, 52-69, 162-176

### 5. Support Form: how to connect your site's form  — [ ] approve  [ ] reject
- **Where:** Support Form
- **Type:** missing
- **Before:**
```mdx
Receives support form submissions from your own website as leads. Same field types as Lead Generation. Use this when you already have a form on your site and want its submissions to arrive alongside everything else.
```
- **After:**
```mdx
Receives support form submissions from your own website as leads. Use it when you already have a form on your site and want its submissions to arrive alongside everything else.

Set up the fields: up to eight, with the same types as Lead Generation. A new form starts with **Name**, **Email** and **Message**, all required. The dialog's **API Documentation** panel gives the **Webhook Endpoint**, the headers, the request body schema and an example body. Hand these to whoever maintains your site's form so it sends submissions to Botric.

Each submission lands in the **Leads** tab of [Conversations](/support/conversations) with the source **Website**, and your organisation owner gets an email with the submitted fields.
```
- **Why:** Without the endpoint details, readers can't connect their form. The source tag and the owner email are stated in the dialog.
- **Source:** CAD/support-form-dialog.tsx:50-71, 188-192, 338-446

### 6. Web Agent: exact label and the empty-list behaviour  — [ ] approve  [ ] reject
- **Where:** Web Agent
- **Type:** accuracy
- **Before:**
```mdx
Allows the agent to search specific websites, or the internet, for answers it can't find in your knowledge sources. Configure the URLs it's allowed to consult.
```
- **After:**
```mdx
Allows the agent to search specific websites, or the internet, for answers it can't find in your knowledge sources. List the **Allowed Websites** it can search, or leave the list empty to let it search the whole internet.
```
- **Why:** Uses the exact label and documents what an empty list does.
- **Source:** CAD/web-agent-dialog.tsx:70-90

### 7. Cal.com takes one Event URL  — [ ] approve  [ ] reject
- **Where:** Cal.com
- **Type:** accuracy
- **Before:**
```mdx
Enables visitors to book meetings directly through the chat interface. Configure your Cal.com username, meeting type and event URL.
```
- **After:**
```mdx
Enables visitors to book meetings directly through the chat interface. Paste your Cal.com **Event URL**, for example `https://cal.com/yourname/30min`. Botric reads your username and event type from it.
```
- **Why:** There's one input, not three.
- **Source:** CAD/calcom-dialog.tsx:26-32, 56-100

### 8. Add the Welcome Popup channel; exact Exit Intent labels and ranges  — [ ] approve  [ ] reject
- **Where:** Exit Intent (new Welcome Popup section added before it)
- **Type:** missing
- **Before:**
```mdx
## Exit Intent

Shows a targeted popup when a visitor is about to leave the page. Configure:

| Setting | Purpose |
| --- | --- |
| **Message** | Title and subtitle of the popup |
| **Action** | Either a **form** (your own fields) or **buttons** (label plus URL) |
| **Max triggers** | How many times one visitor can see it |
| **Trigger delay** | How long after page load it can fire |
| **Time threshold** | Minimum time on page before it's eligible |
| **Edge threshold** | How close to the edge of the viewport the cursor must get |
```
- **After:**
```mdx
## Welcome Popup

Greets visitors beside the chat launcher with a short message and an optional call to action. Configure:

| Setting | Purpose |
| --- | --- |
| **Title** | The headline, up to 80 characters. Required |
| **Body** | An optional line under the title, up to 140 characters |
| **Show agent avatar and name** | Uses the icon and name from Info & Appearance |
| **Action** | **Message only** (the whole popup opens the chat) or **Buttons** (up to three) |
| **Show after** | Seconds after page load before it appears, 0–60 |
| **Frequency** | **Every page load**, **Once per session** or **Once per visitor** |
| **Show on mobile** | Turn off to hide the popup on screens under 640 px wide. The chat launcher stays |

Each button has a label (up to 40 characters) and an action: **Opens the chat**, **Opens a link** or **Sends as a message**. Lay buttons out as **Stacked** or **Chips**.

## Exit Intent

Shows a targeted popup when a visitor is about to leave the page. Configure:

| Setting | Purpose |
| --- | --- |
| **Message** | **Title** and **Subtitle** of the popup |
| **Action Type** | Either **Form** (your own fields: text, email, phone or number) or **Buttons** (label plus URL) |
| **Max Triggers** | How many times one visitor can see it, 1–10 |
| **Trigger Delay** | How long after page load it can fire, 1–60 seconds |
| **Time Threshold** | Minimum time on page before it's eligible, 5–300 seconds |
| **Edge Threshold** | How close to the edge of the window the cursor must get, 10–200 px |
```
- **Why:** Welcome Popup is live in the app and wasn't documented. Exit Intent now uses the exact labels and the ranges the app enforces; its forms take four field types, not the five Lead Generation offers.
- **Source:** CAD/channels-tab.tsx:76-90; CAD/welcome-popup-config.ts:12-32; CAD/welcome-popup-dialog.tsx:163-170, 238-468; CAD/exit-intent-dialog.tsx:130-135, 216-263, 429-494; live app (Channels: Welcome Popup)

### 9. Planned channels  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** In development
- **Type:** consistency
- **Before:**
```mdx
WhatsApp, Slack and Telegram channels are planned and not yet available.
```
- **After:**
```mdx
WhatsApp, Slack and Telegram channels are planned and not yet available.
```
- **Why:** These three are commented out in the code and don't appear on the Channels tab, so the docs are announcing a roadmap. (Integrations lists WhatsApp Business as Coming Soon, but that's a different page.) Ask the product owner whether to keep this section or delete it.
- **Source:** CAD/channels-tab.tsx:91-114; live app (Channels: 7 cards; Integrations: Coming Soon)

---

## support/chat-agent/deploy.mdx

### 1. Specific title, short sidebar label, accurate description  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
title: Deploy
description: Put your chat agent on your website with a single script tag.
```
- **After:**
```mdx
title: Deploy your chat agent
sidebarTitle: Deploy
description: Put your chat agent on your website as a floating widget, an always-open iframe, or a modal opened by your own button.
```
- **Why:** "Deploy" alone means nothing in a browser tab. The iframe has no script tag and the modal needs two pieces, so "a single script tag" was only true for the widget.
- **Source:** CAD/connect-tab.tsx:110-159; engineer.md 2.2

### 2. Copy the snippet from Connect; the examples are shapes only  — [ ] approve  [ ] reject
- **Where:** Intro
- **Type:** clarity
- **Before:**
```mdx
The **Connect** tab holds the deployment snippets. Pick the version that matches how you want the agent to appear, copy the code, and paste it into your site.
```
- **After:**
```mdx
The **Connect** tab holds the deployment snippets. Under **Available Versions**, pick how you want the agent to appear, copy the code with its copy button, and paste it into your site.

<Note>
  Always copy your snippet from the Connect tab. It already contains your agent's ID and the right script address. The examples on this page show the shape only, with `YOUR_CHATBOT_ID` standing in for your own ID.
</Note>
```
- **Why:** The script and iframe addresses come from environment settings, so the tab is the only reliable source. The examples below keep the app's default production addresses.
- **Source:** CAD/connect-tab.tsx:22-23, 67-85, 139-159, 176

### 3. Version cards link to their sections  — [ ] approve  [ ] reject
- **Where:** Choose a version
- **Type:** structure
- **Before:**
```mdx
  <Card title="Widget" icon="comment">
    **Recommended.** Floating chat button on every page, opens when clicked.
  </Card>
  <Card title="iframe" icon="display">
    Always-open assistant embedded directly on a page.
  </Card>
  <Card title="Modal" icon="arrow-pointer">
    Opens in a larger window when your own button is clicked.
  </Card>
```
- **After:**
```mdx
  <Card title="Widget" icon="comment" href="#widget">
    **Recommended.** Floating chat button on every page, opens when clicked.
  </Card>
  <Card title="iframe" icon="display" href="#iframe">
    Always-open assistant embedded directly on a page.
  </Card>
  <Card title="Modal" icon="arrow-pointer" href="#modal">
    Opens in a larger window when your own button is clicked.
  </Card>
```
- **Why:** The cards look like links but go nowhere. The three sections sit just below them.
- **Source:** n/a (engineer.md 3.8); card text matches CAD/connect-tab.tsx:110-130

### 4. Widget script goes in the `<head>`  — [ ] approve  [ ] reject
- **Where:** Widget
- **Type:** accuracy
- **Before:**
```mdx
Paste this once, anywhere in your HTML — before `</body>` is conventional. It loads asynchronously and won't block your page.
```
- **After:**
```mdx
Paste this once into the `<head>` of your site. It loads asynchronously, so it won't slow your page down.
```
- **Why:** The Connect tab says to place the script in the `<head>`. This was resolved decision 6.
- **Source:** CAD/connect-tab.tsx:231-238; live app (Connect; Resolved decision 6)

### 5. Where the iframe works best  — [ ] approve  [ ] reject
- **Where:** iframe
- **Type:** clarity
- **Before:**
```mdx
Embeds the assistant inline, always open. Use it on a dedicated support or help page.
```
- **After:**
```mdx
Embeds the assistant inline, always open. Paste it where you want the assistant to appear, such as a dedicated agent page, a support page or a landing page. You can change its width, height and look with CSS.
```
- **Why:** Matches the app's placement step and its "Best uses" list.
- **Source:** CAD/connect-tab.tsx:262-282

### 6. Microphone attribute  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** iframe → Note
- **Type:** accuracy
- **Before:**
```mdx
  The `allow="microphone"` attribute enables voice input. Drop it if you don't want the agent requesting microphone access.
```
- **After:**
```mdx
  The `allow="microphone"` attribute enables voice input. Drop it if you don't want the agent requesting microphone access.
```
- **Why:** The attribute is in the app's snippet and the preview shows a mic icon, but whether the embed does voice input happens in the external widget code, which isn't in this repo. Ask the product owner to confirm.
- **Source:** CAD/connect-tab.tsx:145-150; CAD/info-appearance-tab.tsx:520

### 7. Modal: app order, placement and the matching id  — [ ] approve  [ ] reject
- **Where:** Modal
- **Type:** accuracy
- **Before:**
````mdx
## Modal

Two pieces. Add the container where your trigger button should sit:

```html
<div id="chat-agent"></div>
```

Then load the script with the container id:

```html
<script
  src="https://widget.botric.ai/"
  data-bot-id="YOUR_CHATBOT_ID"
  data-container-id="chat-agent"
  async>
</script>
```
````
- **After:**
````mdx
## Modal

The modal needs two pieces: a script and a container for the button. The script's `data-container-id` must match the container's `id`.

First, add the script. Put it in the `<head>` to use the modal across your site, or in the `<body>` of a single page:

```html
<script
  src="https://widget.botric.ai/"
  data-bot-id="YOUR_CHATBOT_ID"
  data-container-id="chat-agent"
  async>
</script>
```

Then add the container exactly where you want the button to show:

```html
<div id="chat-agent"></div>
```

Set the button's label and colours on **Info & Appearance → Appearance**, under **Modal Button**.
````
- **Why:** Follows the app's step order and placement advice, and states the id-matching rule the app highlights. The snippet shape and default address are unchanged from the code.
- **Source:** CAD/connect-tab.tsx:152-159, 305-373; CAD/info-appearance-tab.tsx:1420-1473

### 8. How to tell knowledge is trained  — [ ] approve  [ ] reject
- **Where:** Before you go live → Confirm knowledge is trained
- **Type:** accuracy
- **Before:**
```mdx
    The Knowledge tab should show no failed or pending items.
```
- **After:**
```mdx
    No knowledge banner, such as **Training underway** or **Some knowledge source items failed to train**, shows above the agent's tabs. See [Knowledge](/support/chat-agent/build#knowledge).
```
- **Why:** The Knowledge tab doesn't list item status. Training problems show as banners above every tab.
- **Source:** CAD/knowledge-status-banner.tsx:83-173; CAD/knowledge-tab.tsx:147-194

### 9. Where Open preview is  — [ ] approve  [ ] reject
- **Where:** Before you go live → Test in preview
- **Type:** accuracy
- **Before:**
```mdx
    Use **Open preview** and ask the questions your visitors actually ask.
```
- **After:**
```mdx
    On **Info & Appearance → Testing**, choose **Open preview** and ask the questions your visitors actually ask.
```
- **Why:** Says where the button is.
- **Source:** CAD/info-appearance-tab.tsx:755-790

### 10. Allowed Domains location and default  — [ ] approve  [ ] reject
- **Where:** Before you go live → Set allowed domains
- **Type:** accuracy
- **Before:**
```mdx
    Restrict the widget to your own domains on the Info & Appearance tab.
```
- **After:**
```mdx
    Your workspace's website is allowed by default. Add any other domains, such as your staging site, under **Info & Appearance → Advanced Settings → Allowed Domains**.
```
- **Why:** The setting is two levels deep and the project URL is always allowed. The next step deploys to staging, which needs to be on the list.
- **Source:** CAD/info-appearance-tab.tsx:1479, 1644-1701

### 11. Platform table follows the `<head>` placement  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (third-party menu paths)
- **Where:** Installing on common platforms
- **Type:** accuracy
- **Before:**
```mdx
| **WordPress** | Theme footer, or a header/footer scripts plugin |
| **Shopify** | `theme.liquid`, before `</body>` |
| **Webflow** | Project settings → Custom code → Footer code |
| **Next.js / React** | A `<Script>` tag in your root layout |
| **Squarespace / Wix** | Settings → Custom code injection |
```
- **After:**
```mdx
| **WordPress** | Theme header, or the header section of a header/footer scripts plugin |
| **Shopify** | `theme.liquid`, before `</head>` |
| **Webflow** | Project settings → Custom code → Head code |
| **Next.js / React** | A `<Script>` tag in your root layout |
| **Squarespace / Wix** | Settings → Custom code injection |

Menu names on these platforms change over time. If yours look different, find the setting that adds code to the head of every page.
```
- **Why:** The table told people to use the footer, which contradicts the app's `<head>` instruction (decision 6). **NEEDS PRODUCT OWNER:** the menu paths belong to third-party platforms and can't be checked against the codebase. The Squarespace / Wix row is kept as it is (the two use different menus); the closing sentence covers any drift.
- **Source:** CAD/connect-tab.tsx:231-238, 357-361; live app (Resolved decision 6)

### 12. Exact Allowed Domains label in troubleshooting  — [ ] approve  [ ] reject
- **Where:** Troubleshooting → The widget doesn't appear
- **Type:** consistency
- **Before:**
```mdx
    Check the current domain is in **Allowed domains**, confirm the agent isn't disabled in **Settings**, and look for script errors in your browser console.
```
- **After:**
```mdx
    Check the current domain is in **Allowed Domains** (Info & Appearance → Advanced Settings), confirm **Disable Chatbot** in **Settings** shows the chatbot as enabled, and look for script errors in your browser console.
```
- **Why:** Uses the app's labels and says where to look.
- **Source:** CAD/info-appearance-tab.tsx:1647; CAD/settings-tab.tsx:63-79

### 13. Branding toggle: exact location, no plan assumption  — [ ] approve  [ ] reject
- **Where:** Troubleshooting → Branding still shows after switching plan
- **Type:** accuracy
- **Before:**
```mdx
  <Accordion title="Branding still shows after switching plan">
    **Show branding** is a per-agent toggle on Info & Appearance. Turn it off and save.
```
- **After:**
```mdx
  <Accordion title="The Powered by Botric badge still shows">
    **Show Branding** is a per-agent toggle under **Info & Appearance → Advanced Settings**. Turn it off and choose **Save Changes**.
```
- **Why:** The toggle has no plan gate, so the title's link to switching plan was misleading. Gives the exact location and button.
- **Source:** CAD/info-appearance-tab.tsx:1705-1735

### 14. Link to the shared troubleshooting page and add Next steps  — [ ] approve  [ ] reject
- **Where:** End of page
- **Type:** structure
- **Before:**
```mdx
</AccordionGroup>

<CardGroup cols={2}>
```
- **After:**
```mdx
</AccordionGroup>

More fixes: [Troubleshooting → Chat agent](/reference/troubleshooting#chat-agent).

## Next steps

<CardGroup cols={2}>
```
- **Why:** The same problems appear on the Troubleshooting page with no link between them. Without a heading, the cards looked like part of Troubleshooting.
- **Source:** n/a (engineer.md 5.1, 5.5; reference/troubleshooting.mdx has `## Chat agent`)

---

## support/chat-agent/analytics.mdx

### 1. Clearer title and accurate description  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
title: Agent analytics
description: How a single chat agent is performing — volume, resolution and answer confidence.
```
- **After:**
```mdx
title: Chat agent analytics
sidebarTitle: Analytics
description: How one chat agent is performing — sessions, resolution rate, answer confidence, visitor countries and its most asked questions.
```
- **Why:** "Agent analytics" is vague in a browser tab, and the sidebar has a second Analytics page for website traffic. The description now names what the page shows.
- **Source:** CA/[chatbotId]/analytics/_components/agent-analytics-content.tsx:88-133; engineer.md 2.2

### 2. How to open it, and the other Analytics page  — [ ] approve  [ ] reject
- **Where:** Intro
- **Type:** accuracy
- **Before:**
```mdx
Each chat agent has its own analytics page, reachable from the agent's detail view. It covers that agent only; the workspace [dashboard](/workspace/dashboard) aggregates across all of them.
```
- **After:**
```mdx
Each chat agent has its own analytics page. Open it with **View Analytics** on the agent's card in the Chat Agents list, or at the top of the agent's own page. The workspace [dashboard](/workspace/dashboard) shows the same kind of charts across all your agents.

Looking for website traffic from AI assistants instead? See [Analytics](/workspace/analytics).
```
- **Why:** Uses the exact label and both entry points. The "that agent only" claim moves to change 3, where it's corrected. Two sidebar pages are called Analytics, so readers need a pointer.
- **Source:** CA/_components/chat-agent-client.tsx:539-549, 700-705; CAD/chat-agent-detail-client.tsx:183; engineer.md 5.5

### 3. Replace invented metrics with the real panels  — [ ] approve  [ ] reject
- **Where:** Headline metrics
- **Type:** accuracy
- **Before:**
```mdx
## Headline metrics

| Metric | What it tells you |
| --- | --- |
| **Total conversations** | Volume over the selected period |
| **Resolution rate** | Share of conversations that ended resolved |
| **Avg response time** | How quickly the agent replies |
| **Customer satisfaction** | Feedback from visitors, where given |
```
- **After:**
```mdx
## What the page shows

Pick a period at the top right: **Last 7 days**, **Last 30 days** (the default), **Last 90 days** or **All time**. The period applies to every panel except **Most Asked Questions** and **Recent Conversations**.

| Panel | What it tells you |
| --- | --- |
| **Chat Sessions Trends** | Chat sessions over the period |
| **Conversation Trends** | **Total queries** and **Resolved** over time, with the **Resolution rate** |
| **Visitor Distribution by Country** | Where the agent's visitors are |
| **Conversation Categories** | How well the agent's knowledge covered each question (see below) |
| **Leads Trend** | Contacts captured in chat |
| **Tickets & Bookings** | Tickets handed to your team and meetings booked in chat |
| **Most Asked Questions** | The questions visitors repeat most |
| **Recent Conversations** | The latest sessions |

<Note>
  **Leads Trend** and **Tickets & Bookings** currently show totals for the whole workspace, not just this agent. The other panels cover this agent only.
</Note>
```
- **Why:** Avg response time and Customer satisfaction don't exist. The page has eight panels and a period selector. The two workspace-wide charts read workspace stats, so "this agent only" was wrong for them. The product owner should confirm whether that's intended; if it gets fixed, drop the Note.
- **Source:** CA/[chatbotId]/analytics/_components/agent-analytics-content.tsx:38-42, 79-133; DASH/date-range-selector.tsx:13-17; DASH/sessions-trend-chart.tsx:87; DASH/conversation-trends.tsx:29-34, 72-84; DASH/location-usage-card.tsx:34; DASH/conversation-categories.tsx:73; DASH/leads-trend-chart.tsx:43-44; DASH/engagement-chart.tsx:63-64; DASH/most-asked-questions.tsx:43; DASH/recent-conversations.tsx:49

### 4. Four answer categories, not three  — [ ] approve  [ ] reject
- **Where:** Answer quality
- **Type:** accuracy
- **Before:**
```mdx
Every answer is classified by how well the agent's knowledge covered the question:

| Bucket | Meaning | Action |
| --- | --- | --- |
| **Confident answers** | Well covered by your knowledge sources | Nothing |
| **Tentative answers** | Partially covered — the agent hedged | Strengthen the relevant source |
| **Unanswered** | Not covered at all | Add a source or an FAQ |

Alongside these: **total queries**, **support requests**, **leads**, **bookings**, **tickets** and **resolved** counts.
```
- **After:**
```mdx
**Conversation Categories** sorts visitor questions by how well the agent's knowledge covered them:

| Category | Meaning | Action |
| --- | --- | --- |
| **Confident Answers** | Well covered by your knowledge sources | Nothing |
| **Tentative Answers** | Partly covered — the agent hedged | Strengthen the relevant source |
| **Support Requests** | A request for help rather than a question | Follow up in [Conversations](/support/conversations) |
| **Unanswered** | Not covered at all | Add a source or an FAQ |
```
- **Why:** Support Requests is a fourth category in the same chart. The "Alongside these" counts are now covered by the panel table in change 3.
- **Source:** DASH/conversation-categories.tsx:26-30, 73

### 5. FAQ link goes to the FAQ section  — [ ] approve  [ ] reject
- **Where:** Answer quality → Tip
- **Type:** consistency
- **Before:**
```mdx
  Unanswered questions are the highest-value list in Botric. Every one is a visitor who wanted something you didn't have — and each is a one-minute fix as an [FAQ](/workspace/knowledge-source).
```
- **After:**
```mdx
  Unanswered questions are the highest-value list in Botric. Every one is a visitor who wanted something you didn't have, and you can fix each one by adding an [FAQ](/workspace/knowledge-source#faqs).
```
- **Why:** A link labelled FAQ should land on the FAQ section. "One-minute fix" was a promise with no source.
- **Source:** n/a (engineer.md 5.4; workspace/knowledge-source.mdx has `### FAQs`)

### 6. Where the resolution rate lives; anchor to Lead Generation  — [ ] approve  [ ] reject
- **Where:** Using the numbers
- **Type:** consistency
- **Before:**
```mdx
  <Step title="Watch resolution rate after each change">
    It's the cleanest measure of whether your knowledge base is improving.
  </Step>
  <Step title="Tie leads and bookings back to channels">
    If leads are flat, revisit the form on the [Lead Generation channel](/support/chat-agent/channels).
  </Step>
```
- **After:**
```mdx
  <Step title="Watch the resolution rate after each change">
    **Conversation Trends** shows it. It's the cleanest measure of whether your knowledge base is improving.
  </Step>
  <Step title="Tie leads and bookings back to channels">
    If leads are flat, revisit the form on the [Lead Generation channel](/support/chat-agent/channels#lead-generation).
  </Step>
```
- **Why:** Points to where the metric appears, and the link lands on the right section.
- **Source:** DASH/conversation-trends.tsx:72-84; engineer.md 5.4

### 7. Message history numbers and a Next steps heading  — [ ] approve  [ ] reject
- **Where:** Message history
- **Type:** missing
- **Before:**
```mdx
How far back conversation history is retained is set by your plan. See [Plans](/account/plans).

<CardGroup cols={2}>
```
- **After:**
```mdx
How far back conversation history is kept depends on your plan: 60 days on Bit, 90 days on Byte and 120 days on Infinity. See [Plans](/account/plans).

## Next steps

<CardGroup cols={2}>
```
- **Why:** Gives the real retention periods. Without a heading, the cards looked like part of Message history.
- **Source:** live app (Plans table: Message history 60 / 90 / 120); engineer.md 5.1

---

## support/conversations.mdx

### 1. Name the tabs, describe the badges, availability up front  — [ ] approve  [ ] reject
- **Where:** Intro
- **Type:** accuracy
- **Before:**
```mdx
Conversations is the inbox for everything your chat agents generate. Four tabs, one page.

The blue badge on **Conversations** in the sidebar counts what's new in the recent window; each tab carries its own counter.
```
- **After:**
```mdx
Conversations is the inbox for everything your chat agents generate. Four tabs, one page: **Logs**, **Tickets**, **Leads** and **Calls**.

The badge on **Conversations** in the sidebar counts new items from the last few days. Each tab shows its own count of new items; hover it to see how many days it covers.

<Info>
  Conversations comes with every plan that includes a chat agent: Bit, Byte and Infinity. On Free, the page shows an upgrade prompt.
</Info>
```
- **Why:** Availability moves to the top, where readers check before they invest time, and the bottom section is removed (change 7). Every paid plan includes a chat agent, so every paid plan includes Conversations (resolved decision 8). The old text said Byte and Infinity only, and the app's own upgrade prompt says the same; the product team should fix that copy. The badge colour isn't something readers need.
- **Source:** ENG/conversations/_components/conversations-tabs-client.tsx:18-23, 43, 64-69, 111-121; packages/api-client/src/hooks/useSubscriptionGate.ts:102-109, 142; live app (Conversations tabs; Plans: Chatbots; Resolved decision 8); engineer.md 3.1

### 2. Logs: real columns, filters and all five tags  — [ ] approve  [ ] reject
- **Where:** Logs
- **Type:** accuracy
- **Before:**
```mdx
Every chat session, newest first — the visitor's questions, the agent's answers, and how the session ended. Sessions are categorised so you can see the shape of demand rather than reading transcripts one by one:

| Category | Meaning |
| --- | --- |
| **Support** | A help request |
| **Knowledge Gap** | The agent had no good answer |
| **Unclear** | The intent couldn't be determined |
```
- **After:**
```mdx
Every chat session, with its agent, message count, tags and last activity. Choose **View** to read the full conversation. Filter by agent (**All Agents**) or by tag (**All Conversations**).

Sessions are tagged so you can see the shape of demand rather than reading transcripts one by one:

| Tag | Meaning |
| --- | --- |
| **Support** | A help request |
| **Knowledge Gap** | The agent had no good answer |
| **Tentative** | The agent answered with low confidence |
| **Unclear** | The intent couldn't be determined |
| **Resolved** | Fully answered |

A Knowledge Gap here is a chat question your knowledge sources can't answer. It's a different thing from a content gap in AI Visibility.
```
- **Why:** There are five tags, not three, and the table shows these columns and filters. "Newest first" and "how the session ended" couldn't be verified, so they're dropped. The last line heads off confusion with content gaps.
- **Source:** ENG/logs/_components/log-constants.ts:1-24; ENG/logs/_components/logs-list-client.tsx:84-153; live app (Conversations: filters, columns, "View")

### 3. Ticket statuses: Open, In Progress, Closed  — [ ] approve  [ ] reject
- **Where:** Tickets
- **Type:** accuracy
- **Before:**
```mdx
| **Open** | Awaiting a response |
| **In Progress** | Being worked |
| **Resolved** | Answered |
| **Closed** | Finished |
| **Addressed** | Handled outside the ticket |

Tickets carry a priority of **Low**, **Medium** or **High**. Open one to see the full conversation that produced it, the customer's details, and to add an internal comment.
```
- **After:**
```mdx
| **Open** | Awaiting a response |
| **In Progress** | Being worked on |
| **Closed** | Finished |

Tickets carry a priority of **Low**, **Medium** or **High**. Open a ticket to see its **Messages** and **Customer Information**, change its **Status & Priority**, and add **Admin Notes** for your team.
```
- **Why:** Resolved and Addressed aren't ticket statuses. The detail page uses these card titles.
- **Source:** ENG/tickets/_components/ticket-constants.ts:4-17; ENG/tickets/[ticketId]/_components/ticket-detail-client.tsx:98-100; message-content-card.tsx:17-20; customer-info-card.tsx:16-19; status-priority-card.tsx:31-34; ENG/_components/admin-comment-card.tsx:31-37

### 4. Leads and Calls: real columns, statuses and sources  — [ ] approve  [ ] reject
- **Where:** Leads, Calls and Source
- **Type:** accuracy
- **Before:**
```mdx
## Leads

Contacts captured by the [Lead Generation](/support/chat-agent/channels) and Support Form channels. Each lead shows the submitted fields, the conversation it came from, and when it arrived.

Open a lead for the full detail view and the session transcript that produced it.

## Calls

Meetings booked through the [Cal.com channel](/support/chat-agent/channels).

| Status | Meaning |
| --- | --- |
| **Pending** | Requested, not confirmed |
| **Tentative** | Provisionally scheduled |
| **Cancelled** | Called off |
| **Did Not Happen** | Scheduled but not attended |

Open a call for booking details, customer information and status.

## Source

Entries are tagged with where they came from — **Chatbot** or **Website** — so agent-driven activity is distinguishable from your own site forms.
```
- **After:**
```mdx
## Leads

Contacts captured by the [Lead Generation](/support/chat-agent/channels#lead-generation) and [Support Form](/support/chat-agent/channels#support-form) channels. Each row shows the agent, the submitted fields, the source, the status, comments and when the lead arrived. Search leads, or filter by source and status.

Each lead is tagged with where it came from:

| Source | Where it came from |
| --- | --- |
| **Chatbot** | Captured in a chat by Lead Generation |
| **Website** | Sent from your own site's form through Support Form |

Open a lead to see its **Lead Information**, set its **Status** (**Open**, **In Progress** or **Closed**) and add **Admin Notes**.

## Calls

Meetings booked through the [Cal.com channel](/support/chat-agent/channels). Each row shows the customer, their email, the agent, when the call is scheduled, its status and when it was booked.

| Status | Meaning |
| --- | --- |
| **Pending** | Requested, not confirmed |
| **Addressed** | Handled |
| **Cancelled** | Called off |
| **Did Not Happen** | Scheduled but not attended |

Open a call to see **Customer Information** and **Call Details**, change its **Status** and add **Admin Notes**.
```
- **Why:** Tentative isn't a call status and Addressed was missing. The lead page has no transcript. Lead statuses weren't documented. Only leads have a source, so the separate Source section moves into Leads. The Cal.com link has no anchor because the `Cal.com` heading's slug is uncertain.
- **Source:** ENG/calls/_components/call-constants.ts:4-20; ENG/calls/_components/calls-list-client.tsx:115-121; ENG/calls/[callId]/_components/call-detail-client.tsx:77-79; ENG/leads/_components/lead-constants.ts:4-19; ENG/leads/_components/leads-list-client.tsx:75-124, 151-157; ENG/leads/[leadId]/_components/lead-detail-client.tsx:76-77; lead-info-card.tsx:20-23; status-card.tsx:25-28

### 5. Plain wording for the New badge  — [ ] approve  [ ] reject
- **Where:** New-item badges
- **Type:** clarity
- **Before:**
```mdx
Rows created inside the recent activity window are marked as new. The window is set server-side, so the row pills and the sidebar badge always agree.
```
- **After:**
```mdx
Recent items are marked **New**. The tab counts and the sidebar badge count the same items.
```
- **Why:** "Set server-side" is developer jargon. The useful fact is that the counts agree.
- **Source:** ENG/conversations/_components/conversations-tabs-client.tsx:32-36; ENG/leads/_components/leads-list-client.tsx:177-178

### 6. Deep links: list every tab value, give the fence a language  — [ ] approve  [ ] reject
- **Where:** Deep links
- **Type:** clarity
- **Before:**
````mdx
Each tab is addressable, which makes sharing a specific view easy:

```
/w/<workspaceId>/engagements/conversations?tab=tickets
```
````
- **After:**
````mdx
Each tab has its own address, which makes sharing a specific view easy:

```text
/w/<workspaceId>/engagements/conversations?tab=tickets
```

Use `logs`, `tickets`, `leads` or `calls` for the tab.
````
- **Why:** Readers only saw one of the four values. A language on the fence helps screen readers and syntax highlighting.
- **Source:** ENG/conversations/_components/conversations-tabs-client.tsx:18-23, 37-41; engineer.md 3.9

### 7. Availability moved to the top; add Next steps  — [ ] approve  [ ] reject
- **Where:** Availability
- **Type:** structure
- **Before:**
```mdx
## Availability

Conversations is available on the Byte and Infinity plans. On other plans the page shows an upgrade prompt.

<CardGroup cols={2}>
```
- **After:**
```mdx
## Next steps

<CardGroup cols={2}>
```
- **Why:** Availability is now in the Info box under the intro (change 1), with the corrected plans. Without a heading, the closing cards looked like part of Availability.
- **Source:** live app (Resolved decision 8); engineer.md 3.1, 5.1
