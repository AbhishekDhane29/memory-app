# Organisms

## Sidebar: `nav.ds-tray.ds-sidebar`
- **Purpose:** the way around the app. **Anatomy:** primary Add button · main pages · areas with lists
- **Tokens:** sidebar-width, surface-sunken, radius-tray. **States:** its nav items'.
- **Accessibility:** `<nav aria-label="Main">`. **Responsive:** stacks on top; areas collapse under 48em.
- **API:** `current`, `areas`, `counts`
- **Constraints:** three main pages. The only place with a permanent primary button; a dialog may show its own.
- **Correct:** Today, Everything, Logbook. **Incorrect:** adding Settings as a fourth page (it's reached from ⌘K).

## Task group: `section.ds-tray`
- **Purpose:** rows that belong together. **Anatomy:** group header or outside heading · `ul` of Task rows · day labels?
- **Tokens:** tray-padding, tray-gap, radius-tray. **Variants:** collapsible · plain · `is-compact`
- **States:** open · closed (`hidden`) · empty (one line of text)
- **Responsive:** each row handles itself. **API:** `title`, `items`, `open?`, `action?`
- **Constraints:** never nest trays.
- **Correct:** Next 7 days with "Monday 21" labels. **Incorrect:** one tray per task.

## Dialog: `dialog.ds-dialog` (extension E4)
- **Purpose:** one short job. **Anatomy:** heading and close · body · foot (quiet, then primary)
- **Tokens:** dialog-width, surface-sunken, shadow-hover, backdrop, radius-tray. Fields inside are white on the tray.
- **States:** open · closed. **Motion:** fade and .97 → 1 on open.
- **Accessibility:** `showModal()`, labelled by its heading, `autofocus` on the first field, Esc closes, focus returns.
- **Responsive:** full width on phones, scrolls inside. **API:** `title`, `open`, `onClose`, `children`, `actions`
- **Constraints:** no dialog on top of a dialog. If closing would lose text, keep the draft.
- **Correct:** Add something. **Incorrect:** showing a success message.

## Search or add (⌘K)
- **Purpose:** get to anything, or add it if it isn't there. **Anatomy:** dialog without a head · Search · `.ds-results > .ds-option`
- **Tokens:** the dialog's; the active option looks like the current nav item.
- **States:** active option (`aria-selected`) · no match (the "Add" option remains)
- **Accessibility:** focus stays in the input; `aria-activedescendant` moves. **Motion:** none (keyboard action).
- **Responsive:** full width. **API:** `query`, `results`, `onPick`, `onAdd`
- **Constraints:** the last option always adds what was typed.
- **Correct:** Add "port" as a task. **Incorrect:** "No results found".

## Item details: `aside.ds-tray`
- **Purpose:** everything about one task. **Anatomy:** title · `dl.ds-raised` of detail lines · primary · quiet
- **Tokens:** panel-width, radius-card. **States:** its parts'.
- **Accessibility:** labelled by its heading; selecting a row doesn't move focus here.
- **Responsive:** below the list on small screens; the row stays selected. **API:** `item`, `onChange`, `onDone`
- **Constraints:** one item at a time.
- **Correct:** Mark as done, Add to my calendar. **Incorrect:** a full edit form.

## Pipeline board: `.ds-board`
- **Purpose:** follow items through stages. **Anatomy:** columns (trays) · stage head · `.ds-raised.ds-card` · Move button
- **Tokens:** tray and raised tokens, space-12. **States:** the Move button's. Cards don't lift.
- **Accessibility:** scroll area is focusable and named. Moving works with a button, not only by dragging.
- **Responsive:** 200px minimum columns, scrolls sideways inside itself. **API:** `stages`, `onMove`
- **Constraints:** 3-5 stages. No stage colors.
- **Correct:** Saved, Applied, Interview, Closed. **Incorrect:** a red "Rejected" column.

## Logbook month: `.ds-month`
- **Purpose:** look back at closed days. **Anatomy:** stage head · weekday names · `.ds-tile` (day + 16px stamp)
- **Tokens:** surface-raised, shadow-raised, accent, tray-gap
- **States:** closed (raised button) · hover (lift) · selected (blue ring) · today · not closed (plain number)
- **Accessibility:** "16 December, closed, stamp favorite". Tiles may be narrower than 44px on phones but never under 24px wide, and are 52px tall.
- **Responsive:** always 7 columns; gap drops to 2px. **API:** `month`, `days`, `selected`, `onSelect`
- **Constraints:** this isn't a calendar. No tasks or future planning in it.
- **Correct:** a missed day is a quiet number. **Incorrect:** a red gap or a broken streak.
