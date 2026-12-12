# Installation

## Install from Obsidian

Go to **Settings → Appearance → Themes → Manage**, search for **Monograph**,
then select **Install and use**.

## Build from source

Prerequisites:

- Node.js and npm
- An Obsidian vault, referred to below as `<vault>`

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

### Install the built theme

Symlink the manifest and the compiled CSS into the vault so `node_modules` and
`.git` stay out of `.obsidian`:

```sh
mkdir -p "<vault>/.obsidian/themes/Monograph"
ln -sfn "$PWD/manifest.json" "<vault>/.obsidian/themes/Monograph/manifest.json"
ln -sfn "$PWD/theme.css"     "<vault>/.obsidian/themes/Monograph/theme.css"
```

Then, in Obsidian, go to **Settings → Appearance → Themes** and select **Monograph**.

## Optional: Monograph Companion

The theme is complete on its own. The optional
[Monograph Companion](https://github.com/Baguma03/obsidian-monograph-companion)
plugin adds the per-note folder label, hide-until-hovered chrome and keyboard
link hints. Install it from **Settings → Community plugins → Browse** by
searching for **Monograph Companion**, or manually from its repository. See
[Monograph Companion](monograph-companion.md) for what each feature needs and
how to install it by hand.

## Assigning a hotkey to Show link hints

Monograph Companion's **Show link hints** command has no default hotkey.
Assign one under **Settings → Hotkeys** by searching for **Show link hints**.

To use **Ctrl+;** (**Cmd+;** on macOS), first clear the binding on Obsidian's
built-in **Add file property** command (`markdown:add-metadata-property`),
which also uses **Mod+;** and otherwise takes precedence. Both can be set
directly in the vault's `.obsidian/hotkeys.json`:

```json
{
  "markdown:add-metadata-property": [],
  "monograph-companion:show-link-hints": [{ "modifiers": ["Mod"], "key": ";" }]
}
```

See [Troubleshooting](troubleshooting.md) for other hotkey and reload issues.

---
**Next:** [Typography & content](typography-and-content.md) · **See also:** [Monograph Companion](monograph-companion.md), [Troubleshooting](troubleshooting.md)
