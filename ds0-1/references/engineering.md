# Engineering

Plain HTML and CSS, no dependencies. That's what the original component was built with.

## Set up
1. Copy `assets/ds0.1.css` into the project. Load Inter 400, 500 and 600.
2. Put `class="ds"` on `<body>`.
3. Copy markup from `examples/`. Inline icons from `assets/icons/` as `<svg class="ds-icon" viewBox="0 -960 960 960" aria-hidden="true">`.

## Conventions
- Classes: `ds-block`, `ds-block-part`. Variants and forced states are `is-*`.
- Real state comes from the browser or ARIA (`:checked`, `:disabled`, `aria-current`, `aria-expanded`). `is-hover`, `is-focus` and `is-pressed` exist only for spec sheets.
- No raw colors in component rules. `python3 scripts/build_tokens.py --check` enforces it.
- One-off optical values (the pill's 3px icon gap, -9px target inset) stay next to the part they belong to.
- Rows respond to their container, page layouts to wrapping. Add a media query only for behaviour that depends on the device.

## Changing a token
Edit `references/tokens.json`, run `python3 scripts/build_tokens.py`, then validate. Never edit the generated `:root` block.

## Other stacks
Follow the project's own stack. Keep the CSS file as the source and wrap the markup, keeping class names and ARIA. In React, a Task row is `<TaskRow title list time? past? detail? done? isNew? selected? onToggle onOpen onTimeClick />`. In Tailwind, map theme values to these CSS variables instead of copying numbers. Don't add a component library for something already here.

## Browser needs
`:has()`, container queries, `<dialog>`, `translate`. All current major browsers support them.
