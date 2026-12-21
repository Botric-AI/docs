# Docs redesign — Direction C (search-first, dark)

Mockup: https://claude.ai/artifact/Y8eVTjrKPVKHCSoWgJCpuU (artboard "C · Search-first home (dark)")
Source of tokens: `new-saas/DESIGN.md` (dark tokens: bg `hsl(220 14% 4%)`, card `hsl(220 14% 6%)`, border `hsl(220 10% 16%)`, primary `hsl(212 100% 63%)`, muted text `hsl(220 9% 65%)`).

## Plan

### 1. Global config — `docs.json`
- [x] Fonts: `heading` Onest (500–700), `body` DM Sans; code stays JetBrains Mono via CSS
- [x] Colors: primary/light/dark from design-system blues (light `#3B82F6`-ish token, dark `hsl(212 100% 63%)` → hex)
- [x] `background.color`: dark `#090A0C` (hsl 220 14% 4%), light `#FFFFFF` (white reads better than #F5F5F5 for long guides)
- [x] `appearance.default`: `"system"`, toggle kept (user decision 2026-12-21) — both light and dark must look finished
- Scope: whole site, not just home (user decision 2026-12-21)
- [x] Theme: test `willow` vs `maple`/`almond` locally; keep whichever needs least CSS override
- [x] Navbar: Book a walkthrough + Support links, primary button "Open app" (no separate Guides/Reference tabs — docs has one tab)

### 2. Global styling — `style.css`
- [x] Replace placeholder `.logo-image` rule
- [x] Cards: flat, 1px border, 12px radius, hover border lighten (no shadow)
- [ ] ~~Callouts restyle~~ — skipped: Mintlify defaults already read well in both modes
- [x] Sidebar: right border only via `[data-layout-item="sidebar"]`; maple's own active state already uses the primary blue
- [x] Code/kbd: JetBrains Mono
- [x] Light-mode equivalents so toggle still looks right

### 3. New home — `index.mdx` (`mode: "custom"`)
- [x] Hero: "Product manual" pill, H1 "How can we help?", subline
- [x] Search box that opens Mintlify's built-in search (verify feasibility; fallback = styled button + navbar search)
- [x] Suggestion chips → real pages (credits, integrations/GA4, chat-agent deploy, glossary)
- [x] "Browse by area" grid: 6 areas with real guide counts
- [x] Quickstart card + Popular list
- [x] Add `index` to nav; keep `introduction` as Welcome page

### 4. Verify
- [x] `mint dev` locally, check in Chrome (claude-in-chrome): home, a long guide page, a page with Steps/Accordion/Cards, dark + light, 390px mobile
- [x] `mint broken-links`
- [x] Visual comparison vs mockup (Chrome, by eye)

## Review
- Theme switched willow → maple (closest to mockup; sidebar stays on custom-mode home — acceptable, keeps nav reachable).
- docs.json: Onest headings, DM Sans body, design-system blues, bg #FFFFFF / #090A0C, appearance "system" with toggle, navbar links + "Open app" primary button; global anchors removed (moved to navbar).
- index.mdx: new custom-mode home matching artboard C. Gotcha: Mintlify MDX dropped raw `<strong>` and `<circle>` inside JSX blocks → use spans + `<Icon>`.
- search-trigger.js: hero box opens built-in search (verified; local dev shows "run mint login" — expected).
- Verified in Chrome: home + /introduction + /reference/troubleshooting, dark + light, 390px mobile. `mintlify broken-links`: clean.
- Not committed yet (branch docs-redesign-c).

---
# Content pass (2026-12-21)
- [x] Audits: tasks/content-audit/expert.md (333 findings), engineer.md (48), merged in tasks/content-audit.md
- [x] Live staging app sweep (read-only): tasks/content-audit/live-app-facts.md — settled 9 of 10 open decisions
- [x] 7 groups drafted by documentation-expert agents, applied mechanically (exact-match, fails if any Before not unique): 01 Get Started 41, 02 Search 14, 03 Visibility 35, 04 Content 22, 05 Workspace 36, 06 Support 55, 07 Account+Reference 66 = 269 changes; 13 product-owner items kept as-is
- [x] New pages: workspace/ask, search/domain-overview, account/api
- [x] Navigation regrouped to match app sidebar (Workspace / Search / Visibility / Content / Customer Support / More / Account & Billing / Reference); URLs unchanged
- [x] Home cards updated (fixed "6 guides" bug), stale-term sweep, prompt terminology unified ("fixed prompts")
- [x] .mintignore keeps tasks/ and .claude/ out of the published site
- [x] Table CSS fix: Mintlify's 150px cell min-width hid the Infinity column on Plans
- [x] Verify: broken-links clean; all 46 pages return 200 with no render errors; spot-checked Ask, Plans, API & MCP, Glossary in Chrome (dark)
- [ ] Not committed (user instruction)
- Open items: tasks/content-review/OPEN-ITEMS.md

- [x] Screenshots (2026-12-21): 35 images captured from st-app via Chrome, cropped with sips, inserted as <Frame><img> with alt text; PII masked in-page before capture; all paths return 200 in preview
- [x] Fixed: code-block Ask Assistant button + empty assistant panel hidden; pagination description hidden (was truncating)
