# Validation

Do all of this before saying the work is done. Report what you ran and what you didn't.

## 1. Tokens
`python3 scripts/build_tokens.py --check`: CSS matches tokens, no raw colors, no unknown tokens.

## 2. Automated
In a folder with `puppeteer-core` and `axe-core` installed (development only):
`node <skill>/scripts/check.mjs page.html --shots shots`
Per page at 1280, 768, 390 and 320px: WCAG 2.2 AA and best practices, sideways scroll, cut-off text, 44px targets, closed groups hidden, dialog focus. Then focus rings, keyboard reach and 200% text.
Can't run it? Say so, and check those points by hand.

## 3. Look
Open the screenshots. Compare with the Task row in `examples/components.html`.

| Check | Pass when |
| --- | --- |
| Tokens | Every value is in `tokens.json` |
| Visual fit | Passes the five-second test in `design-dna.md` |
| Reuse | No new class does what an existing one does |
| Composition | Trays aren't nested, corners nest |
| Interaction | Hover, focus, press and selected look like the Task row's |
| Motion | 150ms, one curve, nothing with reduced motion |
| Responsive | Works at 320px and with long titles |
| Words | Buttons say what happens, nothing scolds |
| Original | The Task row is unchanged |

## 4. By hand
Try the flow with only the keyboard, then with a screen reader (VoiceOver: Cmd+F5).

## Not covered by the checker
Screen reader output, dragging, high contrast mode, and hover contrast.
