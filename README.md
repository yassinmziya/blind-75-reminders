# Blind 75 reminders

A personal collection of visual reminders for ideas behind Blind 75 problems. The index lists all 75 problems and marks which ones have an explainer. It does not track solved status.

**Live site:** https://yassinmziya.github.io/blind-75-reminders/

## Explore locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000/`. JavaScript is required for the index.

## Add a reminder

Ask an agent:

> Create a concise visual reminder for [problem] about [idea]. Use my notes as context and follow AGENTS.md.

Each explainer is a self-contained page in `explainers/`. Register it in `assets/catalog.js`. The index derives availability from the catalog. See `AGENTS.md` for the authoring and accessibility guidelines.

## Validate and publish

Run `node --test tests/*.test.cjs`. Also open the index and new explainer in a browser, check interactive behavior on desktop and mobile, and verify relative links work under the GitHub Pages project path.

GitHub Pages publishes the repository's `main` branch from its root. Push to `main` to publish an update.
