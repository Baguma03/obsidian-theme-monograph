# Installation

## Prerequisites

- Node.js and npm (for building the theme from source)
- An Obsidian vault, referred to below as `<vault>`

## Build

```sh
npm install
npm run fonts   # only needed when the font packages in package.json change
npm run tasks   # only needed after editing scripts/build-tasks.mjs
npm run build   # compiles src/theme.scss -> theme.css once
npm run watch   # or: recompiles on every change
```

`npm run fonts` and `npm run tasks` write `src/_fonts.scss` and `src/_tasks.scss`.
`npm run build` (or `watch`) compiles `src/theme.scss`, which pulls in every
partial including those two, into `theme.css` — the file Obsidian actually loads.

## Install the theme

Symlink the manifest and the compiled CSS into the vault so `node_modules` and
`.git` stay out of `.obsidian`:

```sh
mkdir -p "<vault>/.obsidian/themes/Slate"
ln -sfn "$PWD/manifest.json" "<vault>/.obsidian/themes/Slate/manifest.json"
ln -sfn "$PWD/theme.css"     "<vault>/.obsidian/themes/Slate/theme.css"
```

Then, in Obsidian, go to **Settings → Appearance → Themes** and select **Slate**.

## Install Slate Companion

The companion plugin provides the per-note folder label and the link-hint
keyboard navigation described in [Slate Companion](slate-companion.md). Symlink
its three files into the vault's plugin folder:

```sh
mkdir -p "<vault>/.obsidian/plugins/slate-companion"
ln -sfn "$PWD/plugin/main.js"       "<vault>/.obsidian/plugins/slate-companion/main.js"
ln -sfn "$PWD/plugin/manifest.json" "<vault>/.obsidian/plugins/slate-companion/manifest.json"
ln -sfn "$PWD/plugin/styles.css"    "<vault>/.obsidian/plugins/slate-companion/styles.css"
```

In Obsidian:

1. **Settings → Community plugins** → turn off **Restricted mode**.
2. Find **Slate Companion** in the installed plugins list and enable it.

The plugin is plain JavaScript with no build step, so nothing needs compiling.

## The Ctrl+; hotkey conflict

Slate Companion's **Show link hints** command defaults to **Ctrl+;** (**Cmd+;**
on macOS). Obsidian's built-in **Add file property** command
(`markdown:add-metadata-property`) also defaults to **Mod+;**, and it wins the
conflict, so Ctrl+; opens the property adder instead of the link hints.

Fix it under **Settings → Hotkeys** by clearing the binding on **Add file
property** (and, if needed, assigning Ctrl+; to **Show link hints**), or edit
the vault's `.obsidian/hotkeys.json` directly:

```json
{
  "markdown:add-metadata-property": [],
  "slate-companion:show-link-hints": [{ "modifiers": ["Mod"], "key": ";" }]
}
```

See [Troubleshooting](troubleshooting.md) for other hotkey and reload issues.

---
**Next:** [Typography & content](typography-and-content.md) · **See also:** [Slate Companion](slate-companion.md), [Troubleshooting](troubleshooting.md)
