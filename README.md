# Slate

A documentation-site theme for Obsidian.

![Slate with the interface hidden until hovered](assets/slate-focus.png)

![Slate in light mode](assets/slate-light.png)

| Neutral | Blue | Green | Warm |
| --- | --- | --- | --- |
| ![Neutral accent](assets/slate-neutral.png) | ![Blue accent from the wallpaper](assets/slate-blue.png) | ![Green accent from the wallpaper](assets/slate-green.png) | ![Warm accent from the wallpaper](assets/slate-warm.png) |

The blue, green and warm variants take their accent from the wallpaper through [Matugen](docs/colors-and-matugen.md).

## Features

- Wikipedia-style type: Libertinus Serif for H1, H2 and the note title, Inter for body text and the UI, and JetBrains Mono for code. All three are embedded, so the theme looks the same on any machine.
- Neutral greys in light and dark mode. The accent colour comes from **Settings → Appearance → Accent color**, or from an optional Matugen wallpaper snippet.
- Alternate checkboxes: `[/]`, `[-]`, `[>]`, `[<]`, `[?]`, `[!]`, `[*]`, `["]`, `[l]`, `[b]`, `[i]`, `[S]`, `[I]`, `[p]`, `[c]`, `[f]`, `[k]`, `[w]`, `[u]` and `[d]` each get their own icon and colour.
- A flat tab strip. Tabs are sized to their titles, and the active tab is underlined.
- Window chrome (ribbon, sidebars, tab strip, view header) can stay hidden until you hover over it, with a dimmed status bar, via the companion Slate Companion plugin.
- Sidebars, ribbon and title bar share the page background.
- PDF export prints backgrounds the same as on screen, and keeps code blocks, tables, callouts and headings from splitting across pages.
- Optional wallpaper-based colours via [Matugen](https://github.com/InioX/matugen).

Based on [Virgo](https://github.com/loveminimal/obsidian-theme-virgo) (MIT).

## Documentation

Full docs live in [`docs/`](docs/README.md):

- [Installation](docs/installation.md) — build, install the theme and the companion plugin
- [Typography & content](docs/typography-and-content.md) — fonts, headings, links, tables, callouts
- [Checkboxes](docs/checkboxes.md) — every alternate task character
- [Interface](docs/interface.md) — tab strip, breadcrumb, hover-to-reveal chrome
- [Colors & Matugen](docs/colors-and-matugen.md) — neutral palettes, the accent colour, wallpaper colours
- [Slate Companion](docs/slate-companion.md) — the folder label and keyboard link hints
- [PDF export](docs/pdf-export.md)
- [Development](docs/development.md) — repo layout, SCSS partials, reloading, debugging
- [Troubleshooting](docs/troubleshooting.md)

## Quick start

```sh
npm install
npm run build   # or: npm run watch

VAULT=~/path/to/vault
mkdir -p "$VAULT/.obsidian/themes/Slate"
ln -sfn "$PWD/manifest.json" "$VAULT/.obsidian/themes/Slate/manifest.json"
ln -sfn "$PWD/theme.css"     "$VAULT/.obsidian/themes/Slate/theme.css"
```

Then select **Slate** under **Settings → Appearance → Themes**. See
[Installation](docs/installation.md) for the companion plugin and the Ctrl+;
hotkey conflict.
