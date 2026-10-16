# NairaStreak landing story

## Inventory before implementation

- Gate: clean `sprint/stabilize`; fetched origin; `SPRINT_MERGED` printed.
  Created `feat/landing-story` from origin/main. Never push this task.
- Read DESIGN.md, docs/BRAND_IDENTITY.md, docs/DESIGN_GUIDELINES.md, docs/PRD.md,
  docs/DECISIONS.md and docs/SECURITY_PRIVACY.md. Current task overrides older
  working-name, emoji, and styling defaults.
- Installed skills listed: brandkit, design-taste-frontend, design-taste-frontend-v1,
  find-skills, full-output-enforcement, gpt-taste, high-end-visual-design,
  image-to-code, imagegen-frontend-mobile, imagegen-frontend-web, impeccable,
  industrial-brutalist-ui, minimalist-ui, playwright-cli, redesign-existing-projects,
  stitch-design-taste. No skills installed. No img2threejs used.
- Loaded design-taste-frontend for editorial composition and redesign checks,
  impeccable for accessibility/hardening guidance, and playwright-cli for browser
  verification guidance (the latter two already read earlier in this session).
  No exact installed frontend-design or taste-skill names. Native HTML/CSS/JS and
  authored SVG follow the user brief over conflicting skill package defaults.
  Impeccable's context launcher is not run because its possible download is outside
  this task's allowed destinations; existing project context is read directly.
- Supabase Auth manages accounts; PostgreSQL stores signed-in goals and entries.
  localStorage stores user/goal cache, preferences and inherited local entries.
  Legacy savings500k keys are preserved. The software does not hold/move money,
  connect to banks or automatically debit accounts. Browser notifications at
  selected times require permission and an open app; they stop after a qualifying
  saving. No guaranteed background reminder delivery.
- Existing landing: hero plus nine section elements. Chrome 154 at 390x900 measured
  8,463px = 9.40 screen-heights. Before screenshot in ignored qa-report/.
- Baseline: index.html 214,019 bytes, directly referenced local assets 61,478 bytes;
  combined static inventory 275,497 bytes, excluding external Supabase SDK and
  CSS-referenced brand images. This is uncompressed size, not network transfer size.
- Attached reference image visually inspected. Use sage field, serif typography,
  warm gold windows, architectural object and sparse step navigation only; no
  copied branding, claims, avatars or social proof. No raster asset required.
- `npm test` before changes: 20 passed, 0 failed.
- Playwright install attempt timed out. Installed Chrome 154 is available through
  localhost CDP; CDP screenshots/DOM checks are not claimed as Playwright runs.

## Proposed copy (reported before implementation and commits)

1. Hero: **Make room for a little _progress_.**
   NairaStreak turns your savings goal into a daily plan you can track.
   Primary action: **Create my savings goal.**
2. Problem: **A big goal needs a steady rhythm.**
   Small, regular contributions make the next step easier to see.
3. Goal: **Give your goal a date.**
   Choose what you're saving for, how much you need and when you want to reach it.
4. Pace: **See what today asks of you.**
   Your remaining amount, divided by the days left, gives you a daily pace.
5. Habit: **One day saved. One more light.**
   Log what you saved elsewhere; seven consecutive saved days make a seven-day streak.
6. Trust: **Your progress lives here. Your money stays with you.**
   NairaStreak tracks your savings; it doesn't hold, transfer or automatically debit money.
7. Simulator/final action: **What could your small steps become?**
   Try your amount and deadline, then create your savings goal.

Label every illustration **Example**. One example object: target ₦70,000, duration
70 days, daily pace ₦1,000; day zero has no savings, day seven has ₦7,000, 10%
progress, ₦63,000 remaining and 63 days left. Shared calculations derive values.
User simulator inputs are separate from that illustrative object.

## Verification after implementation

Implementation complete locally. Overall **PARTIAL** because physical-phone
performance, Safari/Firefox, Playwright and axe are NOT VERIFIED. No push or
production deployment was performed.

| Item | Status | Evidence |
| --- | --- | --- |
| Start gate and inventory | PASS | Clean tree; fetch; SPRINT_MERGED; branch created from origin/main. |
| Proposed copy and example | PASS | Copy above reported before implementation; one frozen example object and calculations.js. |
| Native SVG story | PASS | Seven addressable windows, CSS opacity classes, perspective rotation, ground/backdrop parallax; no WebGL/canvas/video/framework. |
| Existing controls | PASS | Every original landing ID and seven simulator data bindings retained; Chrome checks exercised hero/final/nav auth triggers, simulator validation and draft handoff. |
| Responsive layout | PASS in tested Chrome | Five widths, both themes, three screenshots each; no horizontal page overflow; h1 count one; interactive targets >=44px; primary CTA above fold. |
| Motion and static story | PASS in tested Chrome | Native timeline support; forced fallback; reduced-motion final lights and no transform; page scripts disabled with readable chapters/static fallback. |
| Contrast | PASS for observed landing text pairs | Every visible landing text-node pair and field text, including error text, audited in light/dark and glass/opaque variants; minimum 6.49:1. |
| Keyboard basics | PASS in tested Chrome | Tab reached a real link with computed 3px outline; PageDown scrolled the document. Screen-reader audit NOT VERIFIED. |
| Performance budget | PASS for bytes | 18,403 uncompressed bytes added JS+CSS, below 30,000 target. No raster hero or new font request. |
| Layout shift | PASS in measured load scenarios | PerformanceObserver recorded CLS 0 in four 390px theme/glass variants. Not a universal device/performance guarantee. |
| Real-phone 60 fps | NOT VERIFIED | Desktop headless Chrome with GPU disabled is not a mid-range phone. |
| Browser coverage | PARTIAL | Chrome 154.0.8037.97 via CDP; Safari/Firefox/Playwright/axe NOT VERIFIED. |
| Regression/security checks | PASS locally | 24 Node tests; existing CSP directives/hosts unchanged except necessary inline hash; service worker only adds static assets and increments cache version. |

## Geometry and weight

Before: hero plus nine section elements. After: hero, four numbered articles,
trust section, simulator section, and final CTA section. Those blocks implement
seven narrative chapters (the final CTA completes the simulator chapter); there
are three actual section elements after consolidation.

| Width | Height used | Before landing | After landing | After screen-heights |
| --- | ---: | ---: | ---: | ---: |
| 375 | 900 | Not measured | 2,809px | 3.12 |
| 390 | 900 | 8,463px / 9.40 screens | 2,809px | 3.12 |
| 768 | 900 | Not measured | 2,231px | 2.48 |
| 1024 | 900 | Not measured | 2,575px | 2.86 |
| 1440 | 900 | Not measured | 2,519px | 2.80 |
| 375 | 667 | Not measured | 2,809px | 4.21 |

Light and dark measured equal heights at each width. At 375x667 the primary CTA
bottom was 363.5px, within the first viewport. The six-screen limit passes in the
tested mobile sizes; text scaling and arbitrary smaller viewport heights still
need separate evaluation.

| Uncompressed local inventory | Before | After |
| --- | ---: | ---: |
| index.html | 214,019 bytes | 199,794 bytes |
| Directly referenced local assets | 61,478 bytes | 79,881 bytes |
| Combined | 275,497 bytes | 279,675 bytes |
| New landing-story.js | — | 3,931 bytes |
| New landing-story.css | — | 14,472 bytes |

Combined inventory grew 4,178 bytes; new JS+CSS totals 18,403 bytes. This counts
unique direct local src/href references and the full single-file app shell. It
excludes external Supabase SDK transfer, compression, and CSS-referenced images;
it is not a measured total network download. No generated bitmap or hosted font
was added. The original unused landing CSS remains in the inherited inline sheet
to avoid an unrelated large cleanup of the application shell.

## Commands and actual results

- `git status -sb ; git branch --show-current ; git fetch origin ; git cat-file -e origin/main:docs/STABILIZE_REPORT.md && echo SPRINT_MERGED`: clean, fetched main 6e25f4d, SPRINT_MERGED printed.
- `git switch -c feat/landing-story origin/main`: success.
- `ls /home/tim/.agents/skills`: installed skill inventory above; no installs.
- `npm test > qa-report/landing-before-tests.txt 2>&1`: 20 passed, 0 failed.
- `npm install --cache ./scratch/npm-cache --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=15000`: ETIMEDOUT retrieving axe-core; Playwright not installed/run.
- `node scripts/serve-test.cjs`: local-only public-asset server started with actual Vercel headers.
- `google-chrome --headless=new --no-sandbox --disable-dev-shm-usage --disable-background-networking --disable-component-update --disable-sync --no-first-run --disable-default-apps --disable-extensions --disable-gpu --disable-crash-reporter --user-data-dir=./scratch/landing-chrome --remote-debugging-port=9222 about:blank`: isolated Chrome 154 started. No sudo required.
- `node scratch/baseline.mjs`: baseline measured 8,463px at 390x900; screenshot captured and viewed. Scratch helper used the same localhost CDP adapter now committed as scripts/browser-cdp.mjs.
- `node --check landing-story.js`: success.
- `node scripts/update-csp.cjs`: success; only the existing inline-script hash changes, no host or directive relaxation.
- `npm test > qa-report/landing-after-tests.txt 2>&1`: final 24 passed, 0 failed. Initial contract harness counted IDs inside JavaScript template strings; corrected it to inspect real landing markup. No production duplicate IDs were introduced.
- `npm run test:landing:browser > qa-report/landing-browser-command.txt 2>&1`: exit 0; all 10 width/theme combinations verified, 30 top/middle/end screenshots produced; reduced motion and opaque-glass checks passed. The audit command passed four contrast/load variants, no-JS checks, forced fallback and keyboard focus/PageDown checks.
- `git diff --check`: success at final review.
- Staged source reviewed and private-token/key-pattern scan run before each commit; no matches. This is not a replacement for the full Gitleaks scan.

Screenshots are `qa-report/story-{width}-{light|dark}-{top|middle|end}.png` and are
not committed. Representative desktop, mobile, light, dark and mid-story images
were visually inspected. JSON results and command output remain in qa-report/.

The CDP harness blocks non-local page requests. These are tests of the actual
local application UI, not live Supabase authentication, database ownership or
production deployment. Initial development harness attempts were corrected for
CDP global lexical redeclaration, numeric-string draft values, and native smooth
scroll timing before the final canonical command passed.

## Contrast ratios

Computed from rendered foreground and composited ancestor backgrounds (WCAG
relative luminance formula). RGB values below are rounded for display; ratios
use the unrounded values. Gold is decorative, not body text. This is not an axe
or assistive-technology audit. Every observed text/background combination is
listed below, including invalid-input error text.


| Foreground | Background | Ratio | Observed variants |
| --- | --- | ---: | --- |
| `#083324` | `#dbe4d7` | 10.66:1 | light glass, light opaque |
| `#083324` | `#f8faf9` | 13.27:1 | light glass, light opaque, dark glass, dark opaque |
| `#365345` | `#dbe4d7` | 6.49:1 | light glass, light opaque |
| `#365345` | `#e6ece2` | 7.06:1 | light glass |
| `#083324` | `#e6ece2` | 11.59:1 | light glass |
| `#083324` | `#edf2e9` | 12.24:1 | light glass, light opaque |
| `#9f2424` | `#edf2e9` | 6.71:1 | light glass, light opaque |
| `#f8faf9` | `#083324` | 13.27:1 | light glass, light opaque, dark glass, dark opaque |
| `#365345` | `#edf2e9` | 7.45:1 | light glass, light opaque |
| `#eef4f0` | `#0d221b` | 14.93:1 | dark glass, dark opaque |
| `#eef4f0` | `#132d23` | 13.20:1 | dark glass, dark opaque |
| `#b5c9ba` | `#0d221b` | 9.53:1 | dark glass, dark opaque |
| `#b5c9ba` | `#19372a` | 7.44:1 | dark glass |
| `#eef4f0` | `#19372a` | 11.66:1 | dark glass |
| `#eef4f0` | `#1a382b` | 11.45:1 | dark glass, dark opaque |
| `#ffb4b4` | `#1a382b` | 7.56:1 | dark glass, dark opaque |
| `#b5c9ba` | `#1a382b` | 7.31:1 | dark glass, dark opaque |


## Files changed by work item

- Inventory/copy: docs/LANDING_STORY_REPORT.md, tests/fixtures/landing-contract.json.
- Implementation: index.html (landing markup and narrow scroll/example delegation
  only; auth/app handlers retained), landing-story.js, landing-story.css,
  scripts/serve-test.cjs, sw.js, vercel.json, DESIGN.md, docs/PWA_REQUIREMENTS.md.
- Verification: tests/landing-story.test.cjs, scripts/browser-cdp.mjs,
  scripts/verify-landing.mjs, scripts/audit-landing.mjs, package.json,
  tests/fixtures/landing-contract.json, docs/TEST_PLAN.md.
- Handoff: docs/LANDING_STORY_REPORT.md, HANDOFF.md.

## Implementation details and limitations

The primary motion path uses view-timeline/animation-timeline for the house,
ground and backdrop. The IntersectionObserver fallback and preserved passive
scroll binding coalesce geometry/state work through requestAnimationFrame. Window
illumination animates opacity; rotation/parallax animate transforms. No animated
blur, snapping, scroll interception, WebGL, three.js or canvas video was added.
The mobile illustration flows normally instead of imposing a sticky scene over
chapter text. Desktop keeps the vault visible alongside the four steps.

The seven windows illustrate the first seven days of a longer goal, not a claim
that ₦7,000 completes a ₦70,000 goal. All static fallback numbers agree with the
same example; the simulator is separate and cannot silently change the story's
illustrative values. The SVG is a progress metaphor, never money custody.

All original landing IDs remain exactly once in markup. Superseded legacy display
hooks remain hidden; they are not duplicate active controls. The obsolete floating
mobile CTA is hidden because the hero and final CTA provide the action without
covering content. Existing handlers still bind to their original elements.

Remaining NOT VERIFIED: physical-phone frame rate, touch-device behavior, Safari,
Firefox, Playwright/axe, screen-reader behavior, 200% text scaling, production
landing deployment, and the complete live authenticated journey. This task made
no Supabase calls, SQL changes, legacy storage deletion, git config/remote changes,
pushes or deployment changes. Original author attribution remains in the footer.
