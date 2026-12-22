# Productivity app

A personal organiser in the browser, no backend. Today is a plain list of what's due; the user decides when to do it. No calendar, schedule or time blocking. A time is only a label on a task.

- **UI:** use the ds0.1 design system in `ds0-1/` (read `ds0-1/SKILL.md` first). The final look comes later through `ds0-1/references/tokens.json`, so never put colors, fonts, sizes, radii or shadows in `src/`. `src/app.css` is layout glue only.
- **Data:** change it only through `store.save(...)` in `src/data/store.ts`. It returns an undo function. If you change the shape in `types.ts`, raise `VERSION` and migrate; real data lives in the user's browser.
- **Backup:** `src/data/backup.ts` checks every field of a restored file. Change it together with `types.ts`, and keep old backups readable.
- **Wording:** plain, everyday words.
- **Before finishing:** `npm test`, `npm run build`, `npm run check:tokens`, and with the dev server running, `npm run check:ui -- "http://localhost:5173/#/today"`. `#/components` shows every component.
- `handoff-daily-notebook.md` and `design-system-brief.pdf` are old and partly outdated.
