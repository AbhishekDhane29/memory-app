# Build a personal "daily notebook" organizer: one source of truth for projects, errands, calendar and notes

The owner is a solo designer-engineer who juggles a portfolio site, several side projects, and everyday errands. They want one tool to organize, track and schedule all of it: a mix of calendar, notes and docs, with some fun. For now it runs in the browser only, with no backend. It will also likely become a portfolio piece, so craft matters.

## Where things are
Nothing exists yet. This is a new project, so you choose the stack. Persist data locally (IndexedDB or localStorage) and add JSON export and import for backups.

## What we decided
- **Daily page, not a dashboard.** The home screen is **Today**, a single page where the user quickly logs tasks, notes, events and errands inline. A grid of separate calendar, notes and task widgets was rejected because it feels like three apps stuck together. A Notion-style system of blocks and databases was rejected because the user ends up building the system instead of using it.
- **One item, two labels.** Every item has a *when* (Inbox, Today, This Evening, a date, Someday) and a *where* (an area or project, such as Portfolio, each side project, Errands, Life). The calendar, project pages and archive are views of the same items. Nothing is ever duplicated.
- **Views:** Today (quick-entry field, today's events, tasks, then a *This Evening* section where errands sit out of the way). Calendar (week and month views; drag an item to another day to reschedule it). Project pages (long-form notes on top, every item tagged with that project below). Someday/Inbox. Logbook. ⌘K to jump to or create anything.
- **Quick entry that reads what you type:** `Call Anna @tomorrow 3pm #portfolio` sets the date, time and project.
- **Weekday themes:** each weekday can be given to a project (e.g. Mon = Portfolio), so several projects get time in turn instead of competing every day.
- **The fun is a shutdown ritual.** Closing out a day turns it into a collectible "page" in the Logbook: a stamp, how many items were finished, and a one-line mood note. Over a month the pages build up into a collection you can see. It should feel calm and personal.
- **Calendar keyboard:** follow the WAI-ARIA grid pattern exactly. Only one cell can be reached with Tab. Arrow keys move one day or one week, Home/End jump to the start or end of the week, Page Up/Down change the month. Escape returns focus to where it came from.

## What the research showed
- Things sorts tasks two ways, by context and by when, and treats Today as a filter over everything; This Evening and Someday keep lower-priority items out of the way: https://culturedcode.com/things/support/articles/4001304/
- The Bullet Journal method uses one notebook for tasks, notes and reflection, organized as daily, monthly and future logs plus an index. This is what ties calendar, notes and docs together: https://en.wikipedia.org/wiki/Bullet_journal
- Sunsama's daily themes and set shutdown time (skip its AI planning): https://help.sunsama.com/docs/usage-guides/daily-planning/
- Super Productivity proves a planner can run offline with no account. Read its source for date parsing and storage: https://github.com/super-productivity/super-productivity
- Habitica's rewards work, but its RPG and social layers don't suit one person working alone: https://habitica.com/static/features
- Calendar keyboard pattern: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/

## Out of scope for now
AI planning, integrations (Jira, GitHub, calendar sync), accounts and sync. These all need a backend.

## Up to you
- The stack, the data model, and the visual language. It should feel like a well-made paper notebook that happens to be fast, not like enterprise software.
- What a Logbook "page" looks like, and the motion when a day is closed out. This moment should feel rewarding. Everyday actions (adding, checking off, moving between views with the keyboard) should feel instant.
- Whether notes and tasks are one type of item or two.
