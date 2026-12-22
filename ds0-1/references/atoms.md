# Atoms

Motion for all: see `motion.md`. Accessibility for all: see "Every component" in `accessibility.md`. Only additions are listed here. Markup: `examples/components.html`.

## Button: `.ds-btn` (extension E1)
- **Purpose:** do something. For going to a page, use the same class on an `<a>`.
- **Anatomy:** optional icon (20px; 16 in small) · label
- **Tokens:** button-height, button-pad, radius-button, surface-control, surface-strong, danger
- **Variants:** default (grey) · `is-primary` (black) · `is-quiet` (no fill) · `is-danger` (red, permanent delete only) · `is-icon` (44px circle)
- **Sizes:** 44; `is-small` 28 with a 46px target
- **States:** hover (darker fill; primary and danger lift) · focus · pressed .97 · disabled
- **Responsive:** groups wrap with `.ds-actions`. Labels never truncate.
- **API:** `variant`, `size`, `icon`, `disabled`, `onClick`
- **Composition:** primary goes last on the right in a dialog. Small only inside rows, toasts, nudges and group heads.
- **Constraints:** one primary per view. 1-3 words. No trailing icon. On a tray the grey fill is faint, so the label must read as an action by itself.
- **Correct:** "Add to Tomorrow" primary with "Cancel" quiet. **Incorrect:** "Submit" in blue.

## Checkbox: `.ds-hit > .ds-check + .ds-tick` (observed)
- **Purpose:** mark a task as done. Nothing else.
- **Anatomy:** 44px label · 22px circle, 1.5px border · 16px check
- **Tokens:** target-size, check-size, border-control, done
- **States:** default · hover (dark border) · focus · checked. No indeterminate or disabled.
- **Accessibility:** named by the task title through `aria-labelledby`. Space toggles.
- **Responsive:** fixed px size; the text beside it grows.
- **API:** `checked`, `onChange`, `labelledBy`
- **Constraints:** not for settings or multi-select: green means done.
- **Correct:** in a Task row. **Incorrect:** "I agree to the terms".

## Pill: `.ds-pill` (observed)
- **Purpose:** a small value you can change. Today that's only time.
- **Anatomy:** optional 16px icon · 13px text
- **Tokens:** pill-height, pill-pad, pill-icon-gap, radius-pill
- **Variants:** set (600, dark) · `is-past` (500, muted, "was ...") · `is-add` (500, muted, icon)
- **States:** hover · focus · pressed. No disabled.
- **Accessibility:** the label starts with the visible text: "4:30 pm, change time for Haircut".
- **Responsive:** never wraps inside itself.
- **API:** `value`, `past`, `onClick`
- **Constraints:** 8px radius even though it's clickable (the owner's rule). Not a filter and not a status.
- **Correct:** "4:30 pm". **Incorrect:** a pill reading "High priority".

## Tag: `.ds-tag` (observed)
- **Purpose:** one word that must be noticed. Only "New" exists.
- **Anatomy:** 12px white text on black, 8px radius. **Tokens:** surface-strong, text-on-strong, radius-pill
- **States, motion:** none. It isn't interactive.
- **Accessibility:** real text, read in order. **Responsive:** never wraps.
- **API:** `children`
- **Constraints:** one per row, removed after the user has seen it.
- **Correct:** "New" on the row just added. **Incorrect:** list names (use plain muted text).

## Text input: `.ds-input` (extension E2)
- **Purpose:** typing. Always inside a Field or Search.
- **Anatomy:** a Task row without its checkbox: 52px, 16px radius, checkbox border.
- **Tokens:** input-height, input-pad, border-control, radius-card, danger
- **Variants:** `<input>` · `<textarea>` (at least 104px, regular weight)
- **States:** hover (dark border) · focus · `aria-invalid` (red) · disabled (grey fill)
- **Responsive:** full width of its container.
- **API:** native attributes
- **Constraints:** never without a label. The placeholder is an example, not an instruction.
- **Correct:** placeholder "Dentist at 3". **Incorrect:** placeholder "Enter task name".

## Icon: `.ds-icon` (stated; 20px is extension E7)
- **Purpose:** help recognise a label faster.
- **Tokens:** icon-default, icon-small. Color is always inherited.
- **Variants:** 20 · `is-small` 16. **States, motion:** those of its parent; the chevron turns.
- **Accessibility:** `aria-hidden="true"`; the parent carries the name.
- **API:** `name`, `small`
- **Constraints:** Material Symbols Rounded 500, unfilled. Get others from the `@material-symbols/svg-500` package, folder `rounded/`.
- **Correct:** `add` before "Add something". **Incorrect:** a filled or colored icon.

## Text styles and Label (observed; page title is extension E7)
`.ds-page-title`, `.ds-heading`, `.ds-label`, `.ds-text`, `.ds-meta`. See the type table in `foundations.md`. Choose the heading level by structure, then the class by looks.
**Correct:** a muted 13px date above the page title. **Incorrect:** uppercase section labels.

## Divider: `.ds-divider`, `.ds-line + .ds-line` (derived)
- **Purpose:** separate lines inside one white surface. **Token:** border-hairline, the shadow's own hairline.
- **Constraints:** never between cards, rows in a tray or page sections: space does that. Decorative, so nothing may depend on seeing it.
- **Correct:** between detail lines. **Incorrect:** under the page title.
