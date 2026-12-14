# harrisons-app-shell

Cursor skill + templates for the **Harrisons Sabah** standard internal app UI.

Matches the light “ledger” look used by Sales Order View Middleware: thumb nav, brand mark, login cover, spinning page-loading overlay, and a footer with **copyright**, **release notes**, and **version**.

## What’s inside

| Path | Purpose |
|------|---------|
| `SKILL.md` | Cursor skill instructions |
| `DESIGN.md` | HARUI visual contract (from Sales Order middleware) |
| `assets/harrisons-mark.png` | Brand mark for `public/` |
| `templates/globals.css` | CSS tokens + `.book` / `.thumb` / `.cover` / `.release` / `.page-loading` |
| `templates/ReleaseFooter.tsx` | Footer component |
| `templates/PageLoading.tsx` | Faded overlay + spinning brand mark for page loads |
| `templates/release.ts` | Changelog data shape |
| `templates/AppShell.tsx` | Thumb-nav shell example (React Router) |
| `templates/LoginPage.tsx` | Cover login example |
| `templates/UsersPage.tsx` | Super-admin user management example |

## Install (Cursor skill)

### Personal (all projects)

```powershell
git clone https://github.com/carrick87/harrisons-app-shell.git "$env:USERPROFILE\.cursor\skills\harrisons-app-shell"
```

```bash
git clone https://github.com/carrick87/harrisons-app-shell.git ~/.cursor/skills/harrisons-app-shell
```

### This repo only

```bash
git clone https://github.com/carrick87/harrisons-app-shell.git .cursor/skills/harrisons-app-shell
```

### Update

```bash
cd ~/.cursor/skills/harrisons-app-shell   # or .cursor/skills/harrisons-app-shell
git pull
```

Then in Cursor: `/harrisons-app-shell` or ask to **apply Harrisons app shell**.

## Apply to an app (agent or manual)

1. Copy `assets/harrisons-mark.png` → `public/harrisons-mark.png`
2. Merge `templates/globals.css` into your global stylesheet (includes `.page-loading`)
3. Add `release.ts` + `ReleaseFooter` and wire into layout + login
4. Add `PageLoading` and use it for page-level loading states
5. Restyle shell + login to use `.book` / `.thumbs` / `.cover`
6. (Optional) Add Users admin for Leave App–authenticated apps
7. Build:

```bash
npm run build
npm run dev
```

## Design tokens

- Background `#f8fafc` · Foreground `#020617` · Accent `#0369a1`
- Footer: `© Harrisons Sabah Sdn Bhd <year>` · Release notes · `vX.Y.Z`

## License

UNLICENSED — internal Harrisons / Carrick use.
