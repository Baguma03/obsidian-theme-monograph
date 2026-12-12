# Monograph Companion

[Monograph Companion](https://github.com/Baguma03/obsidian-monograph-companion)
is an optional plugin, maintained in its own repository. The theme works fully
without it: every rule in `theme.css` applies on its own, and the plugin only
adds a class or a CSS variable that switches on a few extra styles.

## What needs the plugin

| Feature | What the plugin provides | Without the plugin |
| --- | --- | --- |
| Folder label above the note title | `--monograph-folder` and `.monograph-has-folder` on each markdown view | No label; the title is shown on its own |
| Hide interface until hovered | `.monograph-autohide` on `<body>` | Ribbon, sidebars, tab strip, view header and title bar controls stay fully visible |
| Status bar dimming | `.monograph-autohide` on `<body>` | Status bar items stay at full opacity |
| Keyboard link hints | The **Show link hints** command and its own `styles.css` | Not available |

Everything else (fonts, colours, tab strip, breadcrumb, checkboxes, callouts,
tables, PDF export rules, the Matugen snippet) is pure CSS and needs no plugin.

## Installing

Install it from **Settings → Community plugins → Browse** by searching for
**Monograph Companion**, or copy `main.js`, `manifest.json` and `styles.css`
from a release of the
[plugin repository](https://github.com/Baguma03/obsidian-monograph-companion)
into `<vault>/.obsidian/plugins/monograph-companion/`. Then enable it under
**Settings → Community plugins** (Restricted mode must be off).

The **Show link hints** command has no default hotkey; see
[Installation → Assigning a hotkey to Show link hints](installation.md#assigning-a-hotkey-to-show-link-hints).

## Folder label

A stylesheet can't read the vault's folder structure, so the plugin does it
for the theme. For every open markdown view whose note sits in a folder other
than the vault root, it sets `--monograph-folder: "<folder name>"` and the
`.monograph-has-folder` class on the view container, and clears both for
root-level notes. It updates them on layout changes, file opens and renames.

`src/_page-title.scss` reads `--monograph-folder` as generated `content` on a
`::before` pseudo-element shown above the inline title, gated on
`.monograph-has-folder` and `.show-inline-title` both being present. See
[Typography & content](typography-and-content.md#note-title-and-folder-label).

## Hide interface until hovered

The **Hide interface until hovered** toggle in the plugin's settings tab
(on by default) controls the `monograph-autohide` class on `<body>` of the main
window and of every popout window. The theme's `auto-hide` mixin and the
status bar rules key off that class — see
[Interface → Hover-to-reveal chrome](interface.md#hover-to-reveal-chrome).

## Link hints

The **Show link hints** command, run from the command palette or a hotkey
assigned under **Settings → Hotkeys**, labels every visible link, button, tab
and other clickable element with a short letter code. Typing a label clicks its element; **Esc** closes the
hints. The hint overlay is styled by the plugin's own `styles.css`, using the
theme's `--interactive-accent`. See the
[plugin repository](https://github.com/Baguma03/obsidian-monograph-companion)
for the full behaviour.

---
**Next:** [PDF export](pdf-export.md) · **See also:** [Interface](interface.md), [Installation](installation.md)
