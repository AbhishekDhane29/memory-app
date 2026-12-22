# Templates

## App shell: `.ds-shell`
`nav.ds-tray.ds-sidebar` (240px) + `main.ds-main`. 16px page padding. When main would drop under 480px, the sidebar stacks on top. Under 48em its areas collapse behind an "Areas" button (`data-more`, toggles `.is-open`).
Order in main: page head → add field → nudges → content. One `h1`.

## List with side panel: `.ds-split`
First child is the list and grows. The second is 320px (journal or item details) and goes below when the list would drop under 400px. Don't add a third column.

## Dialog over app
`<dialog class="ds-dialog">` with `showModal()`. 520px, or the screen width minus 8px each side. Head, body, foot. For a static picture, wrap a div in `.ds-backdrop`.

## Vertical rhythm
Sections 24 apart. Heading to its tray 8. Trays in the same column 16. Rows in a tray 6.

## Pages
| Page | File | Shows |
| --- | --- | --- |
| Today | `examples/today.html` | Shell, add field, nudge, three groups, journal |
| Everything | `examples/everything.html` | Collapsible groups, day labels, selection with item details |
| Add something | `examples/add-something.html` | Dialog with field and chips |
| All components | `examples/components.html` | Every component and its states |

**Correct:** a new "Project" page is the shell, a page head, a `ds-text` paragraph and task groups.
**Incorrect:** a dashboard of equal cards. It has no order, and Today is meant to be a list.
