# Changelog

## Unreleased
- Choice chips: the 8px gap under the legend now comes from the CSS instead of inline styles in the examples.
- App shell on phones: the sidebar no longer stretches when the page is short.
- `check.mjs` accepts http addresses as well as files.

## 0.1 (2026-12-22)
First version, extrapolated from the Task row.

**Approved extensions**
- E1 Buttons: 44px, 100px radius, black primary, grey default, small at 28px
- E2 Text input: Task row proportions with the checkbox border
- E3 `red-600` #b3261e, for errors and permanent delete
- E4 `shadow-hover` reused for overlays; 30% black backdrop
- E5 Selected chip: blue ring. Current nav item: raised white
- E6 Disabled: control grey with muted text
- E7 20px icons; 32px page title; 24, 32 and 48 page spacing
- E8 Dialog opening: 150ms fade and .97 scale

**Owner's rules:** Material Symbols Rounded; pills 8px; buttons 100px; green for done.

**Not in 0.1:** dark theme, loading states, menus, tables, serif text, toast motion, closing motion.
