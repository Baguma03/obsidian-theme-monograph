# Development

## Repo layout

| Path | Purpose |
| --- | --- |
| `src/theme.scss` | Entry point; `@use`s every partial in build order |
| `src/_tokens.scss` | Fonts, heading scale, neutral colour palettes |
| `src/_accent-tint.scss` | Surfaces, text and palette colours derived from the chosen accent colour |
| `src/_headings.scss` | Heading vertical rhythm and the H2 rule |
| `src/_page-title.scss` | The folder-name eyebrow above the inline title |
| `src/_content.scss` | Code, links, italics, tables, callouts, images, blockquotes, body text colour |
| `src/_tabs.scss` | Flat tab strip |
| `src/_chrome.scss` | Auto-hide chrome, breadcrumb, shared page background |
| `src/_status-bar.scss` | Status bar item dimming |
| `src/_properties.scss` | Collapsed frontmatter block |
| `src/_tasks.scss` | Generated alternate-checkbox styles |
| `src/_print.scss` | PDF export rules |
| `src/_mixins.scss` | The shared `auto-hide` mixin |
| `src/_fonts.scss` | Generated `@font-face` rules (base64-embedded fonts) |
| `theme.css` | Compiled output; the file Obsidian actually loads |
| `manifest.json` | Obsidian theme manifest; its `version` is the release version |
| `screenshot.png` | 512×288 preview shown in Obsidian's community theme browser |
| `assets/` | Screenshots used by the README and docs |
| `.github/workflows/release.yml` | Publishes a GitHub release when a version tag is pushed |
| `scripts/build-fonts.mjs` | Generates `src/_fonts.scss` |
| `scripts/build-tasks.mjs` | Generates `src/_tasks.scss` |
| `matugen/monograph-matugen.css` | Matugen template for the colour snippet |
| `docs/` | This documentation |

## SCSS partials

See the table above for what each partial owns. `src/theme.scss` is the only
file that assembles them, in this order: fonts, tokens, accent-tint, headings,
page-title, content, tabs, chrome, status-bar, properties, tasks, print.
`accent-tint` must follow `tokens`: both use the same specificity, so the
later rules win when an accent colour is chosen.

## Generated files

Two partials are generated and should not be hand-edited — each carries a
`GENERATED` header comment:

| File | Script | Regenerate with |
| --- | --- | --- |
| `src/_fonts.scss` | `scripts/build-fonts.mjs` | `npm run fonts` |
| `src/_tasks.scss` | `scripts/build-tasks.mjs` | `npm run tasks` |

`build-fonts.mjs` reads the latin-subset `.woff2` files out of the installed
`@fontsource` / `@fontsource-variable` packages and inlines them as base64
`@font-face` data URIs (themes can't fetch external font files at runtime).
Run it after changing which font packages `package.json` depends on.

`build-tasks.mjs` reads the `TASKS` table in that same file and generates one
rule block per character from a Lucide icon. Run it after editing that table
— see [Checkboxes](checkboxes.md#changing-or-adding-a-checkbox).

Either generator must be followed by `npm run build` (or have `npm run watch`
already running) to fold the change into `theme.css`.

## Reloading changes

**Theme (CSS) changes:** open the command palette (Ctrl+P / Cmd+P) and run
**Reload app without saving**. Switching to another theme and back is *not*
enough — Obsidian caches compiled theme CSS in `app.customCss.csscache` and
will serve the cached copy again rather than re-reading `theme.css` from
disk.

The [Monograph Companion](monograph-companion.md) plugin lives in its own
repository and has its own development setup.

## Debugging

Launch Obsidian with remote debugging enabled:

```sh
obsidian --remote-debugging-port=9222
```

This exposes Obsidian's renderer over the Chrome DevTools Protocol, so it can
be inspected and scripted like any Chromium page — e.g. by opening
`chrome://inspect` in Chrome and connecting to the exposed target, or with any
CDP client.

## Releasing

Obsidian reads `manifest.json` from the repository's default branch and
installs `theme.css` and `manifest.json` from the GitHub release whose tag
matches its `version`.

1. Run `npm run build` so `theme.css` is up to date.
2. Bump `version` in `manifest.json` (e.g. `1.2.0`) and commit it together
   with the rebuilt `theme.css`.
3. Push the commit to the default branch, then create an annotated tag with
   exactly the same version, without a `v` prefix. Its message becomes the
   release notes, so write a title line followed by a list of changes. Push
   the tag:

   ```sh
   git tag -a 1.2.2 -m "Monograph 1.2.2" -m "- What changed."
   git push origin 1.2.2
   ```

The `release` workflow (`.github/workflows/release.yml`) runs on every pushed
tag. It fails if the tag doesn't equal the `version` in `manifest.json` or has
no message. Otherwise it signs `theme.css` and `manifest.json` with GitHub
build provenance attestations and creates a GitHub release for the tag with
those files attached and the tag message as its notes.

---
**Next:** [Troubleshooting](troubleshooting.md) · **See also:** [Checkboxes](checkboxes.md), [Installation](installation.md)
