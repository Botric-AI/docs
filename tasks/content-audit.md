# Content audit — merged (2026-12-21)

Two read-only audits, nothing in the docs changed yet:
- `content-audit/expert.md` — wording + facts vs `new-saas` (333 findings: 90 high, 131 medium, 112 low). Every "Before" is an exact quote.
- `content-audit/engineer.md` — structure, nav, frontmatter, components, links, images (48 findings: 3 high, 16 medium, 29 low).

## Spot-check of the findings (done by me against new-saas)

| Claim | Result |
|---|---|
| Get Started page is retired, redirects to Dashboard | ✅ `w/[workspaceId]/get-started/page.tsx` — comment: "retired (its content lives in the docs)" |
| Site Audit tabs are Overview / Technical Audit / Priority Fixes / Page Reports — no "AI Crawlability" tab | ✅ `site-audit/_components/report-tabs.tsx:196-205`. **Nuance:** "AI Crawlability" still exists as a scoring category (16%, `ai-readiness-section.tsx:40`), so keep the term, just not as a tab |
| Only 5 AI engines run (not 11) | ✅ `geo-agent/_components/llm-config.ts` `ALL_ENGINE_KEYS`: ChatGPT, Google AI Overview, Perplexity, Claude, Gemini. The other names are only recognised in AI-traffic analytics |
| Dashboard sidebar says "Sign out" (docs say "Log out") | ✅ `packages/ui/src/components/app-sidebar.tsx` + confirm dialog. **Nuance:** the onboarding sidebar does say "Log out" (`onboarding-sidebar.tsx:133`) |
| "Member" described differently on two pages | ✅ profile.mdx:31 vs manage-admins.mdx:31 |
| Glossary terms are bold paragraphs, not linkable | ✅ |
| Home card "Workspace — 6 guides" lists only 5 | ✅ (my redesign bug: Analytics missing) |

Verdict: findings are trustworthy, but read "Suggested after" as a draft, not final — two of seven checks needed nuance.

## Decisions only you / the product owner can make (blocks some rewrites)

1. **GEO Audit** — retired? (code comment says so, but it's still in the sidebar). Keep, hide, or delete the page?
2. **Content Gaps** — the tab can't be reached in the app. Delete the page, or is it coming back?
3. **Get Started checklist** — retired in the app. Rewrite the docs around the Dashboard setup cards (4 cards) instead of "six tasks"?
4. **Admin role** — does it exist? Code contradicts itself.
5. **Plans** — real caps per plan. Engines per plan from code: Free = ChatGPT; Bit = + AI Overview; Byte = + Perplexity; Infinity/Custom = all 5. Confirm?
6. **Chat widget script** — app says paste in `<head>`, docs say before `</body>`. Which?
7. **Lowest score band** — "Poor" (dashboard) or "Needs improvement" (docs)?
8. **Conversations** — which plans include it?
9. **Walkthrough call** — 15 or 30 minutes?
10. **New pages** proposed: Settings → API & MCP (`account/api.mdx`), Ask, Domain Overview, Prompts. Want them?

## Proposed order (each group = one review file with Before / After / Why, you approve per change)

1. **Get Started** (first-run path is most wrong: onboarding steps, checklist, sidebar groups)
2. **Search** — Site Audit (worst page: 5 high), GEO Audit (after decision 1)
3. **Discoverability** — AI Visibility, Prompts, Content Gaps (after decision 2), Competitors
4. **Content** — Blog Agent tabs, Page Agent cost
5. **Workspace** — Dashboard, Analytics, Integrations (disconnect wording)
6. **Customer Support** — statuses, widget, channels
7. **Account & Billing** — plans, subscription, roles (after decisions 4, 5, 8)
8. **Structure pass** — shared snippets for repeated facts (GEO billing rule on 7 pages, credits table, roles table), glossary headings, page descriptions, "Next steps" endings, sidebarTitles
9. **Images** — 35 placeholders, alt text ready in engineer.md

Every rewrite keeps the current voice: plain, second person, British spelling.
