---
name: ds0-1
description: ds0.1, the owner's personal design system, grown from one Task row. Use when designing, building, modifying, extending or reviewing any interface with ds0.1 (also written "ds0-1", "ds 0.1" or "my design system"), or when a project already loads ds0.1.css or uses ds- classes. Provides tokens, HTML/CSS components, page templates, accessibility rules and a checker. Not for projects that use another design system.
---

# ds0.1

A design system extrapolated from one component, the **Task row**. New UI must look as if the same person designed it for the same product. (`ds0-1` is only the machine name; call it ds0.1.)

## Source of truth
In this order. If two disagree, the higher one wins; tell the user.
1. The Task row: `.ds-task` in `assets/ds0.1.css`, shown in `examples/components.html`
2. `references/tokens.json`
3. Other components in `assets/ds0.1.css`
4. The reference files

## Principles
1. **Paper on a tray.** White surfaces sit on light grey. Shadow separates them, not borders.
2. **Color is information.** Blue = selected, green = done, red = error or permanent delete. Everything else is grey.
3. **Grey fill = clickable.** Plain grey text is only information.
4. **Corners nest.** Outer radius = inner radius + padding (16 + 8 = 24).
5. **Small to look at, easy to hit.** 22-28px controls, 44px targets.
6. **Quiet until needed.** Extra actions appear on hover and focus, and always show on touch.
7. **Small, fast motion.** 150ms, one curve. Nothing bounces or travels.

## Hard rules
- Use tokens for every color, radius, shadow, font size and duration. No raw values in components.
- Buttons and choice chips: 100px radius. Pills and tags: 8px. Cards, rows and inputs: 16px. Trays and dialogs: 24px.
- Icons: Material Symbols Rounded, weight 500, unfilled. 16px in pills and small buttons, 20px elsewhere.
- Text never lighter than `text-muted`. Weights 400, 500, 600 only. Inter only.
- One primary button per view or dialog. Its label says what happens ("Add to Tomorrow", not "Submit").
- Light theme only in 0.1.

## Workflow
1. **Understand** what the user needs to do and in which states (empty, error, long text, phone).
2. **Inspect** `tokens.json` and the component index below.
3. **Reuse** a component as it is.
4. **Compose** existing ones if no single component fits.
5. **Name the gap** if composing fails.
6. **Propose** the smallest extension and **wait for approval** (format below).
7. **Build** with `assets/ds0.1.css`. Copy markup from `examples/`.
8. **Validate** with `references/validation.md`. Render it and look at it beside the Task row.
9. **Record** approved additions in `tokens.json`, the matching reference file and `CHANGELOG.md`.

## Which component
| Need | Use |
| --- | --- |
| Something to do or tick | Task row in a tray |
| Action | Button; small button inside rows, toasts and nudges |
| Pick one of a few | Choice chips |
| Time on a task | Pill |
| Status word | Tag |
| Typing | Text field; Search to find things |
| Move between pages | Nav item in Sidebar |
| Collapsible set of rows | Task group |
| Result of an action, with Undo | Toast |
| Suggestion the user can ignore | Nudge |
| Short focused job | Dialog |
| Facts about one item | Item details |
| Items moving through stages | Pipeline board |
| Look back over days | Logbook month |

## Load only what you need
| File | When |
| --- | --- |
| `references/design-dna.md` | Designing something new, or judging whether it fits |
| `references/foundations.md`, `tokens.json` | Choosing values |
| `references/atoms.md`, `molecules.md`, `organisms.md` | Before using or changing that component |
| `references/templates.md` | Laying out a page |
| `references/patterns.md` | Flows and wording: add, undo, empty, error, delete |
| `references/motion.md` | Anything that moves |
| `references/accessibility.md` | Any interactive work |
| `references/engineering.md` | Setup, other frameworks, code conventions |
| `references/anti-patterns.md` | Reviewing UI |
| `references/validation.md` | Before saying it's done |

## Extending
Never add a token, visual convention or component pattern silently. Ask with this, then stop:

> **Gap:** what can't be built, and what you tried to compose
> **Smallest extension:** exact values or anatomy
> **Comes from:** the Task row property it follows
> **Affects:** existing components that change, or "none"

If the user can't answer now, build with what exists and list the gap in your reply.

## Never
Gradients, decorative illustration, emoji as icons, colored side borders on cards, heavy borders, shadows outside the two tokens, extra accent colors, other icon sets, other component libraries as a style reference, changing the Task row to suit a new component.
