# Molecules

## Task row: `.ds-slot > .ds-task` (observed, the original)
- **Purpose:** one thing to do. The benchmark for everything else.
- **Anatomy:** checkbox · time pill? · title button (+ detail line?) · end: Add time?, New?, list name
- **Tokens:** task-pad-*, radius-card, shadow-raised, shadow-hover, accent
- **Variants:** with time · past · routine (detail) · just added. Density: `.is-compact` on the tray (44px rows)
- **States:** hover (lift, Add time appears) · focus on each part · selected (blue ring) · done (muted, struck, regular weight)
- **Motion:** shadow, tick and Add time opacity
- **Accessibility:** four separate controls at most. The row itself isn't clickable; the title opens details.
- **Responsive:** its own container. Below 27.5em, list name and Add time move to a second line at 56px. Titles wrap, never truncate.
- **API:** `title`, `list`, `time?`, `past?`, `detail?`, `done?`, `isNew?`, `selected?`, `onToggle`, `onOpen`, `onTimeClick`
- **Composition:** always inside a tray.
- **Constraints:** don't restyle it or add parts. No avatars, priorities or progress.
- **Correct:** checkbox, "4:30 pm", "Haircut", "House". **Incorrect:** edit and delete icons at the end.

## Field: `.ds-field` (derived)
- **Purpose:** a label, a control and help. **Anatomy:** label · input or chips · hint or error
- **Tokens:** space-8, text-muted, danger. **Variants:** text · multi-line · chips (`<fieldset>`)
- **States:** those of the input. The error replaces the hint.
- **Responsive:** always stacked. **API:** `label`, `hint?`, `error?`, `children`
- **Constraints:** one hint line. Mark optional fields, not required ones.
- **Correct:** "Write something first, then add it." **Incorrect:** "Invalid input".

## Search: `.ds-search` (derived)
- **Purpose:** find or go to something. **Anatomy:** 20px search icon inside a text input
- **Tokens, states:** the input's. **Accessibility:** `aria-label`, because there's no visible label.
- **Responsive:** full width. **API:** `value`, `onChange`, `label`
- **Constraints:** only for searching, not for adding.
- **Correct:** at the top of ⌘K. **Incorrect:** as decoration in a page header.

## Choice chips: `.ds-chips > .ds-chip` (extension E5)
- **Purpose:** pick one of 2-6 short options. **Anatomy:** hidden radio · label
- **Tokens:** target-size, radius-button, surface-control, accent
- **States:** hover · focus (ring outside the blue one) · selected (white, blue ring). Always one selected.
- **Accessibility:** arrow keys move, Tab leaves. **Responsive:** wraps.
- **API:** `name`, `options`, `value`, `onChange`, `legend`
- **Constraints:** not for navigation, filters or multi-select. More than 6 needs Search.
- **Correct:** Today, Tomorrow, This weekend, No date yet. **Incorrect:** page tabs.

## Nav item: `.ds-nav-item` (extension E5)
- **Purpose:** go to a page, or open an area. **Anatomy:** 20px icon or chevron · label · count?
- **Tokens:** target-size, radius-card, shadow-raised
- **Variants:** link · area (`<button aria-expanded>`) · `is-sub`
- **States:** hover (grey fill) · focus · current (white and raised, like a row on its tray)
- **Responsive:** labels wrap. **API:** `label`, `href`, `icon`, `count?`, `current?`
- **Constraints:** current is not blue: it's a place, not a selection. Two levels at most.
- **Correct:** "Everything · 3 not sorted". **Incorrect:** a red badge.

## Group header: `.ds-group-head` (derived)
- **Purpose:** name and collapse a set of rows. **Anatomy:** chevron · heading · count · one small button?
- **Tokens:** target-size, text-15, weight-semibold. **States:** hover · focus · open and closed
- **Accessibility:** a heading that contains the button. **Responsive:** heading wraps, button stays.
- **API:** `title`, `count`, `open`, `onToggle`, `action?`
- **Constraints:** Today's groups don't collapse; use a plain heading there.
- **Correct:** "Not sorted yet 3 [Sort them]". **Incorrect:** two buttons.

## Detail line: `.ds-line` (derived)
- **Purpose:** one fact and a way to change it. **Anatomy:** `dt` name · `dd` value · `dd.is-action` small button
- **Tokens:** input-height, border-hairline. **States:** the button's.
- **Accessibility:** inside `<dl>`; the button is named "Change time". **Responsive:** wraps.
- **API:** `name`, `value`, `onChange`
- **Constraints:** values are words, not controls. If empty, "None" and "Add".
- **Correct:** "Repeats · Every Sunday · Change". **Incorrect:** an inline dropdown.

## Toast: `.ds-toast` (extension E4)
- **Purpose:** say what just happened and offer Undo. **Anatomy:** sentence · up to 2 small buttons
- **Tokens:** surface-raised, shadow-hover, radius-card. **Variants:** none: no success or error colors.
- **Motion:** none in 0.1. **Accessibility:** `role="status"`; stays at least 6 seconds, and while hovered or focused.
- **Responsive:** buttons wrap below. **API:** `message`, `actions`
- **Composition:** bottom center of the page, one at a time.
- **Correct:** "Added to Tomorrow at 3:00 pm [Show me] [Undo]". **Incorrect:** "Success!"

## Nudge: `.ds-raised.ds-nudge` (derived)
- **Purpose:** a suggestion that can be ignored. **Anatomy:** sentence · 1-3 small buttons, the last one quiet
- **Tokens:** surface-raised, shadow-raised. **States:** the buttons'. It doesn't lift: it isn't clickable.
- **Responsive:** buttons wrap below. **API:** `message`, `actions`
- **Composition:** in a tray, above the lists. One visible at a time.
- **Constraints:** always includes a way to dismiss.
- **Correct:** "From yesterday: Fix nav hover states". **Incorrect:** "You missed 4 tasks!"
