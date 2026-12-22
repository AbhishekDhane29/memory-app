# Patterns

## Add something
1. One text field. Only the words are required.
2. Plain phrases are understood ("Dentist at 3"). Show what was understood with `.ds-found` so it can be corrected.
3. When and which list are optional chips, with "No date yet" and "Not sure" always offered.
4. The primary button names the result: "Add to Tomorrow".
5. A toast says where it went, with **Show me** and **Undo**. The new row has a New tag.

## Undo over confirm
Do it at once, then a toast with Undo. Confirm only a permanent delete: a dialog titled with the question ("Delete Groceries?"), one line on what is lost, **Cancel** (quiet) and **Delete list** (danger).

## Something wasn't finished
A nudge: what it is, then "Move to today", "Pick a day", "Let it go". Never red, never a count of failures.

## Empty
One line of plain text in the tray saying what goes here, and one default button if there's a next step. No illustration.
> Nothing due today. **Pick something from Everything**

## Error
Next to the field, in words that say how to fix it: "Write something first, then add it." Keep what the user typed.

## Loading
Not defined in 0.1. This app works locally and shouldn't need it. Propose it if you do.

## Times and dates
"3:00 pm", "Tomorrow", "Monday 21", "was 10:00 am", "7 days since last time". A time is a label, not a schedule.

## Words
Sentence case. Short verbs. No symbols to learn. Same word for the same thing everywhere: task, list, area, Today, Everything, Logbook.
