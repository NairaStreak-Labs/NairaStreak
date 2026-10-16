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

Pending. No PASS claim for browser layout, motion, contrast or performance yet.
