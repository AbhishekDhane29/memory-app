# Motion

One duration (`--dur`, 150ms) and one curve (`--ease`, `cubic-bezier(.2,0,0,1)`).

| Moment | What moves | Source |
| --- | --- | --- |
| Hover a row or tile | Shadow only | observed |
| Hover a control | Background only | observed |
| Press | Scale to .97 | observed |
| Tick | Check scales .6 → 1 and fades in | observed |
| Add time appears | Opacity | observed |
| Open a dialog | Fade, scale .97 → 1 | extension E8 |
| Open a group | Chevron turns 90°; content appears at once | derived |

## Rules
- Only animate opacity, transform, shadow and color. Never height, width or position.
- Closing is instant in 0.1.
- Nothing loops, bounces, slides in or staggers.
- Keyboard actions such as opening search with ⌘K should have no animation: set `animation:none` on that dialog.
- `prefers-reduced-motion` removes all of it. State changes must still be visible without motion.
