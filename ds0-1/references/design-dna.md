# Design DNA

Labels: **observed** (in the Task row), **stated** (the owner said it), **derived** (follows from those), **extension** (approved on 2026-12-22).

## Character
A calm paper list. Near-white, near-black, very little else. Friendly through round corners and air, precise through alignment. It never asks for attention: the tasks are the content, the interface is the tray they sit on.

## Traits
| Trait | In the Task row | Carry it forward as |
| --- | --- | --- |
| Surface | White row, #f6f6f6 tray (observed) | Anything holding content is white; anything holding surfaces is a tray |
| Depth | 1px 5% hairline + 1px shadow (observed) | `shadow-raised` at rest, `shadow-hover` when lifted or floating |
| Geometry | Row 16, tray 24, pill 8, circle checkbox (observed); buttons 100 (stated) | Outer = inner + padding |
| Proportion | 52 row, 44 target, 28 pill, 22 check, 16 icon (observed) | New controls take one of these heights |
| Type | 15 medium title, 13 regular detail (observed) | Two sizes do almost all the work. Hierarchy comes from grey and weight, not size |
| Density | 6px between rows, 4px row padding, 44px inner targets (observed) | Air comes from the target size, not extra padding |
| Color | Grey, plus blue selected, green done (observed) | A color must be able to finish the sentence "this is ..." |
| Icons | Thin rounded outlines (stated) | Helpers beside words. Alone only when universally known (close, search) |
| Disclosure | Add time appears on hover (observed) | At most one hidden action per row, and it must be reachable by keyboard and touch |
| Feedback | Lift on hover, 97% on press, 2px ring for selected (observed) | Same three signals everywhere |
| Language | "was 10:00 am", "7 days since last time" (observed) | Plain, factual, never scolding |

## The five-second test
Put the new piece in a tray next to a Task row. It fits if:
1. neither looks heavier than the other;
2. the corners look related;
3. you can tell what's clickable without hovering;
4. removing every color except grey loses only selected, done or error;
5. nothing on it is decoration.
