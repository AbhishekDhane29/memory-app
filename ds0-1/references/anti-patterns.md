# Anti-patterns

| Don't | Why | Do |
| --- | --- | --- |
| Outline a card with a solid border | Looks heavy next to the row | `ds-raised` on a tray |
| White card directly on the white page | Loses the paper-on-tray depth | Put it in a `ds-tray` |
| Tray inside a tray | Muddy greys, corners stop nesting | A heading or a divider |
| Blue links, blue primary buttons | Blue means selected | Black primary, grey default |
| Red for "late" or "was 10:00 am" | Scolds the user | Muted text |
| Green for a positive number or success toast | Green means a finished task | Plain text |
| Two primary buttons | No clear next step | One primary, the rest default or quiet |
| 100px radius on a pill or tag, 8px on a button | Breaks the owner's rule | Pills 8, buttons 100 |
| 14px, 18px or 20px text | Not in the scale | 13 or 15; change weight or grey |
| Icon-only actions in a row | People have to guess | Words, or put it in item details |
| Several hover actions on a row | Row becomes a toolbar | One; the rest in item details |
| Grey fill on something that isn't clickable | False promise | Plain muted text |
| Placeholder as the only label | Disappears while typing | `ds-label` |
| "Submit", "OK", "Confirm" | Doesn't say what happens | "Add to Tomorrow", "Delete list" |
| "Are you sure?" for things you can undo | Slows everyone down | Do it, then a toast with Undo |
| Gradients, glass, glow, illustration | Decoration | Nothing |
| Slide, bounce, stagger | Draws attention to the interface | 150ms fade or nothing |
