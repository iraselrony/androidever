# Contributing to androidever

Thanks for helping. androidever is a set of small, exact tools — correctness matters more than
features, so every change should be checkable against Android documentation, AOSP source or a
real device.

## Ways to help

- **Report a wrong result** — include the tool, your exact input, the output you got and the
  correct answer with a source.
- **Correct reference data** — new Android releases, changed Play Console limits, deprecated
  adb/fastboot flags. Link the official source.
- **Add a tool** — open a [tool request](https://github.com/iraselrony/androidever/issues/new?template=tool_request.yml)
  first so we can agree on scope, then send a PR.
- **Improve accessibility and mobile layout** — keyboard use, screen readers, narrow screens.

## Development setup

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # build + registry check (same as CI)
```

## Adding a tool

1. Add an entry to `src/data/tools.ts` (`slug`, `name`, `short`, `description`, `category`, `icon`, `keywords`).
2. Create `src/pages/tools/<slug>.astro` using the `ToolPage` layout and pass `slug`, `intro`,
   `steps` and `faqs`. `src/pages/tools/adb-command-builder.astro` is a good template.
3. Put the UI in the default slot and the logic in a `<script>` block on the same page.
4. Run `npm run check` and try the tool with real inputs, including edge cases and a phone-width window.

### Rules for tools

- **Client-side only.** No network requests with user input, no backend, no third-party scripts.
- **No new runtime dependencies** unless there is no reasonable alternative — discuss it in the issue first.
- **Cite your source** for every formula, limit or table in the PR description.
- **Warn before anything destructive.** Commands that can wipe data or brick a device must say so.
- **Build DOM safely.** Use `textContent` / `createElement` for anything derived from user input, not `innerHTML`.
- Write in plain English; keep FAQs to questions people actually search for.

## Pull requests

- Keep each PR to one tool or one fix.
- Fill in the PR template checklist.
- CI must pass (`npm ci && npm run build && node scripts/check-tools.mjs`).
- Merged changes to `main` are deployed to androidever.com automatically.

## Code of conduct

Be kind and assume good faith. This project follows the
[Contributor Covenant 2.1](https://www.contributor-covenant.org/version/2/1/code_of_conduct/).
Report unacceptable behaviour to hello@androidever.com.
