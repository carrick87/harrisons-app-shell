---
name: harrisons-app-shell
description: >-
  Applies the Harrisons Sabah standard internal-app shell: light ledger theme,
  thumb nav, brand mark, spinning page-loading overlay, release footer
  (copyright + release notes), and optional Leave App auth user management. Use
  when building or restyling a Harrisons Vite/React or Next.js internal app,
  CreditCheck, Sales Order middleware, RoomFlow-style admin UI, or when the user
  asks for Harrisons branding/footer.
---

# Harrisons App Shell

## Goal

Make a Harrisons internal web app match the **Sales Order View Middleware** look:

- Light slate background (`#f8fafc`), ink text (`#020617`), accent (`#0369a1`)
- Narrow **thumb** sidebar (`AR` / short codes + labels)
- **Harrisons** mark + product name in the rail
- Fixed **footer**: `© Harrisons Sabah Sdn Bhd YYYY` · Release notes dialog · `vX.Y.Z`
- Login **cover** page with brand mark and company name as hero
- **Page loading**: faded full-screen overlay + spinning brand mark (centered)
- Optional **Users** admin (RoomFlow-style) when Leave App auth + app_users table exist

Reference implementations:

- Theme/footer: `web.HSSB.SalesOrderViewMiddleware`
- Applied example: `web.HSSB.DMSOrdersCreditCheck`
- Users admin pattern: `web.HSSB.RoomFlow` (system_admin → `super_admin`)
- Page loading overlay: `web.HSSB.VendorClaims` (`PageLoading`)

## Do / don't

| Do | Don't |
|----|--------|
| Use CSS variables from `templates/globals.css` | Invent a dark purple dashboard theme |
| Put copyright + release notes in a shared footer | Hide version only in package.json |
| Keep brand mark + “Harrisons Sabah Sdn Bhd” on login | Use generic Inter/Roboto hero with no brand |
| Use `PageLoading` for page-level loads (not tiny inline busy text) | Plain “Loading…” paragraphs for full-page waits |
| Gate Users page to super admin | Let every employee change roles |
| Vendor private Leave App auth client for Vercel | Depend on private GitHub via SSH on Vercel |

## Workflow checklist

```
- [ ] 1. Copy assets/harrisons-mark.png → public/harrisons-mark.png
- [ ] 2. Merge templates/globals.css tokens + .book/.thumb/.cover/.release + .page-loading rules
- [ ] 3. Add lib/release.ts (CHANGELOG array, newest first) synced to package version
- [ ] 4. Add ReleaseFooter component; render in shell + login cover
- [ ] 5. Add PageLoading component; use for auth/masters/list/detail page waits
- [ ] 6. Restyle AppShell to thumb nav (codes + labels) + colophon sign-out
- [ ] 7. Restyle login as .cover with brand mark + company H1
- [ ] 8. (Optional) Users page + GET/PATCH /api/users for super_admin
- [ ] 9. SPA rewrites for /login, /users, /admin on Vercel if applicable
- [ ] 10. npm run build
```

## Install this skill

**Personal Cursor skills (recommended):**

```bash
git clone https://github.com/carrick87/harrisons-app-shell.git "%USERPROFILE%\.cursor\skills\harrisons-app-shell"
```

Or on macOS/Linux:

```bash
git clone https://github.com/carrick87/harrisons-app-shell.git ~/.cursor/skills/harrisons-app-shell
```

**Project-local:**

```bash
git clone https://github.com/carrick87/harrisons-app-shell.git .cursor/skills/harrisons-app-shell
```

**Update later:**

```bash
cd ~/.cursor/skills/harrisons-app-shell   # or project path
git pull
```

In Cursor chat: `/harrisons-app-shell` or ask to “apply Harrisons app shell”.

## Commands to run in the target app

```bash
# after copying templates
npm run build
npm run dev          # or npm run dev:split if API + Vite
```

If using Leave App auth + users table on Supabase, apply migrations before first login.

## Minimal release.ts shape

```ts
export type Release = {
  version: string;
  date: string;       // ISO YYYY-MM-DD
  dateLabel: string;  // e.g. 14 Dec 2026
  notes: string[];
};
export const CHANGELOG: Release[] = [ /* newest first */ ];
```

## Footer copy (required)

- Copyright: `© Harrisons Sabah Sdn Bhd <year>`
- Control: button **Release notes** opens `<dialog>` listing `CHANGELOG`
- Version: mono `v{CHANGELOG[0].version}`

## Page loading (required for page-level waits)

Use `templates/PageLoading.tsx` + `.page-loading*` rules from `globals.css`:

- Full-viewport faded backdrop (`color-mix` on `--color-background` + light blur)
- Centered spinning `/harrisons-mark.png` (or app brand icon via `markSrc`)
- Optional label under the mark (`Loading claim…`, etc.)
- Wire into auth bootstrap, masters/setup gates, list/detail first fetch — not every button busy state
- Honor `prefers-reduced-motion` (pulse instead of spin)

```tsx
import { PageLoading } from '@/components/PageLoading'

if (loading) return <PageLoading label="Loading…" />
```

## Users page (optional)

When the app has Leave App Firebase auth and a local users table:

- Route `/users` — super_admin only
- List employee number, name, email, role, active
- PATCH role / is_active; block self-demote and self-deactivate
- Roles typically: `super_admin` | `admin` | `user`

## Color tokens (canonical)

```
--color-primary: #0f172a
--color-accent: #0369a1
--color-background: #f8fafc
--color-foreground: #020617
--color-card: #ffffff
--color-muted: #e8ecf1
--color-muted-foreground: #475569
--color-border: #e2e8f0
--color-destructive: #dc2626
```

## Typography

- **Fira Sans** 400/500/600 for UI; **Fira Code** 400/500/600 for codes/version
- Body 15px / 1.4; titles 2rem / 600 / -0.03em
- Sheet bottom padding **5.5rem** so content clears the fixed release bar
- Full visual contract: `DESIGN.md` (HARUI) in this repo
