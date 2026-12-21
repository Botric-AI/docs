# Content review 07 — Account & Billing, Reference

Proposals only for existing pages; nothing in those `.mdx` files has changed yet. One new page has been written: `account/api.mdx` (see **New pages** at the end).

## Legend

- **[ ] approve / [ ] reject** — tick one per change. Approved changes are applied as find-and-replace: each **Before** block is copied word for word from the current `.mdx` and appears only once in its file. Changes within a page don't overlap.
- **Type** — accuracy (wrong against the product) · clarity · missing · structure · consistency.
- **NEEDS PRODUCT OWNER** — neither the live app nor the code settles it, so the **After** keeps the current text (or only the settled part changes). Approving means "ask the product owner".
- **Source** — `new-saas` paths are relative to `apps/web/` unless they start with `packages/`. `S/` = `app/(dashboard)/settings/`, `D/` = `app/(dashboard)/_components/`, `W/` = `app/(dashboard)/w/[workspaceId]/`. "live app" = `tasks/content-audit/live-app-facts.md` (staging, checked 2026-12-21). The live app overrides the code if they disagree; its "Resolved decisions" are final.
- Money facts (plan prices, pack prices, per-feature costs) are copied exactly from live-app-facts.md.

## Summary

- [ ] **74 changes** across 11 pages
  - account/profile.mdx: 5
  - account/workspaces.mdx: 4
  - account/manage-admins.mdx: 7
  - account/plans.mdx: 11
  - account/subscription.mdx: 7
  - account/credits.mdx: 7
  - account/invoices.mdx: 5
  - account/contact-support.mdx: 5
  - reference/credits.mdx: 8
  - reference/glossary.mdx: 2
  - reference/troubleshooting.mdx: 13
- [ ] **1 new page**: account/api.mdx (API & MCP, Beta) — needs adding to `docs.json` (Account & Billing group, after `account/manage-admins`, to match the Settings sidebar order).
- [ ] **12 tagged NEEDS PRODUCT OWNER**: profile #3, manage-admins #1, #3 (table), #6, #7 (work kept), plans #7, #9 (downgrade path), #10, invoices #5, reference/credits #8, troubleshooting #5, #11 (plan gate)

---

## account/profile.mdx

### 1. Description matches the page  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** clarity
- **Before:**
```mdx
description: Your personal details and organization name.
```
- **After:**
```mdx
description: Your name, sign-in email and organization name, how to sign out, and how to delete your account.
```
- **Why:** The old description was too short for search and missed the delete-account action.
- **Source:** S/_components/settings-content.tsx:241-318; engineer.md 2.1

### 2. Real field labels, the locked email, and how to save  — [ ] approve  [ ] reject
- **Where:** Your details
- **Type:** accuracy / missing
- **Before:**
```mdx
## Your details

| Field | Notes |
| --- | --- |
| **First name** | Shown in the sidebar and used as the default blog author |
| **Last name** | As above |
| **Email address** | Your sign-in identifier — managed through your authentication method |
```
- **After:**
```mdx
## Your details

The card at the top shows your **Role**, **Organization** and **Member since** date. Below it, **Details** holds the fields you can edit.

| Field | Notes |
| --- | --- |
| **First name** | Shown in the sidebar user menu and on your profile card |
| **Last name** | As above |
| **Email** | Used to sign in. It's locked here — contact support to change it |

When you change a field, a bar appears with **Discard** and **Save changes**.
```
- **Why:** The field is labelled "Email" and is read-only. The page never said how to save. The blog byline reads your sign-in name, not this field, so the "default blog author" claim is dropped.
- **Source:** S/_components/settings-content.tsx:227-231, 241-279, 320-344; live app (Settings → Profile: Details, Discard / Save changes); expert.md profile #5

### 3. Roles table  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Roles
- **Type:** accuracy
- **Before:**
```mdx
| **Owner** | Everything, including billing and deleting workspaces |
| **Admin** | Manage workspaces and team; rename and delete workspaces |
| **Member** | Use the product; no workspace rename or delete |
```
- **After:**
```mdx
| **Owner** | Everything, including billing and deleting workspaces |
| **Admin** | Manage workspaces and team; rename and delete workspaces |
| **Member** | Use the product; no workspace rename or delete |
```
- **Why:** Manage Admins shows no roles (decision 4). The code disagrees on whether Admin exists (the profile card maps Owner/Admin/Member; the API page says orgs only use owner and member). The frontend only gates workspace rename/delete, not billing. Once settled, keep one roles table on manage-admins.mdx and link to it from here.
- **Source:** S/_components/settings-content.tsx:37, 200; S/api/_components/api-settings-content.tsx:40-42; live app (Manage Admins: no role column)

### 4. You can't manage roles on Manage Admins  — [ ] approve  [ ] reject
- **Where:** Roles (card)
- **Type:** accuracy
- **Before:**
```mdx
  Invite teammates and manage roles.
```
- **After:**
```mdx
  Invite teammates and remove members.
```
- **Why:** Manage Admins has no role column and no way to change a role.
- **Source:** S/admins/_components/admins-content.tsx:144-216; live app (Manage Admins)

### 5. "Sign out", and the missing Delete account section  — [ ] approve  [ ] reject
- **Where:** Signing out
- **Type:** accuracy / missing
- **Before:**
```mdx
## Signing out

**Log out** sits in the sidebar user menu. It clears cached workspace data on that device.
```
- **After:**
```mdx
## Signing out

**Sign out** sits in the user menu at the bottom of the sidebar. Confirm, and Botric signs you out and clears cached workspace data on that device. See [Account setup](/getting-started/account-setup).

## Deleting your account

**Delete account** is at the bottom of the page.

<Warning>
  Deleting your account can't be undone, and nothing can be recovered afterwards.
</Warning>

- **If you're the organization's owner**, it deletes the organization and all its workspaces, agents, reports and data. Your subscription is cancelled immediately and billing stops. Unused credits are lost. You must remove every other member first.
- **If you're a member**, you're removed from the organization and lose access to its workspaces. Your sign-in is deleted. To come back, you'd need a new invitation.

If you have a paid plan or a trial, the dialog first suggests cancelling from [Subscription](/account/subscription) instead, so you keep access until the period ends. To go ahead, choose **I still want to delete my account**, slide to continue, type `DELETE` and choose **Delete my account**.
```
- **Why:** The label is "Sign out" and it asks for confirmation. The page has a destructive action the docs never mentioned.
- **Source:** packages/ui/src/components/app-sidebar.tsx:491, 509-516; S/_components/settings-content.tsx:298-318; S/_components/delete-account-dialog.tsx:20, 85-94, 107-114, 156-163, 180-221; live app (User menu: Sign out; Profile: Delete account)

---

## account/workspaces.mdx

### 1. Say what each row shows  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** missing
- **Before:**
```mdx
**Settings → Workspaces** lists every workspace your organization owns. The same actions are available from the workspace switcher at the top of the sidebar.
```
- **After:**
```mdx
**Settings → Workspaces** lists every workspace your organization owns. Each one shows its status (**Active**, **Paused** or **Archived**), its website, the date it was created, and how many sites and agents it has. Use the arrow on a row to open that workspace. Rename and delete are also in the workspace switcher at the top of the sidebar.
```
- **Why:** Describes what's on the page. Adding a workspace isn't one of the "same actions" (see change 2).
- **Source:** S/workspaces/_components/workspaces-content.tsx:26-30, 177-239; live app (Workspaces cards: status Active, site URL, created date, counts)

### 2. Add Workspace lives in the switcher; limit states  — [ ] approve  [ ] reject
- **Where:** Creating a workspace
- **Type:** accuracy
- **Before:**
```mdx
**Add workspace** starts [onboarding](/getting-started/onboarding) again. Creating a workspace costs credits, because it triggers a Site Audit and a GEO run.

If you're already at your plan's workspace limit, the control routes you to [Plans](/account/plans) instead — unless you're on the top plan, where there's nothing to upgrade to.

<Card title="How credits work" icon="coins" href="/reference/credits">
  The cost of creating a workspace.
</Card>
```
- **After:**
```mdx
Choose **Add Workspace** in the workspace switcher at the top of the sidebar. This starts [onboarding](/getting-started/onboarding) again. Creating a workspace costs credits, because it triggers a Site Audit and a GEO run.

If you're already at your plan's workspace limit, **Add Workspace** shows an **Upgrade** badge and takes you to [Plans](/account/plans). On the top plan it shows **Limit reached** instead, because there's nothing to upgrade to. If your plan shares prompts and too few are free, it shows **Needs N free** (N is the number of prompts a new workspace needs) and brings you to this page — see [Prompt balance](#prompt-balance).

<Card title="How credits work" icon="calculator" href="/reference/credits#workspace-creation">
  The cost of creating a workspace.
</Card>
```
- **Why:** Settings → Workspaces has no Add button (only **Create workspace** when the list is empty). The limit states weren't documented. The card now uses the target page's icon and lands on the right section.
- **Source:** S/workspaces/_components/workspaces-content.tsx:156-173; app/(dashboard)/layout.tsx:622-648, 720-727; packages/ui/src/components/workspace-switcher.tsx:186-201; engineer.md 2.4, 5.4

### 3. Document Prompt balance  — [ ] approve  [ ] reject
- **Where:** new section before Renaming
- **Type:** missing
- **Before:**
```mdx
## Renaming

**Rename** changes the display name only. Nothing else moves — reports, prompts and agents are unaffected.
```
- **After:**
```mdx
## Prompt balance

On Infinity and custom plans, your plan's prompts are shared across your workspaces. The **Prompt balance** card shows how many prompts your plan has, how many are in use and how many are free, with a bar split by workspace. It also shows the minimum each workspace keeps — for example *Every workspace keeps at least 30*.

To move prompts between workspaces, use **Adjust prompts** (the gauge icon) on a workspace's row. If your workspaces use more prompts than your plan allows, everything keeps running, but you can't add a workspace or prompts until you lower one.

On other plans there's no Prompt balance card: each workspace has its plan's fixed number of prompts.

## Renaming

**Rename** changes the display name only. Nothing else moves — reports, prompts and agents are unaffected.
```
- **Why:** A whole feature on this page was undocumented. The code limits it to Infinity and custom plans.
- **Source:** lib/prompt-share-math.ts:5-14; S/workspaces/_components/prompt-balance-card.tsx:41-70, 107-116; S/workspaces/_components/workspaces-content.tsx:242-259; live app (Workspaces: "Prompt balance … Every workspace keeps at least 30")

### 4. Deleting: the dialog's own consequences and confirm steps  — [ ] approve  [ ] reject
- **Where:** Deleting
- **Type:** accuracy
- **Before:**
```mdx
<Warning>
  Deleting a workspace is permanent. It removes the site, every audit and GEO report, all knowledge sources, chat agents, conversations and generated content. There is no undo.
</Warning>

After a delete, Botric moves you to your next most recent workspace. If it was your last one, you're returned to onboarding to create a new one.
```
- **After:**
```mdx
Use the bin icon on a workspace's row, or the **⋯** menu next to it in the workspace switcher.

<Warning>
  Deleting a workspace can't be undone. The chat widget on your site is disabled and hidden immediately. The workspace's SEO and AI Visibility (GEO) reports, knowledge base, leads, tickets and analytics become inaccessible. Used credits aren't refunded. If you recreate the site later, you must update the embed code on your website.
</Warning>

To confirm, slide to continue, type the workspace name exactly as shown, and choose **Delete workspace**.

After a delete, Botric moves you to the workspace you last used, or your newest one. If it was your last one, you're returned to onboarding to create a new one.
```
- **Why:** Matches the dialog's own list and confirm steps, and the real redirect rule (last-used first). Whether data is purged or only made inaccessible is for the product owner; the text now says what the app says.
- **Source:** D/delete-workspace-dialog.tsx:21-26, 56-58, 99-108, 126-171; app/(dashboard)/layout.tsx:595-620

---

## account/manage-admins.mdx

### 1. Workspace access for invitees  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Lead
- **Type:** clarity
- **Before:**
```mdx
**Settings → Manage Admins** is where your team lives. Everyone you invite gets access to every workspace in the organization.
```
- **After:**
```mdx
**Settings → Manage Admins** is where your team lives. Everyone you invite gets access to every workspace in the organization.
```
- **Why:** Workspace-level access isn't visible in the frontend. Confirm invitees really get every workspace.
- **Source:** UNVERIFIED (backend)

### 2. Real button labels, fields and submit  — [ ] approve  [ ] reject
- **Where:** Inviting someone
- **Type:** accuracy
- **Before:**
```mdx
<Steps>
  <Step title="Choose Add new admin">
    Or **Invite member** if your team is empty.
  </Step>
  <Step title="Enter their details">
    Name, email address and role.
  </Step>
  <Step title="Send the invitation">
    They receive an email invitation. Their status shows as **Pending** until they accept.
  </Step>
</Steps>
```
- **After:**
```mdx
<Steps>
  <Step title="Choose Add New Admin">
    Or **Invite Member** if your team is empty.
  </Step>
  <Step title="Enter their details">
    **Email address** (required), **First name** and **Last name** (optional), and a **Role**.
  </Step>
  <Step title="Choose Invite">
    They receive an email invitation. Their status shows as **Pending** until they accept.
  </Step>
</Steps>
```
- **Why:** Exact labels and casing; the submit button is **Invite**.
- **Source:** S/admins/_components/admins-content.tsx:112, 122, 138; S/admins/add/_components/invite-admin-content.tsx:29-34, 93, 108, 122, 137, 175; live app (Manage Admins: "Add New Admin")

### 3. Roles: chosen at invite, not shown or changeable later  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (table)
- **Where:** Roles
- **Type:** accuracy
- **Before:**
```mdx
## Roles

| Role | Scope |
```
- **After:**
```mdx
## Roles

You choose a role when you invite someone. The member list doesn't show roles, and you can't change a role from this page.

| Role | Scope |
```
- **Why:** The sentence is settled by the app (no Role column, no edit control). The table rows themselves are left as they are: which roles exist and what each can do is decision 4 (NEEDS PRODUCT OWNER) — see profile #3.
- **Source:** S/admins/_components/admins-content.tsx:148-151; S/admins/add/_components/invite-admin-content.tsx:132-160; live app (Manage Admins: Name · Email · Status · Actions)

### 4. Resend is an icon on pending rows  — [ ] approve  [ ] reject
- **Where:** Statuses
- **Type:** accuracy
- **Before:**
```mdx
Invitations can be resent from the member list.
```
- **After:**
```mdx
To resend a pending invitation, use the resend icon (↻) in its **Actions** column.
```
- **Why:** The control is an unlabelled icon, shown only on Pending rows.
- **Source:** S/admins/_components/admins-content.tsx:192-200

### 5. Seat-limit badge labels  — [ ] approve  [ ] reject
- **Where:** Admin seats
- **Type:** accuracy
- **Before:**
```mdx
Your plan sets how many seats you have. At the limit, the **Add new admin** button carries an upgrade badge and links to [Plans](/account/plans) — or shows **Limit reached** if you're already on the top plan.
```
- **After:**
```mdx
Your plan sets how many seats you have: 1 on Free and Bit, 2 on Byte and 5 on Infinity. At the limit, **Add New Admin** shows an **Upgrade** badge and links to [Plans](/account/plans) — or shows **Limit reached** if you're already on the top plan.
```
- **Why:** Exact label, and the seat numbers from the live plans table.
- **Source:** S/admins/_components/admins-content.tsx:43-56, 137-140; live app (Plans table: Admin seats 1 / 1 / 2 / 5)

### 6. Do pending invitations count as seats?  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Admin seats (Note)
- **Type:** accuracy
- **Before:**
```mdx
  Seat usage counts pending invitations as well as active members. Remove stale invitations to free up seats.
```
- **After:**
```mdx
  Seat usage counts pending invitations as well as active members. Remove stale invitations to free up seats.
```
- **Why:** The backend decides this (usage.admin_seats). The frontend fallback counts every listed member, pending included, which is consistent with the text but not proof.
- **Source:** S/admins/_components/admins-content.tsx:38-41

### 7. Removing: the real control  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (whether work stays)
- **Where:** Removing a member
- **Type:** accuracy
- **Before:**
```mdx
**Remove member** revokes access immediately and frees the seat. Work they created — content, agents, reports — stays in the organization.
```
- **After:**
```mdx
Use the bin icon on their row and confirm **Remove**. They lose access to the organization straight away, and the seat is freed. You can't remove yourself. Work they created — content, agents, reports — stays in the organization.
```
- **Why:** There's no "Remove member" button; it's a bin icon and a **Remove Member** dialog. Whether their work stays is decided by the backend, so that sentence is kept as it is.
- **Source:** S/admins/_components/admins-content.tsx:202-209, 220-226

---

## account/plans.mdx

### 1. No self-serve downgrade  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** accuracy
- **Before:**
```mdx
description: Compare tiers, start a trial, and upgrade or downgrade.
```
- **After:**
```mdx
description: Compare Free, Bit, Byte and Infinity, start a trial, and upgrade your plan.
```
- **Why:** There's no downgrade control (code comment: "No downgrades").
- **Source:** S/plans/_components/plans-content.tsx:787-797

### 2. Prices and the Custom plan card  — [ ] approve  [ ] reject
- **Where:** The tiers
- **Type:** missing / accuracy
- **Before:**
```mdx
| Plan | Who it's for |
| --- | --- |
| **Free** | Get started with the essentials |
| **Bit** | For growing teams getting started with AI |
| **Byte** | For teams that need full AI agent capabilities |
| **Infinity** | For organizations that need everything, unlimited |

Custom plans exist for organizations with requirements outside these tiers. If you're on one, the page says so and upgrade controls are hidden — you're already at the ceiling.
```
- **After:**
```mdx
| Plan | Price | Who it's for |
| --- | --- | --- |
| **Free** | $0 | Get started with the essentials |
| **Bit** | $15/mo | For growing teams getting started with AI |
| **Byte** | $49/mo (*Best Value*) | For teams that need full AI agent capabilities |
| **Infinity** | $149/mo | For organizations that need everything, unlimited |

Custom plans exist for organizations with requirements outside these tiers. If you're on one, the page shows *You're on a Custom Plan*, with **Contact Support** and **Schedule a Call** instead of upgrade controls.
```
- **Why:** The page had no prices. These are the live prices. The Custom plan wording now matches the real card.
- **Source:** live app (Plans table: Price row); S/plans/_components/plans-content.tsx:105-110, 387-425

### 3. The real comparison table, five sections  — [ ] approve  [ ] reject
- **Where:** What varies by plan
- **Type:** accuracy / missing
- **Before:**
```mdx
The comparison table groups features into four sections.

<AccordionGroup>
  <Accordion title="Credits">
    - **Plan credits per cycle** — granted at the start of each billing period
    - **Trial credits** — granted during a trial
  </Accordion>
  <Accordion title="Usage">
    - **Workspaces** — how many brands you can track
    - **Sites** — how many domains
    - **Chatbots** — how many chat agents
    - **Message history (days)** — how long conversation history is retained
    - **Admin seats** — team members
  </Accordion>
  <Accordion title="AI Agents">
    - **Site Audit**
    - **GEO Agent**
    - **Prompts** — your tracked prompt cap per site
    - **Content Agent**
  </Accordion>
  <Accordion title="Features">
    - **Reports & analytics**
    - **Custom branding** — remove the Botric badge from your chat widget
    - **Video/audio knowledge** — transcribe media into your knowledge base
  </Accordion>
</AccordionGroup>

Additional entitlements gate individual pages: knowledge base, conversations, integrations, prompt research and omni-channel. When your plan doesn't include one, the sidebar item shows an **Upgrade** badge.
```
- **After:**
```mdx
**Compare all plans** groups features into five sections: Credits, Usage, AI Agents, Features and AI engines.

| | Free | Bit | Byte | Infinity |
| --- | --- | --- | --- | --- |
| **Plan credits** | 800 one-time | 1,500 / cycle | 5,000 / cycle | 15,000 / cycle |
| **Trial credits** | — | 1,500 | 1,500 | 1,500 |
| **Workspaces** | 1 | 1 | 1 | 5 |
| **Sites** | 1 | 1 | 1 | 5 |
| **Chatbots** | — | 1 | 1 | 5 |
| **Message history (days)** | — | 60 | 90 | 120 |
| **Admin seats** | 1 | 1 | 2 | 5 |
| **Site Audit** | ✓ | ✓ | ✓ | ✓ |
| **GEO Agent** | ✓ | ✓ | ✓ | ✓ |
| **Prompts** | 5 | 10 | 20 | 125 |
| **Addon prompts** | — | 5 | 5 | 25 |
| **Content Agent** | — | ✓ | ✓ | ✓ |
| **Reports & Analytics** | — | ✓ | ✓ | ✓ |
| **Custom Branding** | — | ✓ | ✓ | ✓ |
| **Video/Audio Knowledge** | — | — | ✓ | ✓ |
| **MCP & API access** | — | — | ✓ | ✓ |
| **Ask AI** | — | — | ✓ | ✓ |
| **AI engines** | ChatGPT | ChatGPT, AI Overview | ChatGPT, AI Overview, Perplexity | All 5: ChatGPT, AI Overview, Perplexity, Claude, Gemini |

What some rows mean:

- **Plan credits** — on paid plans, granted at the start of each billing cycle. On Free, a one-time grant.
- **Message history (days)** — how long chat conversation history is kept.
- **Prompts** and **Addon prompts** — totals across all your workspaces, so Infinity's 125 is 25 per workspace across 5 workspaces. See [Tracked prompt caps](#tracked-prompt-caps).
- **Content Agent** — [Blog Agent](/content/blog-agent) and [Page Agent](/content/page-agent).
- **Custom Branding** — remove the Botric badge from your chat widget.
- **Video/Audio Knowledge** — transcribe media into your knowledge base.
- **MCP & API access** — read your Botric data from other tools. See [API & MCP](/account/api).
- **Ask AI** — ask questions about your workspace data in [Ask](/workspace/ask).

Some sidebar items show a lock when your plan doesn't include them: Knowledge Source, Chat Agent, Conversations, Integrations, Blog Agent, Page Agent, Prompt Research and Ask. Hover over one to see **Upgrade**; selecting it opens this page.
```
- **Why:** The real table has five sections and more rows (Addon prompts, MCP & API access, Ask AI, AI engines) than the docs listed, and the docs had no numbers at all. Omni-channel isn't a sidebar gate. All values are copied from the live plans table.
- **Source:** live app (Plans table); S/plans/_components/plans-content.tsx:63-102, 203-239, 883-899; app/(dashboard)/layout.tsx:96-106; packages/ui/src/components/upgrade-button.tsx:20-59

### 4. Add-on slots per plan, Fixed prompts, Infinity sharing  — [ ] approve  [ ] reject
- **Where:** Tracked prompt caps
- **Type:** missing / consistency
- **Before:**
```mdx
Your plan's prompt cap matters more than it looks, because a GEO run bills for the full cap:

| Plan | Tracked prompts per site |
| --- | --- |
| Free | 5 |
| Bit | 10 |
| Byte | 20 |
| Infinity | 25 |

Paid plans also include a fixed number of add-on prompt slots per site, which you fill yourself from [Prompt Research](/discoverability/prompt-research).
```
- **After:**
```mdx
Your plan's prompt cap matters more than it looks, because a GEO run bills for the full cap. See [the GEO billing rule](/reference/credits#the-geo-billing-rule).

| Plan | Tracked prompts per site | Add-on prompt slots per site |
| --- | --- | --- |
| Free | 5 | — |
| Bit | 10 | 5 |
| Byte | 20 | 5 |
| Infinity | 25 | 5 |

You fill add-on slots yourself from [Prompt Research](/discoverability/prompt-research). In the prompts list they're called **Fixed prompts**. On Infinity, prompts are shared across workspaces, so one workspace can have more or fewer than 25 — see [Prompt balance](/account/workspaces#prompt-balance).
```
- **Why:** The add-on slot numbers follow from the live table (Addon prompts —/5/5/25, Infinity across 5 workspaces). "Fixed prompts" is the label users see. This table becomes the single copy; reference/credits links here (reference/credits #3).
- **Source:** live app (Plans table: Prompts 5/10/20/125, Addon prompts —/5/5/25); lib/hooks/use-workspace-create-cost.ts:7-13; W/geo-agent/_components/geo-agent-prompts-sheet.tsx:353; lib/prompt-share-math.ts:10-14

### 5. Switching interval: monthly → yearly, on Subscription  — [ ] approve  [ ] reject
- **Where:** Billing intervals
- **Type:** accuracy
- **Before:**
```mdx
Paid plans are billed **monthly** or **yearly**. Yearly is the cheaper effective rate; switch at any time and the change is prorated.
```
- **After:**
```mdx
Paid plans are billed **monthly** or **yearly**. Turn on the **Yearly** switch on a plan to see its yearly price and saving. To move an active monthly plan to yearly, use **Switch to yearly** on [Subscription](/account/subscription). You see the savings first, and your remaining monthly balance is credited toward the yearly price. There's no switch from yearly back to monthly.
```
- **Why:** Only monthly → yearly exists, and it lives on the Subscription page. The saving percentages are left out on purpose: the Plans toggle shows "Save 20%" for Bit while Subscription says "Save up to 17%" (flagged in the report).
- **Source:** S/plans/_components/plans-content.tsx:744-766; S/subscription/_components/subscription-content.tsx:1021-1049, 1297-1370; live app (Plans: yearly toggle; Subscription: Switch to yearly)

### 6. Trial steps and Convert to paid  — [ ] approve  [ ] reject
- **Where:** Trials
- **Type:** missing
- **Before:**
```mdx
Paid plans offer a **7-day trial**. Starting one requires a card, and the plan converts automatically at the end unless you cancel. Your subscription status shows **Trial** and the plans page shows the end date.

You can end a trial early and move straight onto the paid plan — your saved card is charged immediately.
```
- **After:**
```mdx
Paid plans offer a **7-day trial**. Choose **Start free trial** on a plan, pick monthly or yearly, then choose **Continue**. Add your card and choose **Start trial**. The plan converts automatically at the end unless you cancel. Your subscription status shows **Trial** and the plans page shows the end date.

To end a trial early and move straight onto the paid plan, choose **Convert to paid**. Your saved card is charged immediately.
```
- **Why:** The section was a how-to with no steps or labels.
- **Source:** S/plans/_components/plans-content.tsx:340-358, 787-801; S/plans/_components/start-trial-dialog.tsx:69, 90-152

### 7. One trial per organization  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Trials (Note)
- **Type:** accuracy
- **Before:**
```mdx
  A trial can only be used once per organization.
```
- **After:**
```mdx
  A trial can only be used once per organization.
```
- **Why:** An `isTrialUsed` field exists, but no UI logic uses it, so the frontend can't confirm the rule.
- **Source:** UNVERIFIED (expert.md "Facts that could not be verified" #8)

### 8. Upgrade table: plain checkout wording, real dialog labels  — [ ] approve  [ ] reject
- **Where:** Upgrading
- **Type:** clarity / accuracy
- **Before:**
```mdx
| **Free → Paid** | Stripe Checkout; access changes as soon as payment succeeds |
| **Paid → Higher paid** | A proration preview shows exactly what you'll be charged now before you confirm |
| **Trial → Paid** | Charged immediately; the trial ends |
```
- **After:**
```mdx
| **Free → Paid** | You pay on a secure checkout page; access changes as soon as payment succeeds |
| **Paid → Higher paid** | A **Confirm Upgrade** dialog shows your current and new plan, the credit from your current plan and the **Amount due today** before you confirm |
| **Trial → Paid** | Choose **Convert to paid**. You're charged immediately and the trial ends |
```
- **Why:** "Stripe Checkout" is vendor jargon. The upgrade dialog has exact labels readers can look for.
- **Source:** S/plans/_components/plans-content.tsx:340-358, 648, 905-959

### 9. Cancelling and resubscribing; no self-serve downgrade  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (downgrade path)
- **Where:** Downgrading and cancelling
- **Type:** accuracy / structure
- **Before:**
```mdx
## Downgrading and cancelling

Cancellation is managed from [Subscription](/account/subscription). Access continues until the end of the paid period.
```
- **After:**
```mdx
## Cancelling and resubscribing

Cancellation is managed from [Subscription](/account/subscription). Access continues until the end of the paid period.

The Plans page only offers higher plans; there's no self-serve downgrade. If you need a lower plan, [contact support](/account/contact-support).

If your subscription has expired, choose **Resubscribe** on your previous plan or a higher one, then **Continue to Checkout**.
```
- **Why:** The heading promised downgrade steps that don't exist, and the resubscribe path was missing. "Contact support" for downgrades is the obvious route but isn't confirmed — the product owner should confirm how customers downgrade. No page links to the old `#downgrading-and-cancelling` anchor.
- **Source:** S/plans/_components/plans-content.tsx:787-797; S/plans/_components/resubscribe-dialog.tsx:50-53, 90

### 10. Usage above a lower plan's limits  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Downgrading and cancelling (Warning)
- **Type:** accuracy
- **Before:**
```mdx
  Downgrading below your current usage — more workspaces than the lower plan allows, for example — restricts what you can do until you're back within the limits.
```
- **After:**
```mdx
  Downgrading below your current usage — more workspaces than the lower plan allows, for example — restricts what you can do until you're back within the limits.
```
- **Why:** There's no self-serve downgrade, so the frontend can't show what happens. Keep or drop once the downgrade path is confirmed.
- **Source:** UNVERIFIED (backend)

### 11. Credits card describes the Credits page  — [ ] approve  [ ] reject
- **Where:** Next steps
- **Type:** consistency
- **Before:**
```mdx
    Balance, costs and top-ups.
```
- **After:**
```mdx
    Your balance, add-on packs and credit history.
```
- **Why:** Costs now live on How credits work (see account/credits #4).
- **Source:** n/a (docs structure, engineer.md 1.2)

---

## account/subscription.mdx

### 1. The top-bar chip only shows when something needs attention  — [ ] approve  [ ] reject
- **Where:** Status
- **Type:** accuracy
- **Before:**
```mdx
The status chip appears in the top bar throughout the app, so you always know where you stand.
```
- **After:**
```mdx
The status badge on this page shows where you stand. When something needs your attention, a chip also appears in the top bar: days left in a trial, **Payment failed** or **Approve payment**, or **Subscription expired**. The chip is hidden on the Plans, Subscription and Credits pages.
```
- **Why:** The chip only shows for trial, payment due and expired.
- **Source:** D/subscription-status-chip.tsx:11, 29-85; S/subscription/_components/subscription-content.tsx:73-77

### 2. Payment Due and Expired meanings  — [ ] approve  [ ] reject
- **Where:** Status (table and Warning)
- **Type:** accuracy
- **Before:**
```mdx
| **Payment due** | Renewal payment failed after all retries | Restricted — fix payment |
| **Expired** | Period ended after cancellation, or subscription removed | No paid access |

<Warning>
  **Payment due** and **Expired** block paid actions — new runs, content generation and workspace creation. Existing reports remain readable.
</Warning>
```
- **After:**
```mdx
| **Payment Due** | A renewal payment failed, or your bank needs you to approve it | Restricted — fix payment |
| **Expired** | The period ended after cancellation, a trial wasn't converted, or payments kept failing | No paid access |

<Warning>
  **Payment Due** and **Expired** block paid actions — new runs, content generation and workspace creation. Existing reports remain readable.
</Warning>
```
- **Why:** When retries run out the subscription becomes Expired ("Subscription expired after payment failures"), not Payment Due. The label is "Payment Due".
- **Source:** S/subscription/_components/subscription-content.tsx:76, 874-886; S/subscription/_components/payment-due-banner.tsx:74-79

### 3. Renewal: the real labels  — [ ] approve  [ ] reject
- **Where:** Renewal
- **Type:** accuracy
- **Before:**
```mdx
The page shows your current period start and end, your billing interval, and the next renewal date. When a cancellation is pending, it shows the date access actually ends.
```
- **After:**
```mdx
The page shows your **Price**, **Billing period** and **Next renewal** date (marked *Auto-renews*). When a cancellation is pending, **Cancellation** shows the date access actually ends. On Free, it shows that your credits are a *One-time grant* that doesn't refill.
```
- **Why:** Uses the labels on screen. Free's one-time credits weren't mentioned.
- **Source:** S/subscription/_components/subscription-content.tsx:934-1009; live app (Subscription: PRICE, BILLING PERIOD, NEXT RENEWAL, Auto-renews)

### 4. Switch to yearly, Credits summary, Billing details; default-card rule  — [ ] approve  [ ] reject
- **Where:** Payment methods (and new sections around it)
- **Type:** missing / accuracy
- **Before:**
```mdx
## Payment methods

Add, replace or remove the card on file. A valid card is required to start a trial and to stay on a paid plan.

<Note>
  Removing your only card while on a paid plan means the next renewal will fail. Add the replacement before removing the old one.
</Note>
```
- **After:**
```mdx
## Switch to yearly

On an active monthly plan, **Switch to yearly** shows what you'd save. Choose **Preview savings** to see the yearly price, the credit from your current period and the amount **Due today**, then choose **Confirm switch**. Your remaining monthly balance is credited toward the yearly price.

## Credits summary

The **Credits** card shows **Available Credits**, **Plan Credits** (remaining of total) and **Addon Credits**. Choose **Manage** to open [Credits](/account/credits).

## Payment methods

Choose **Add card** to add a card. Hover over a card to **Set default** or **Remove** it. A valid card is required to start a trial and to stay on a paid plan.

<Warning>
  You can't remove your default card while a subscription or trial is active. Add the new card, choose **Set default** on it, then remove the old one.
</Warning>

## Billing details

**Billing details** holds the billing email and address for your invoices. Choose **Edit address** to change the address. It's shown on every plan, including Free, so you can set it before you upgrade.
```
- **Why:** Three visible features of the page were undocumented. The Remove button is hidden for the default card while a subscription or trial is active, so the old Note described something you can't do; it's a risk, so it becomes a Warning (engineer.md 3.3).
- **Source:** S/subscription/_components/subscription-content.tsx:505-509, 531, 589-615, 1021-1049, 1215-1291, 1297-1370; S/subscription/_components/billing-details-section.tsx:187, 237-275; live app (Subscription: Switch to yearly, Preview savings, Credits summary, Payment Methods, Billing details)

### 5. Payment failure: chip, banner and buttons  — [ ] approve  [ ] reject
- **Where:** Payment failure recovery
- **Type:** accuracy
- **Before:**
```mdx
If a renewal fails, Stripe retries. Once retries are exhausted the subscription moves to **Payment due** and a recovery banner appears across the app. Update your card and settle the outstanding invoice to restore access.
```
- **After:**
```mdx
If a renewal fails, the subscription moves to **Payment Due**. The top-bar chip reads **Payment failed**, or **Approve payment** if your bank needs you to confirm. Choose **Fix** on the chip, or use the banner on this page: **Update payment** to retry your saved card or add a new one, or **Pay now** to approve the payment. Access returns once the payment goes through.

If payments keep failing, the subscription expires (*Subscription expired after payment failures*). Resubscribe from [Plans](/account/plans).
```
- **Why:** Payment Due comes first, Expired after retries run out. Outside this page there's no banner, only the chip and its dialog.
- **Source:** D/subscription-status-chip.tsx:53-69; S/subscription/_components/payment-due-banner.tsx:23, 74-101; S/subscription/_components/subscription-content.tsx:873-899

### 6. Cancelling: what ends, the confirm steps, trials  — [ ] approve  [ ] reject
- **Where:** Cancelling
- **Type:** accuracy / missing
- **Before:**
```mdx
**Cancel subscription** stops future renewals. You keep full access until the end of the current paid period, then the subscription expires and access drops to free-tier limits.
```
- **After:**
```mdx
**Cancel subscription** stops future renewals. You keep full access until the end of the current paid period, then the subscription expires and paid access ends. To confirm, slide to continue, type `CANCEL` and choose **Cancel subscription**.

If you cancel during a trial, you aren't charged. You keep full access for the rest of the trial, then the subscription expires instead of converting to paid.
```
- **Why:** The dialog says access ends; a fall-back to Free limits isn't shown anywhere (flagged in the report). The confirm steps and trial behaviour weren't documented.
- **Source:** S/subscription/_components/cancel-subscription-dialog.tsx:20, 54-56, 96-137; S/subscription/_components/subscription-content.tsx:1081-1119; live app (Subscription: "Cancel subscription — Access continues until period ends")

### 7. Reactivating: button and billing  — [ ] approve  [ ] reject
- **Where:** Reactivating
- **Type:** accuracy
- **Before:**
```mdx
A cancelled subscription can be reactivated before it expires — access simply continues and billing resumes. After expiry, choose a plan again from [Plans](/account/plans).
```
- **After:**
```mdx
Before a cancelled subscription expires, choose **Reactivate plan** and confirm **Reactivate**. Your scheduled cancellation is undone and nothing is charged now; your card is billed at the next billing period. After expiry, choose **Resubscribe** on [Plans](/account/plans).
```
- **Why:** Adds the button labels and the no-charge-now detail.
- **Source:** S/subscription/_components/subscription-content.tsx:1056-1076, 1390-1392; S/plans/_components/plans-content.tsx:792-795

---

## account/credits.mdx

### 1. Description: this page is the screen, not the rules  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** structure
- **Before:**
```mdx
description: Your balance, what each feature costs, and how to top up.
```
- **After:**
```mdx
description: Settings → Credits — your credit balance, add-on packs and credit history.
```
- **Why:** Splits the two credits pages by job (engineer.md 1.2): this one is the screen, reference/credits is the cost reference.
- **Source:** n/a (docs structure)

### 2. Lead and exact credit-pill thresholds  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** accuracy / structure
- **Before:**
```mdx
Credits are the currency for every run Botric does on your behalf. **Settings → Credits** shows your balance, your history and the cost of each feature.

Your balance is also always visible as the **credit pill** in the top bar — amber when it's running low, red when it's nearly out.
```
- **After:**
```mdx
Credits are the currency for every run Botric does on your behalf. **Settings → Credits** shows your balance, the main feature costs, the add-on packs you can buy, and your credit history. For what every action costs and how charges work, see [How credits work](/reference/credits).

Your balance is also always visible as the **credit pill** in the top bar. It turns amber below 50 credits and red at zero. Selecting it opens this page.
```
- **Why:** Exact thresholds, and a pointer to the cost reference instead of duplicating it.
- **Source:** D/credit-pill.tsx:71-89; live app (top bar credits balance)

### 3. Your balance: the card's three numbers, Free, spending order  — [ ] approve  [ ] reject
- **Where:** Where credits come from
- **Type:** accuracy / missing
- **Before:**
```mdx
## Where credits come from

<CardGroup cols={2}>
  <Card title="Plan credits" icon="repeat">
    Granted at the start of each billing cycle and reset when the cycle rolls over. Unused plan credits don't carry forward.
  </Card>
  <Card title="Add-on credits" icon="cart-shopping">
    Bought as packs. They don't expire with the billing cycle, and each purchase is tracked separately.
  </Card>
</CardGroup>

Your **total available** is plan credits remaining plus every add-on pack's remaining balance. Plan credits are spent first, so a cycle reset never wastes credits you paid extra for.
```
- **After:**
```mdx
## Your balance

The **Credit balance** card shows three numbers:

| Number | What it is |
| --- | --- |
| **Available credits** | Plan credits remaining plus every add-on pack's remaining balance. Below it: how many plan credits you've used this cycle |
| **Plan credits** | Your plan's grant for this cycle |
| **Addon credits** | What's left in your add-on packs, and how many packs are active |

<CardGroup cols={2}>
  <Card title="Plan credits" icon="repeat">
    On paid plans, granted at the start of each billing cycle and reset when the cycle rolls over. Unused plan credits don't carry forward. On Free, they're a one-time grant of 800.
  </Card>
  <Card title="Add-on credits" icon="cart-shopping">
    Bought as packs. They don't expire with the billing cycle, and each purchase is tracked separately.
  </Card>
</CardGroup>

Plan credits are used first, then add-on packs, oldest first. So a cycle reset never wastes credits you paid extra for.
```
- **Why:** Describes what's on screen. Free credits are one-time. "Oldest first" is the app's own wording.
- **Source:** S/credits/_components/credits-content.tsx:120-169; live app (Credits: "Plan credits used first, then addon packs (oldest first)."; Plans: Free 800 one-time)

### 4. Feature costs: the card's three prices, then link to the reference  — [ ] approve  [ ] reject
- **Where:** Feature costs
- **Type:** structure / accuracy
- **Before:**
```mdx
## Feature costs

| Feature | Charged |
| --- | --- |
| **Site Audit** | Per run |
| **GEO Agent** | Per prompt |
| **Chat Agent** | Per 200 messages |
| **Topic discovery** | 20 credits per run |
| **Blog generation** | 200 credits per blog |
| **Prompt Research** | 20 credits per prompt, up to 10 per run |
| **Creating a workspace** | The combined Site Audit and GEO cost of its first runs |

Current per-unit prices are shown on the Credits page under **Feature costs**, and on the relevant action button before you commit.

<Warning>
  A GEO run bills your plan's **full tracked-prompt cap plus your add-on prompts** — not just the prompts you can currently see. Botric refills the tracked set to the cap on every run.
</Warning>
```
- **After:**
```mdx
## Feature costs

The **Feature costs** card shows the current price of the three main features:

| Feature | Cost |
| --- | --- |
| **Site Audit** | 100 credits per run |
| **GEO Agent** | 20 credits per prompt |
| **Chat Agent** | 100 credits per 200 messages |

Other features, such as Page Agent (200 credits per page), show their cost on the action before you commit.

<Warning>
  A GEO run bills your site's **full tracked-prompt cap plus your add-on prompts**, not just the prompts you can see. See [the GEO billing rule](/reference/credits#the-geo-billing-rule).
</Warning>

For every action's cost, see [What costs what](/reference/credits#what-costs-what).
```
- **Why:** The card lists only these three, now with the live prices. The full cost table and the billing rule live once, on reference/credits, instead of two drifting copies.
- **Source:** S/credits/_components/credits-content.tsx:173-231; live app (Credits: Site Audit 100 per run · GEO Agent 20 per prompt · Chat Agent 100 per 200 messages; Page Agent "200 credits per page"); engineer.md 1.2, 3.2

### 5. History: real columns and refund display  — [ ] approve  [ ] reject
- **Where:** Transaction history
- **Type:** accuracy
- **Before:**
```mdx
## Transaction history

Every movement, filterable by type:

| Type | Meaning |
| --- | --- |
| **Usage** | Credits spent on a run |
| **Refunds** | Credits returned when a run failed |
| **Purchases** | Add-on packs bought |
| **Plan grants** | Credits granted by your plan |
| **Plan resets** | The cycle rollover |
| **Plan expiry** | Credits removed when a plan ended |

Each entry shows the feature, the amount, and the balance before and after.

<Note>
  Failed runs are refunded automatically. A failed blog generation, for example, appears as **Failed · refunded**.
</Note>
```
- **After:**
```mdx
## Credit history

**History** lists every credit movement in your organization. Filter it by type:

| Filter | Meaning |
| --- | --- |
| **Usage** | Credits spent on a run |
| **Refunds** | Credits returned when a run failed |
| **Purchases** | Add-on packs bought |
| **Plan grants** | Credits granted by your plan |
| **Plan resets** | The cycle rollover |
| **Plan expiry** | Credits removed when a plan ended |

Each entry shows the **Activity**, **Amount**, **Source**, **Status** (**Consumed** or **Refunded**), the **Balance** after it, and the **Date**.

<Note>
  Failed runs are refunded automatically. The refund appears as its own line (for example *Site Audit refund*), and the original charge is marked **Refunded**.
</Note>
```
- **Why:** There's no balance-before column. "Failed · refunded" is the Page Agent label; blogs show "Couldn't finish". No page links to `#transaction-history`; troubleshooting links the page only.
- **Source:** S/credits/_components/credits-content.tsx:53-61, 384-449, 466-531; live app (Credits history: Activity · Amount · Source · Status (Consumed / Refunded) · Balance · Date); W/content-agent/studio/_components/website-history-panel.tsx:15

### 6. Buying packs: prices, who can buy, and an honest tip  — [ ] approve  [ ] reject
- **Where:** Running out; Buying add-on credits
- **Type:** accuracy / missing / structure
- **Before:**
```mdx
## Running out

When a run would exceed your balance, Botric blocks it before it starts and opens a dialog showing what's required, what's available and the shortfall — broken down by the parts of the run. From there you can buy a pack or upgrade your plan.

## Buying add-on credits

Choose a pack from the credit catalogue and confirm the purchase. Credits are added to your balance and the receipt appears under [Invoices](/account/invoices).

<Tip>
  If you're consistently topping up every month, the plan with a bigger credit grant is almost always cheaper than repeated packs. Compare on [Plans](/account/plans).
</Tip>
```
- **After:**
```mdx
## Buying add-on credits

Under **Buy credits**, choose **Buy** on a pack and confirm. Packs are one-time purchases that stack on top of your plan credits.

| Pack | Price |
| --- | --- |
| 1,000 credits | $10 |
| 2,000 credits | $20 |
| 10,000 credits | $100 |

Credits are added to your balance, and the purchase appears under [Invoices](/account/invoices). If your bank needs extra approval, the payment opens in a new tab.

<Note>
  Add-on packs need an active paid plan. You can't buy them on Free, during a trial, or when your subscription is cancelled, expired or payment due.
</Note>

<Tip>
  Packs cost about the same per credit as plan credits. If you top up every month, compare [Plans](/account/plans): a higher plan also raises your limits.
</Tip>

## Running out

When a run would exceed your balance, Botric blocks it before it starts and offers to buy add-on credits or upgrade. See [When you run out](/reference/credits#when-you-run-out).
```
- **Why:** The pack prices and the purchase restrictions were missing. The old tip was wrong: packs are $10 per 1,000, and plan credits work out at $0.98–$1.00 per 1,000 (Bit $15 / 1,500, Byte $49 / 5,000, Infinity $149 / 15,000). The dialog details move to reference/credits; the dialog doesn't show your available balance anyway.
- **Source:** live app (Buy credits: 1,000 = $10 · 2,000 = $20 · 10,000 = $100; Plans table prices and credits); S/credits/_components/credits-content.tsx:233-362, 579-593; D/insufficient-credits-dialog.tsx:131-177

### 7. Card title and icon match the target page  — [ ] approve  [ ] reject
- **Where:** Next steps
- **Type:** consistency
- **Before:**
```mdx
  <Card title="Credits reference" icon="calculator" href="/reference/credits">
    Worked examples of what a run costs.
  </Card>
```
- **After:**
```mdx
  <Card title="How credits work" icon="calculator" href="/reference/credits">
    What every action costs, with worked examples.
  </Card>
```
- **Why:** A card linking to a page uses that page's title (engineer.md 2.4).
- **Source:** n/a (docs structure)

---

## account/invoices.mdx

### 1. Description  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** clarity
- **Before:**
```mdx
description: Your billing history and receipts.
```
- **After:**
```mdx
description: Your billing history — every invoice with its plan, amount and status, and PDF downloads.
```
- **Why:** Too short to be a useful search result (engineer.md 2.1).
- **Source:** S/invoices/_components/invoices-content.tsx:141-218

### 2. What's listed: real columns, statuses and summary cards  — [ ] approve  [ ] reject
- **Where:** What's listed
- **Type:** accuracy / missing
- **Before:**
```mdx
## What's listed

Each invoice shows its date, type, amount and status.

| Status | Meaning |
| --- | --- |
| **Paid** | Settled |
| **Payment due** | Awaiting payment |
| **Failed** | The charge didn't go through |

### Invoice types

- **Subscription** — a regular plan charge.
- **Proration** — the balancing charge from a mid-cycle plan change.
- **Credits** — an add-on credit pack purchase, showing the credits granted.
```
- **After:**
```mdx
## What's listed

Cards at the top show **Total spent**, the number of **Invoices** and your **Last payment** date.

The table shows each invoice's **Date**, **Plan**, **Interval**, **Amount** and **Status**, with a download link under **Invoice**.

| Status | Meaning |
| --- | --- |
| **Paid** | Settled |
| **Pending** | Awaiting payment |
| **Failed** | The charge didn't go through |

Plan charges show your plan and billing interval. Add-on credit pack purchases appear with no plan or interval.
```
- **Why:** The statuses are Paid, Pending and Failed. There's no type column and credits granted aren't shown. The summary cards weren't documented.
- **Source:** S/invoices/_components/invoices-content.tsx:20-27, 44-82, 141-218; live app (Invoices: totals; DATE · PLAN · INTERVAL · AMOUNT · STATUS · INVOICE; addon purchases with no plan/interval)

### 3. Name the download control  — [ ] approve  [ ] reject
- **Where:** Downloading
- **Type:** clarity
- **Before:**
```mdx
Each invoice links to a downloadable PDF hosted by our payment provider, suitable for your accounts team.
```
- **After:**
```mdx
Use the download icon (**Download PDF**) on any invoice to get a PDF for your accounts team.
```
- **Why:** Names the real control. Where the PDF is hosted is a backend detail.
- **Source:** S/invoices/_components/invoices-content.tsx:192-217

### 4. Status label  — [ ] approve  [ ] reject
- **Where:** Failed payments
- **Type:** consistency
- **Before:**
```mdx
A failed invoice is the trigger for the **Payment due** subscription status.
```
- **After:**
```mdx
A failed invoice is the trigger for the **Payment Due** subscription status.
```
- **Why:** Matches the app's status label (subscription #2).
- **Source:** S/subscription/_components/subscription-content.tsx:76

### 5. Invoice currency  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Failed payments (Note)
- **Type:** accuracy
- **Before:**
```mdx
  Invoices are issued in USD.
```
- **After:**
```mdx
  Invoices are issued in USD.
```
- **Why:** The UI always shows "$", but the currency is set by the backend and Stripe.
- **Source:** S/invoices/_components/invoices-content.tsx:38-40

---

## account/contact-support.mdx

### 1. Both ways in, and check Troubleshooting first  — [ ] approve  [ ] reject
- **Where:** Lead
- **Type:** accuracy / missing
- **Before:**
```mdx
**Settings → Contact Support** opens a ticket directly with our team. It's also reachable from the **Support** link in the top bar.
```
- **After:**
```mdx
**Settings → Contact Support** opens a ticket directly with our team. It's also reachable from the **Support** icon in the top bar and from **Contact Support** in the user menu at the bottom of the sidebar.

Before you raise a ticket, check [Troubleshooting](/reference/troubleshooting) — many common problems have a quick fix there.
```
- **Why:** The top-bar entry is an icon, and there's a second way in. Troubleshooting had no inbound content links (engineer.md 5.2).
- **Source:** packages/ui/src/components/top-nav.tsx:183-197; app/(dashboard)/layout.tsx:735-757; live app (User menu: Contact Support)

### 2. Required workspace, limits, attachment, Submit Ticket  — [ ] approve  [ ] reject
- **Where:** Raising a ticket
- **Type:** accuracy / missing
- **Before:**
```mdx
  <Step title="Select the workspace">
    Which workspace the issue relates to, if any.
  </Step>
  <Step title="Describe it">
    A brief **subject**, then a **description** with the detail. Add a **phone number** if you'd like a call back.
  </Step>
  <Step title="Submit">
    Slide to confirm and the ticket is created.
  </Step>
```
- **After:**
```mdx
  <Step title="Select the workspace">
    The workspace the issue relates to. This field is required.
  </Step>
  <Step title="Describe it">
    A brief **Subject** (up to 200 characters), then a **Description** with the detail (10 to 5,000 characters). Add a **Phone Number** if you'd like a call back, and attach one file with **Attach File** if it helps.
  </Step>
  <Step title="Submit">
    Choose **Submit Ticket**.
  </Step>
```
- **Why:** Workspace is required ("Please select a workspace"). This form has no slide control. The attachment and the length limits were undocumented.
- **Source:** S/contact-support/_components/contact-support-content.tsx:45-60, 185-296; live app (Contact Support form fields, "Submit Ticket")

### 3. Plain lead for the tips  — [ ] approve  [ ] reject
- **Where:** Writing a good ticket
- **Type:** clarity
- **Before:**
```mdx
The page's own quick tips, and they're the right ones:
```
- **After:**
```mdx
The page's **Quick Tips**:
```
- **Why:** The old sentence was filler.
- **Source:** S/contact-support/_components/contact-support-content.tsx:362-386

### 4. Previous Tickets: real columns, no replies  — [ ] approve  [ ] reject
- **Where:** Tracking your tickets
- **Type:** accuracy
- **Before:**
```mdx
**Previous tickets** lists everything you've raised with its current status — **Open**, **In Progress**, **Resolved** or **Closed** — and any replies from our team.
```
- **After:**
```mdx
**Previous Tickets** lists your tickets with their **Ticket ID**, **Subject**, **Type**, **Severity**, **Status** (**Open**, **In Progress**, **Resolved** or **Closed**), **Date** and any **Attachment**. Choose **New Ticket** to raise another.
```
- **Why:** Replies aren't shown on this page.
- **Source:** S/contact-support/_components/contact-support-content.tsx:306; S/contact-support/tickets/_components/previous-tickets-content.tsx:21-26, 131-183

### 5. End with next steps  — [ ] approve  [ ] reject
- **Where:** end of page
- **Type:** structure
- **Before:**
```mdx
  Support tickets raised here are different from the [tickets your chat agent creates](/support/conversations) for your own customers. These reach Botric; those reach you.
</Note>
```
- **After:**
```mdx
  Support tickets raised here are different from the [tickets your chat agent creates](/support/conversations) for your own customers. These reach Botric; those reach you.
</Note>

## Next steps

<CardGroup cols={2}>
  <Card title="Troubleshooting" icon="wrench" href="/reference/troubleshooting">
    Quick fixes for common problems.
  </Card>
  <Card title="Subscription" icon="receipt" href="/account/subscription">
    Payment methods, renewal and cancellation.
  </Card>
</CardGroup>
```
- **Why:** The page was a dead end (engineer.md 5.2). The phone number, EST hours and 30-minute walkthrough row are unchanged (they match the app and decision 9).
- **Source:** n/a (docs structure)

---

## reference/credits.mdx

### 1. Free credits, spending order, pack prices  — [ ] approve  [ ] reject
- **Where:** The balance
- **Type:** accuracy / missing
- **Before:**
```mdx
| **Plan credits** | At the start of each billing cycle | Yes — unused plan credits don't carry forward |
| **Add-on credits** | When you buy a pack | No — they survive cycle resets |

**Total available = plan credits remaining + all add-on packs remaining.**

Spending draws from plan credits first, then add-on packs. That ordering is deliberate: it means the credits you paid extra for are the ones that survive the reset.
```
- **After:**
```mdx
| **Plan credits** | At the start of each billing cycle (a one-time grant of 800 on Free) | Yes — unused plan credits don't carry forward |
| **Add-on credits** | When you buy a pack | No — they survive cycle resets |

**Total available = plan credits remaining + all add-on packs remaining.**

Plan credits are used first, then add-on packs, oldest first. That ordering is deliberate: it means the credits you paid extra for are the ones that survive the reset.

Add-on packs come in three sizes — 1,000 credits for $10, 2,000 for $20 and 10,000 for $100 — and need an active paid plan. See [Buying add-on credits](/account/credits#buying-add-on-credits).
```
- **Why:** Free credits are one-time; "oldest first" is the app's wording; pack prices and the paid-plan rule were missing. Whether add-on credits ever expire is unverified (schema has no expiry field), so "No" stays.
- **Source:** live app (Plans: Free 800 one-time; Credits: spending order and pack prices); S/credits/_components/credits-content.tsx:129, 295-300, 591-593

### 2. Real prices, and every charged feature  — [ ] approve  [ ] reject
- **Where:** What costs what
- **Type:** accuracy / missing
- **Before:**
```mdx
| Action | Unit | Notes |
| --- | --- | --- |
| Site Audit | Per run | Independent of page count |
| GEO / AI Visibility | Per prompt | Billed on the full tracked cap plus add-on prompts |
| Chat Agent | Per 200 messages | Charged in batches |
| Topic discovery | 20 credits per run | Content Agent |
| Blog generation | 200 credits per blog | Refunded if generation fails |
| Prompt Research | 20 credits per prompt | Maximum 10 prompts per run |
| Creating a workspace | Site Audit + GEO cost | The first runs are triggered automatically |

Per-unit prices for Site Audit, GEO and chat messages are shown live on the Credits page, since they can change.
```
- **After:**
```mdx
| Action | Cost | Notes |
| --- | --- | --- |
| Site Audit | 100 credits per run | Independent of page count |
| GEO / AI Visibility | 20 credits per prompt | Billed on the full tracked cap plus add-on prompts — see below |
| Chat Agent | 100 credits per 200 messages | Charged in batches |
| Page Agent | 200 credits per page | Refunded if the fix run fails |
| Topic discovery | 20 credits per run | Content Brain, in Blog Agent |
| Blog generation | 200 credits per blog | Refunded if generation fails |
| Prompt Research | 20 credits per prompt | Maximum 10 prompts per run |
| [Domain Overview](/search/domain-overview) | Per search | Price shown under the search box. The same domain and country isn't charged again for 24 hours |
| [Ask](/workspace/ask) | Per question | Varies with the work the answer needs; each answer shows what it cost. Refunded if it fails |
| Creating a workspace | Site Audit + GEO cost | The first runs are triggered automatically — see below |

The Site Audit, GEO Agent and Chat Agent prices are also shown on [Settings → Credits](/account/credits#feature-costs), and can change. Other actions show their cost before you commit.
```
- **Why:** The table had no numbers for the three main features, and Page Agent, Domain Overview and Ask were missing. Domain Overview's price and Ask's exact formula aren't in live-app-facts, so no number is given (a code comment says Ask is "5 + 2 per tool call, max 30"; the live history shows ~7–30).
- **Source:** live app (Credits feature costs; Page Agent "200 credits per page"; Ask history entries ~7–30 with refunds); packages/types/src/entities.ts:959, 5038-5046, 6130-6131; W/content-agent/studio/_components/studio-utils.tsx:46-47; W/domain-overview/_components/search-bar.tsx:107-110; W/ask/_components/answer-slots.tsx:42-49

### 3. A worked example with real numbers; one copy of the caps table  — [ ] approve  [ ] reject
- **Where:** The GEO billing rule
- **Type:** clarity / structure
- **Before:**
````mdx
Worked example, on a plan with a cap of 20 tracked prompts and 5 add-on slots filled:

```
25 prompts × per-prompt GEO rate = credits per run
```

The **Run Analysis** button shows the exact figure before you commit.

### Tracked prompt caps by plan

| Plan | Tracked prompts per site |
| --- | --- |
| Free | 5 |
| Bit | 10 |
| Byte | 20 |
| Infinity | 25 |
````
- **After:**
````mdx
Worked example, on Byte (a cap of 20 tracked prompts) with all 5 add-on slots filled:

```text
(20 tracked + 5 add-on) × 20 credits per prompt = 500 credits per run
```

Hover over **Run Analysis** to see the exact figure for your site before you run it.

Tracked caps and add-on slots for each plan are listed on [Plans → Tracked prompt caps](/account/plans#tracked-prompt-caps).
````
- **Why:** The cost appears in the button's tooltip. The bill is per-prompt rate × (tracked cap + stored add-ons), exactly as the code computes it. The caps table was duplicated on account/plans.
- **Source:** W/geo-agent/_components/geo-agent-site-context.tsx:197-201, 436-437; W/geo-agent/_components/geo-agent-actions.tsx:71-104; live app (GEO Agent 20 credits per prompt)

### 4. Workspace creation: the formula, plainly  — [ ] approve  [ ] reject
- **Where:** Workspace creation
- **Type:** clarity
- **Before:**
```mdx
Creating a workspace triggers a Site Audit and a GEO run, so it's charged as the sum of both. Onboarding shows the required amount and warns existing subscribers when their balance is short; the server enforces the limit regardless.
```
- **After:**
```mdx
Creating a workspace triggers a Site Audit and a GEO run, so it's charged as the sum of both: one Site Audit plus your plan's tracked-prompt cap at the GEO rate. On Byte, for example, that's 100 + (20 × 20) = 500 credits. Onboarding warns you if your balance is too low to create the workspace.
```
- **Why:** "Server enforces" is developer jargon, and a worked number helps. The formula mirrors the backend gate.
- **Source:** lib/hooks/use-workspace-create-cost.ts:29-44; ONB step-website-url.tsx:203-235; live app (feature costs)

### 5. Refund labels: blogs vs Page Agent  — [ ] approve  [ ] reject
- **Where:** Refunds
- **Type:** accuracy
- **Before:**
```mdx
A failed run is refunded automatically. You'll see the debit and the matching refund in your transaction history, and the item is marked as refunded in its own UI — a failed blog shows **Failed · refunded**.
```
- **After:**
```mdx
A failed run is refunded automatically. You'll see the charge and the matching refund in your [credit history](/account/credits#credit-history), and the item is marked as refunded where you ran it. A failed blog appears under **Couldn't finish** with *Your credits were refunded*, and a failed Page Agent fix shows **Failed · refunded**.
```
- **Why:** "Failed · refunded" is the Page Agent label; blogs show "Couldn't finish". The link uses the new heading from account/credits #5.
- **Source:** W/content-agent/studio/_components/blogs-tab.tsx:91; W/content-agent/studio/_components/website-history-panel.tsx:15

### 6. The Not enough credits dialog  — [ ] approve  [ ] reject
- **Where:** When you run out
- **Type:** accuracy
- **Before:**
```mdx
Botric blocks the run before it starts and shows a dialog with:

- What the action **requires**
- What's **available**
- The **shortfall**, broken down by component

From there you can buy an add-on pack or upgrade. Nothing is charged partially — a run either has the credits it needs or doesn't start.
```
- **After:**
```mdx
Botric blocks the run before it starts and shows **Not enough credits**: what the action requires and how many credits you're short. When you're creating a workspace, it also lists the first SEO audit and the AI Visibility (GEO) report separately.

Choose **Buy add-on credits** (active paid plans only) or **Upgrade plan**. Nothing is charged partially — a run either has the credits it needs or doesn't start.
```
- **Why:** The dialog doesn't show your available balance, and the breakdown only appears when creating a workspace.
- **Source:** D/insufficient-credits-dialog.tsx:131-177

### 7. Next steps heading and card titles  — [ ] approve  [ ] reject
- **Where:** Budgeting (end of page)
- **Type:** structure / consistency
- **Before:**
```mdx
- Re-run Site Audit after you've shipped a batch of fixes, not after each one.

<CardGroup cols={2}>
  <Card title="Your credits" icon="coins" href="/account/credits">
    Balance, history and top-ups.
  </Card>
```
- **After:**
```mdx
- Re-run Site Audit after you've shipped a batch of fixes, not after each one.

## Next steps

<CardGroup cols={2}>
  <Card title="Credits" icon="coins" href="/account/credits">
    Your balance, add-on packs and credit history.
  </Card>
```
- **Why:** The closing cards looked like part of Budgeting (engineer.md 5.1). The card uses the target page's title.
- **Source:** n/a (docs structure)

### 8. Budgeting advice  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Budgeting
- **Type:** accuracy
- **Before:**
```mdx
- Run GEO weekly rather than daily — AI answers don't move fast enough to justify more.
```
- **After:**
```mdx
- Run GEO weekly rather than daily — AI answers don't move fast enough to justify more.
```
- **Why:** Advice with no source. Plans also carry a "Weekly AI Visibility Audit" flag no page mentions; if a weekly run is scheduled automatically, say so here.
- **Source:** UNVERIFIED (app/(onboarding)/onboarding/plans/_components/plan-data.ts:95-97)

---

## reference/glossary.mdx

### 1. Description  — [ ] approve  [ ] reject
- **Where:** frontmatter
- **Type:** clarity
- **Before:**
```mdx
description: The terms Botric uses, defined.
```
- **After:**
```mdx
description: Definitions of the terms Botric uses — GEO, citations, share of voice, content gaps, tracked prompts and credits.
```
- **Why:** Too short to be a useful search snippet (engineer.md 2.1).
- **Source:** n/a

### 2. One linkable heading per term; corrected and added definitions  — [ ] approve  [ ] reject
- **Where:** whole body
- **Type:** structure / accuracy / missing
- **Before:**
```mdx
## Core terms

**GEO (Generative Engine Optimization)** — Optimizing to be named and cited in AI-generated answers, rather than to rank in a list of links.

**GEO score** — A 0–100 measure of how visible your brand is across the AI platforms your plan tests. Bands: 90–100 excellent, 80–89 good, 70–79 fair, below 70 needs improvement.

**Site Health** — A 0–100 measure of your website's technical condition, from [Site Audit](/search/site-audit). Same bands as the GEO score.

**Answer engine** — An AI system that answers a question directly instead of returning links — ChatGPT, Gemini, Claude, Perplexity, Copilot, Grok, DeepSeek, Meta AI, Mistral, Poe, and Google's AI Overview.

## Visibility terms

**Mention** — Your brand name appearing in an AI's answer.

**Citation** — One of your URLs appearing as a source for an AI's answer. Citations are harder to earn than mentions and worth more.

**Mention rate** — The share of tested prompts where your brand was mentioned.

**Share of voice** — Of all brand mentions across your tracked prompts, the proportion that were yours.

**Prompt outcomes** — The four states a prompt/platform pair resolves to — **named and cited** (no gap), **named, not cited** (content gap), **cited, not named** (positioning gap), **not mentioned** (invisible).

**Content gap** — A prompt where an AI answered without citing you — usually while citing a competitor.

**Positioning gap** — A prompt where your page was cited but your brand went unnamed.

**Brand perception** — Whether the models describe your brand the way you position it, measured against your [brand profile](/workspace/brand-profile).

## Prompt terms

**Tracked prompt** — A prompt Botric monitors on every GEO run. The set is AI-managed and refilled to your plan's cap each run.

**Add-on prompt** — A prompt you added yourself, in a fixed number of slots per site on paid plans.

**Intent type** — What the person asking wants — informational, commercial, comparison, buyer intent, branded, locational, adjacent, direct or general.

## Content terms

**Content Brain** — The consolidated context — audit, visibility, SERP and Search Console signals — the Content Agent writes from.

**Citability** — How likely a page is to be quoted as a source by an AI engine. Scored on every generated blog and by [GEO Audit](/search/geo-audit).

**Trust stack** — The corroborating signals that make a brand safe to cite — an about page, contact details, a LinkedIn presence, knowledge-graph entries.

**Hallucination bait** — Vague or contradictory content a model may reword into something factually wrong about you.

**Content decay** — Content stale enough that models prefer a more recently updated source.

## Product objects

**Organization** — Your account boundary — plan, credits, invoices and team.

**Workspace** — One brand and one website, with its own agents, reports and conversations.

**Site** — The domain inside a workspace that gets crawled and tracked.

**Knowledge source** — Content — website, file, FAQ, text, audio or video — that trains a chat agent.

**Run** / **Report** — One execution of an agent, and the saved output it produces.

## Billing

**Plan credits** — Credits granted each billing cycle. They reset at rollover.

**Add-on credits** — Credits bought as packs. They don't expire with the cycle.

**Proration** — The balancing charge applied when you change plan mid-cycle.
```
- **After:**
```mdx
Every term has its own heading, so you can link straight to it — for example `/reference/glossary#share-of-voice`.

## Core terms

### GEO (Generative Engine Optimization)

Optimising to be named and cited in AI-generated answers, rather than to rank in a list of links.

### GEO score

A 0–100 measure of how visible your brand is across the AI platforms your plan tests. Bands: 90–100 excellent, 80–89 good, 70–79 fair, below 70 needs improvement.

### Site Audit score

A 0–100 measure of your website's technical condition, from [Site Audit](/search/site-audit). Same bands as the GEO score. Monthly reports call it *Site health*.

### Answer engine

An AI system that answers a question directly instead of returning links. Botric tests five: ChatGPT, Google AI Overview, Perplexity, Claude and Gemini. Which ones run for you depends on your [plan](/account/plans).

## Visibility terms

### Mention

Your brand name appearing in an AI's answer.

### Citation

One of your URLs appearing as a source for an AI's answer. Citations are harder to earn than mentions and worth more.

### Mention rate

The share of tested prompts where your brand was mentioned. Each prompt counts once for every engine it was asked on.

### Share of voice

Of all brand mentions across your tracked prompts, the proportion that were yours.

### Prompt outcomes

Each prompt, on each engine, lands in one of four states: **Named and cited** (no gap), **Named, not cited** (content gap), **Cited, not named** (positioning gap) or **Neither** (invisible).

### Content gap

A prompt where an AI names your brand but sources its answer from someone else's page. Content gaps show up as content opportunities on [AI Visibility](/discoverability/ai-visibility/overview) and on your dashboard.

### Positioning gap

A prompt where your page was cited but your brand went unnamed.

### Visibility level

The name for your Visibility Score on the [Prompts](/discoverability/ai-visibility/prompts) page: **Unseen** (0–9), **Spotted** (10–24), **Recognized** (25–49), **Trusted** (50–74) or **Authority** (75–100).

### Brand perception

Whether the models describe your brand the way you position it, measured against your [brand profile](/workspace/brand-profile).

## Prompt terms

### Tracked prompt

A prompt Botric monitors on every GEO run. The set is AI-managed and refilled to your site's tracked cap each run.

### Add-on prompt

A prompt you add yourself, in a fixed number of slots per site on paid plans. The prompts list calls them **Fixed prompts**.

### Prompt category (intent type)

The kind of question a prompt is: **General**, **Comparison**, **Commercial** or **Branded**. Prompts built from your blog posts are tagged **Blog**.

## Content terms

### Content Agent

The plan feature behind [Blog Agent](/content/blog-agent) and [Page Agent](/content/page-agent).

### Content Brain

The consolidated context — audit, visibility, SERP and Search Console signals — the Content Agent writes from.

### Citability

How likely a page is to be quoted as a source by an AI engine. Scored on every generated blog and by [GEO Audit](/search/geo-audit).

### Trust stack

The signals that make a brand safe to cite. [GEO Audit](/search/geo-audit) grades them across five pillars: technical, identity, social, academic and consistency.

### Hallucination bait

Vague or contradictory content a model may reword into something factually wrong about you. GEO Audit flags it under **Risk flags**.

### Content decay

Content stale enough that models prefer a more recently updated source. GEO Audit flags it under **Risk flags**.

## Product objects

### Organization

Your account boundary — plan, credits, invoices and team.

### Workspace

One brand and one website, with its own agents, reports and conversations.

### Site

The domain inside a workspace that gets crawled and tracked.

### Knowledge source

Content — website, file, FAQ, text, audio or video — that trains a chat agent.

### Run

One execution of an agent, such as a Site Audit or a GEO run.

### Report

The saved output a run produces.

### Ask

A chat assistant (Beta) that answers questions about your workspace data — visibility, citations, traffic, audits and leads. Included on Byte and Infinity. See [Ask](/workspace/ask).

### Domain Overview

A lookup of any domain's organic traffic, ranking keywords and top pages, from Google data. See [Domain Overview](/search/domain-overview).

### MCP

Model Context Protocol. It lets an AI assistant such as Claude Code, Cursor or Claude Desktop read your Botric data, using a read-only API key. See [API & MCP](/account/api).

## Billing

### Plan credits

On paid plans, credits granted each billing cycle. They reset at rollover. On Free, a one-time grant.

### Add-on credits

Credits bought as packs. They don't expire with the cycle, and they're used after plan credits, oldest pack first.

### Proration

The balancing charge applied when you change plan mid-cycle.

## Next steps

<CardGroup cols={2}>
  <Card title="Core concepts" icon="diagram-project" href="/getting-started/core-concepts">
    How organizations, workspaces, sites, prompts, runs, agents and credits relate.
  </Card>
  <Card title="How credits work" icon="calculator" href="/reference/credits">
    What every action costs.
  </Card>
</CardGroup>
```
- **Why:**
  - Every term is now an `###` heading, so pages can link to `#share-of-voice`, `#mention-rate`, `#add-on-prompt` and so on (engineer.md 6.1, 8.1). The `#geo-generative-engine-optimization` anchor the engineer audit expects is kept.
  - Answer engine: Botric runs five engines, not eleven.
  - Lowest band stays "needs improvement" (decision 7).
  - Site Health → Site Audit score, matching the Search group's change (02-search #1); monthly reports still say "Site health".
  - Content gap contradicted the glossary's own Prompt outcomes and the app. "Not mentioned" is **Neither** in the app.
  - Intent type: most of the old list is retired; the four live categories plus Blog.
  - Trust stack: the old examples were removed from GEO Audit; the five pillars are what it grades now (matches 02-search).
  - New terms: Visibility level, Content Agent, Ask, Domain Overview, MCP. Run and Report are split so each has its own anchor. "Optimising" uses British spelling; the proper name keeps its spelling.
  - The page now ends with a way forward (engineer.md 5.2).
- **Source:** W/geo-agent/_components/llm-config.ts:79-82, 180-199; W/geo-agent/_components/geo-hero-score-card.tsx:19-52; W/geo-agent/_components/mention-state.ts:37-70, 150-192; W/geo-agent/_components/intent-config.ts:10-31; W/geo-agent/_components/visibility-level.ts:14-20; W/geo-agent/_components/geo-agent-prompts-sheet.tsx:353; W/geo-agent/_components/geo-agent-site-context.tsx:197-201; W/geo-audit/_components/geo-audit-sections.tsx:86-127, 250-304; app/(dashboard)/monthly-report/_components/human/site.tsx:50; lib/workspace-nav.ts:174-184; live app (5 engines; Prompts visibility tiers; Prompt Research 4 types; Plans: Ask AI and MCP on Byte and Infinity); tasks/content-review/02-search.md #1, Trust stack

---

## reference/troubleshooting.mdx

### 1. Description and a lead  — [ ] approve  [ ] reject
- **Where:** frontmatter and top of page
- **Type:** clarity / structure
- **Before:**
```mdx
description: Common problems and how to resolve them.
icon: wrench
---

## Sign-in
```
- **After:**
```mdx
description: Fixes for common Botric problems — sign-in, onboarding, failed runs, credits, the chat agent, integrations and billing.
icon: wrench
---

Problems grouped by area. If none match, [contact support](/account/contact-support).

## Sign-in
```
- **Why:** The description lists the page's own sections, which helps search, and the page opened straight on an H2 (engineer.md 2.1, 6.4).
- **Source:** n/a

### 2. Manual retries; Crawl readiness, not AI Crawlability  — [ ] approve  [ ] reject
- **Where:** Onboarding → Botric couldn't read my website
- **Type:** accuracy
- **Before:**
```mdx
    The brand step retries automatically, and the competitors step has its own retry. If it keeps failing, your site may be blocking crawlers — check that with [Site Audit → AI Crawlability](/search/site-audit) once your workspace exists. You can enter the brand details manually and continue.
```
- **After:**
```mdx
    On the Brand Context step, choose **Try again**, or fill in the details by hand and continue. The Competitors step also has **Try again** and lets you add competitors yourself. If it keeps failing, your site may be blocking crawlers. Once your workspace exists, check **Crawl readiness** on the [Site Audit Overview tab](/search/site-audit#overview).
```
- **Why:** Both retries are manual. Crawl readiness is a section of Site Audit → Overview; AI Crawlability is a scoring category, not a tab.
- **Source:** ONB/step-brand-details.tsx:346-356; ONB/step-competitors.tsx:180-189; live app (Site Audit Overview: Crawl readiness, View robots.txt); search/site-audit.mdx `### Overview`

### 3. Competitors: Search again  — [ ] approve  [ ] reject
- **Where:** Onboarding → No competitors were found
- **Type:** accuracy
- **Before:**
```mdx
    Usually a too-vague brand summary or an unusual niche. Go back to the brand step, sharpen the summary and core topics, and the competitor search will re-run. You can also add competitors manually.
```
- **After:**
```mdx
    Usually a too-vague brand summary or an unusual niche. Go back to the Brand Context step and sharpen the summary and topics, then choose **Search again** on the Competitors step. You can also add competitors yourself.
```
- **Why:** Uses the real step name and button label.
- **Source:** ONB/step-competitors.tsx:183-189; ONB/onboarding-sidebar.tsx:40-41

### 4. Remove the page-list problem  — [ ] approve  [ ] reject
- **Where:** Onboarding → The page list is empty
- **Type:** accuracy
- **Before:**
```mdx
  <Accordion title="The page list is empty">
    Botric couldn't crawl internal links. Use the step's **retry**. If your site is a single-page app, confirm a sitemap is published.
  </Accordion>
```
- **After:**
```mdx
```
- **Why:** Onboarding no longer has a page-selection step; Botric picks the pages itself (see 01-get-started).
- **Source:** ONB/onboarding-flow.tsx:836-838, 896-899, 1010-1011

### 5. Abandoned at the plan step  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER
- **Where:** Onboarding → I abandoned onboarding at the plans step
- **Type:** accuracy
- **Before:**
```mdx
    Nothing was created — that's deliberate. Start onboarding again from **Add workspace**.
```
- **After:**
```mdx
    Nothing was created — that's deliberate. Start onboarding again from **Add workspace**.
```
- **Why:** A brand-new account has no workspace, so there's no switcher and no **Add Workspace**. Suggested once confirmed: "Nothing was created — that's deliberate. Sign in again and you'll go back to onboarding, where **Choose Plan** is the last step." The redirect for a user with no workspace needs confirming.
- **Source:** UNVERIFIED (expert.md "Facts that could not be verified" #19)

### 6. The Not enough credits dialog  — [ ] approve  [ ] reject
- **Where:** Credits → A run was blocked for insufficient credits
- **Type:** accuracy
- **Before:**
```mdx
    The dialog shows what's required, what's available and the shortfall. Buy an add-on pack or upgrade. See [How credits work](/reference/credits).
```
- **After:**
```mdx
    The **Not enough credits** dialog shows what the action requires and how many credits you're short. Choose **Buy add-on credits** (active paid plans only) or **Upgrade plan**. See [When you run out](/reference/credits#when-you-run-out).
```
- **Why:** The dialog doesn't show your available balance. The link lands on the right section.
- **Source:** D/insufficient-credits-dialog.tsx:131-177

### 7. Link to the GEO billing rule section  — [ ] approve  [ ] reject
- **Where:** Credits → A GEO run cost more than I expected
- **Type:** structure
- **Before:**
```mdx
    Runs bill the full tracked-prompt cap plus your add-on prompts, not the visible prompt count. See [the GEO billing rule](/reference/credits).
```
- **After:**
```mdx
    Runs bill the full tracked-prompt cap plus your add-on prompts, not the visible prompt count. Hover over **Run Analysis** to see the cost before you run. See [the GEO billing rule](/reference/credits#the-geo-billing-rule).
```
- **Why:** A link named after a section should land on it (engineer.md 5.4), and the tooltip tells readers the cost up front.
- **Source:** W/geo-agent/_components/geo-agent-actions.tsx:71-104

### 8. Free credits don't refill  — [ ] approve  [ ] reject
- **Where:** Credits → My credits disappeared at the start of the month
- **Type:** missing
- **Before:**
```mdx
    Plan credits reset each billing cycle and don't carry forward. Add-on credits do carry forward — check the split on [Credits](/account/credits).
```
- **After:**
```mdx
    Plan credits reset each billing cycle and don't carry forward. Add-on credits do carry forward — check the split on [Credits](/account/credits). On Free, credits are a one-time grant of 800 and don't refill.
```
- **Why:** A common question from Free users.
- **Source:** live app (Plans: Free 800 one-time); S/subscription/_components/subscription-content.tsx:1001-1002

### 9. Failed knowledge items: real banner and button  — [ ] approve  [ ] reject
- **Where:** Chat agent → Some knowledge items failed to train
- **Type:** accuracy
- **Before:**
```mdx
    The Knowledge tab flags them. Retry those items; if a file keeps failing, re-save it in a supported format (PDF, DOCX, PPTX, TXT, MD).
```
- **After:**
```mdx
    The agent page shows **Some knowledge source items failed to train**. Choose **Manage Sources** to review them. If a file keeps failing, re-save it in a supported format (PDF, DOCX, PPTX, TXT, MD).
```
- **Why:** There's no per-item retry; the banner points to Manage Sources.
- **Source:** W/chat-agent/[chatbotId]/_components/knowledge-status-banner.tsx:163-171

### 10. FAQ retry labels  — [ ] approve  [ ] reject
- **Where:** Chat agent → FAQ generation failed
- **Type:** accuracy
- **Before:**
```mdx
    The FAQs tab offers **Regenerate**. Generation needs trained knowledge sources — confirm training completed first.
```
- **After:**
```mdx
    The agent page shows **FAQ generation failed** with a retry option, and the FAQs tab offers **Retry Generation**. Generation needs trained knowledge sources — confirm training completed first.
```
- **Why:** Uses the real labels.
- **Source:** W/chat-agent/[chatbotId]/_components/knowledge-status-banner.tsx:147-150; W/chat-agent/[chatbotId]/_components/faqs-tab.tsx:345-355

### 11. Where Show Branding lives  — [ ] approve  [ ] reject  — NEEDS PRODUCT OWNER (plan gate)
- **Where:** Chat agent → Botric branding is still showing
- **Type:** accuracy
- **Before:**
```mdx
    **Show branding** is a per-agent toggle on **Info & Appearance**, and requires a plan with custom branding.
```
- **After:**
```mdx
    **Show Branding** is a per-agent toggle under **Info & Appearance → Advanced Settings**. Turn it off and choose **Save Changes**. It requires a plan that includes Custom Branding — see [Plans](/account/plans).
```
- **Why:** Exact label and location. The plan requirement is kept (Custom Branding is a plan row: Bit and up), but the frontend doesn't gate the toggle, so confirm it's enforced.
- **Source:** W/chat-agent/[chatbotId]/_components/info-appearance-tab.tsx:1705-1720; live app (Chat Agent Info & Appearance sub-sections; Plans: Custom Branding)

### 12. Exact tile label  — [ ] approve  [ ] reject
- **Where:** Integrations
- **Type:** accuracy
- **Before:**
```mdx
  <Accordion title="An integration tile shows Upgrade">
```
- **After:**
```mdx
  <Accordion title="An integration tile shows Upgrade to unlock">
```
- **Why:** Matches the tile's text.
- **Source:** W/integrations/_components/integrations-client.tsx:230

### 13. Paid actions blocked: labels and the quickest fix  — [ ] approve  [ ] reject
- **Where:** Access and billing → Paid actions are blocked
- **Type:** accuracy
- **Before:**
```mdx
    Your subscription is **payment due** or **expired**. Update your card and settle the outstanding invoice in [Subscription](/account/subscription).
```
- **After:**
```mdx
    Your subscription is **Payment Due** or **Expired**. Use the chip in the top bar — **Fix** opens the payment dialog, **Resubscribe** opens Plans — or go to [Subscription](/account/subscription).
```
- **Why:** Matches the UI labels and points to the quickest route.
- **Source:** D/subscription-status-chip.tsx:53-83; S/subscription/_components/subscription-content.tsx:76-77

---

## New pages

### account/api.mdx — API & MCP (Beta)  — [ ] approve  [ ] reject
- **Status:** written (`/Users/raiya/Desktop/botric/docs/account/api.mdx`). Not yet in `docs.json`; add `"account/api"` after `"account/manage-admins"` in the Account & Billing group.
- **Type:** Reference + how-to. Frontmatter: `title: API & MCP`, icon `key`.
- **Covers:** plan availability (Byte and Infinity; **Upgrade to Byte** otherwise), what a read-only key can read, creating a key (name up to 64 characters, **All workspaces** or one workspace, shown once, **Done**), the keys table (Name · Key · Access · Created · Last used), revoking (**Revoke key**, can't be undone), paused keys after a downgrade, the four Connect options (Claude Code, Cursor, Claude Desktop over MCP; REST API over HTTP), the `claude mcp add …` pattern with `<API host>` and `YOUR_API_KEY` placeholders and an instruction to copy the exact command from the page, REST basics (GET only, JSON, paged, **API reference**), Usage card and the 120 requests/minute per key limit, Next steps.
- **No staging host, no real key, no personal data.** Uses only `<Info>`, `<Steps>`, `<Warning>`, `<Note>`, `<CardGroup>`/`<Card>` and one `bash` code block; no raw `<strong>` or inline `<svg>`.
- **Source:** live app (Settings → API & MCP; Plans: MCP & API access on Byte and Infinity); lib/workspace-nav.ts:178; S/api/_components/api-settings-content.tsx:44-65, 100-300; S/api/_components/create-api-key-dialog.tsx:32, 92-196; S/api/_components/connect-panel.tsx:46-273; S/api/_components/code-block.tsx:29; S/api/_components/usage-card.tsx:11-43
