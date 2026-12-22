# Accessibility

Target: WCAG 2.2 AA. A pass from `scripts/check.mjs` is required, but it doesn't replace a screen reader test.

## Every component
- **Target:** 44x44px, including pressed. Small things extend theirs with `::before`; targets must not overlap.
- **Focus:** 2px `focus` outline, 2px offset. Never removed. Inset (-2px) only where it would touch neighbours.
- **Contrast:** text 4.5:1, control edges and icons 3:1. Recheck on every surface it sits on.
- **Color is never alone:** done also has a tick and strike-through, selected has `aria-current` and a ring, errors have an icon and words.
- **Names:** real `<button>`, `<a>`, `<input>`. Icon-only buttons need `aria-label`. Repeated buttons name their item ("Change time for Haircut").
- **Hidden actions** show on hover, on focus and always on touch.
- **Text size:** works at 200% and at 320px wide with no sideways scrolling. The pipeline board scrolls inside itself and is focusable.
- **High contrast mode:** surfaces get a real border; selection uses `Highlight`.

## Patterns
| Piece | Required |
| --- | --- |
| Lists of rows | `<ul role="list">` (Safari drops list meaning when bullets are removed) |
| Checkbox | `aria-labelledby` pointing at the task title |
| Selected row | `aria-current="true"` on the title button |
| Current page | `aria-current="page"` on the nav link |
| Expand and collapse | `aria-expanded` and `aria-controls` on the button, `hidden` on the content |
| Choice chips | Radio inputs in a `<fieldset>` with a `<legend>` |
| Field error | `aria-invalid="true"`, message linked by `aria-describedby` |
| Dialog | `<dialog>` opened with `showModal()`, labelled by its heading, `autofocus` on the first field, focus returns to the opener |
| Toast | `role="status"` in the page before the message is added. Undo must also be available elsewhere if the toast disappears |
| Search | `combobox` + `listbox`, `aria-activedescendant`, Up, Down, Enter, Esc |
| Disabled | Prefer leaving a button enabled and explaining what's missing |
