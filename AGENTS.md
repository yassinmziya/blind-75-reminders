# Agent guide

This is a personal collection of quick visual reminders for Blind 75 problems. The reader has encountered the problem already and wants to remember the useful idea, not read a full tutorial.

## Writing a reminder

- Start with the recognition cue: name the trick and when it applies.
- Show a small worked example visually. Explain the important transition, edge cases, and why the time and space bounds hold, including relevant assumptions.
- Keep prose short and specific. Use an interaction only if it helps the idea click. Do not copy a source transcript or publish private notes; write an original explanation and link to a source when useful.
- Default to a light design. Match the site's calm, legible visual language without forcing every idea into the same diagram.
- Make the page work on small screens, with keyboard navigation, visible focus, meaningful labels, and reduced-motion support.
- Make each explainer a self-contained HTML file under `explainers/`, with inline CSS and JS and an `../` link back to the index. Use no external dependencies, trackers, or network calls.

## Registering a reminder

Find the problem in `assets/catalog.js`. Add an object such as `{ title: "Short idea name", path: "explainers/idea-name.html" }` to its `explainers` array. Existing entries may omit this array; add it when needed. Multiple explainers per problem are supported. Availability is derived from this array; do not add a separate status.

Use descriptive lowercase hyphenated filenames. Do not change problem titles casually: their slugs are derived from the titles. Keep links relative for GitHub Pages project paths. Do not add solved-status tracking.

Run `node --test tests/*.test.cjs`. Preview the site, exercise any new interactions, and check desktop and mobile layouts, keyboard access, and browser errors. Verify links under the `/blind-75-reminders/` path as well as directly.
