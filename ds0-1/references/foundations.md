# Foundations

`tokens.json` is the source. `scripts/build_tokens.py` writes it into `assets/ds0.1.css`. Each token records its source: observed, derived or approved-extension.

## Levels
`primitive` (raw values) → `semantic` (purpose) → `component` (one part). Components use semantic or component tokens. For spacing, type and weight they use primitives directly, because those scales have no second meaning.

**Names:** primitives are `family-step` (`grey-600`, `space-8`); semantic are `role-variant` (`surface-control-hover`); component are `part-property` (`task-pad-end`).

## Color
| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| surface-page | #ffffff | Page | |
| surface-sunken | #f6f6f6 | Trays | |
| surface-raised | #ffffff | Rows, cards, inputs | |
| surface-control / -hover | #efefef / #e6e6e6 | Clickable at rest / hover | |
| surface-strong | #1c1c1c | New tag, primary button | |
| text-default | #1c1c1c | Titles, values | 17.0 on white |
| text-muted | #646464 | Everything secondary | 5.9 white, 5.5 tray, 5.2 control, 4.7 control hover |
| text-on-strong | #ffffff | On strong, done, danger | 5.1 or more |
| border-control | #808080 | Edge of an empty control | 3.9 |
| border-hairline | 5% black | Divider inside a white surface | decorative |
| accent | #2b5f8a | Selected only | 6.2 on tray |
| done | #2e7d3a | Done only | 5.1 |
| danger | #b3261e | Error, permanent delete | 6.5 on white |
| focus | #1c1c1c | Focus ring | 15.8 on tray |
| backdrop | 30% black | Behind dialogs | |

## Type
Inter. Sizes in rem so they follow the user's text size.
| Role | Class | Size, weight, line, tracking |
| --- | --- | --- |
| Page title (one per page) | `.ds-page-title` | 32, 600, normal, -.02em |
| Heading | `.ds-heading` | 15, 600, 1.4 |
| Title, button, input, label | in component | 15, 500, 1.4, -.005em |
| Long text | `.ds-text`, textarea | 15, 400, 1.4 |
| Detail, meta, hint | `.ds-meta` | 13, 400, muted |
| Pill, small button | in component | 13, 600 or 500, tabular figures in pills |
| Tag | `.ds-tag` | 12, 600 |

There is no size between 15 and 32. If something seems to need one, use weight or grey.

## Spacing
Inside components: 2, 4, 6, 8, 10, 12, 16. Between page sections: 16, 24, 32, 48 (extension, page level only).
6 between rows, 8 around rows in a tray and between buttons, 12 before trailing text, 16 for a card's text inset.

## Radius
8 pill and tag · 16 card, row, input, nav item · 24 tray, dialog · 100 button, chip · circle for the checkbox only.

## Elevation
Two levels: `shadow-raised` and `shadow-hover`. Dialogs, toasts and menus reuse `shadow-hover`. The selected ring replaces the shadow.

## Sizes
Row and input 52 · target, button, nav item 44 · pill, small button 28 · checkbox 22 · icon 20 or 16.
