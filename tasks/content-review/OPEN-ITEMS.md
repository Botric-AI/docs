# Open items after the content pass (2026-12-21)

All changes are applied in the working tree (not committed). Per-group changelogs: 01–07 in this folder.

## Needs product owner (current docs text was kept)
- Roles: does an Admin role exist, and what does each role control (profile.mdx, manage-admins.mdx)? Do invitees get every workspace? Do pending invites use a seat? Does a removed member's work stay?
- Account setup: are Google and email sign-ups with the same address one account?
- Plans: one trial per organization? How downgrades work (docs say: contact support)? Downgrade warning wording.
- Invoices always in USD?
- Site Audit: no screen deletes a site any more — remove the "Deleting a site" warning or say where it lives?
- GEO Audit: does it cost credits? (not on the live Credits page)
- Prompt Research: which plans include it (docs keep "paid-plan feature")?
- Blog Agent: "allow a couple of weeks before expecting a citation" — keep?
- Chat agent: is Brand Color pre-filled from Brand Profile? Is Show Branding plan-gated? Is `allow="microphone"` needed for voice? WhatsApp/Slack/Telegram "planned" section — keep?
- Knowledge Source: audio/video "transcribed and indexed"; deleting an item stops answers immediately; FAQ edit/regenerate — confirm.
- Reference/credits: "Run GEO weekly" advice and whether plans include a scheduled weekly run.
- Troubleshooting: where a user lands after abandoning onboarding at Choose Plan.

## App bugs / inconsistencies for the product team (docs not changed to match)
- Score band: dashboard says "Poor", AI Visibility says "Needs improvement" for the same score. Docs use "Needs improvement".
- Conversations upgrade prompt says "Byte and Infinity", but the gate is open on every paid plan (useSubscriptionGate: false on Free, true on paid). Docs say Bit and up.
- Yearly saving: Plans toggle shows Bit "Save 20%", Subscription says "Save up to 17%". Docs give no percentage.
- Workspace ⋯ menu says "Delete project" (should be "Delete workspace").
- Domain Overview: "Includes subdomains" note shows when scope is "Domain only" (overview-metrics.tsx:11).
- Support hours shown in EST next to a +91 phone number.

## Not done in this pass
- Shared snippets for facts repeated across pages (GEO billing rule, credits table, roles table). Repeated text was corrected in place, not consolidated.
- Screenshots: 36 placeholders replaced with real staging screenshots (images/, personal data masked: name, email, org name, other workspaces' names/logos, card digits, API key, test chat-agent name). Still placeholders: onboarding step 1 (needs a new workspace) and invoices (real billing history).
