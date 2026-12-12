# Monograph

A documentation-site theme for Obsidian.

![Monograph with a blue accent, light mode at the upper left and dark mode at the lower right](assets/monograph-light-dark.png)

| Dark | Light |
| --- | --- |
| ![Warm accent, dark mode](assets/monograph-dark-warm.png) | ![Warm accent, light mode](assets/monograph-light-warm.png) |
| ![Green accent, dark mode](assets/monograph-dark-green.png) | ![Green accent, light mode](assets/monograph-light-green.png) |
| ![Blue accent, dark mode](assets/monograph-dark-blue.png) | ![Sand accent, light mode](assets/monograph-light-sand.png) |

Each accent here comes from the wallpaper through [Matugen](docs/colors-and-matugen.md). Matugen is optional: choosing an **Accent color** in Obsidian's settings tints the interface the same way.

## Features

- Wikipedia-style type: Libertinus Serif for H1, H2 and the note title, Inter for body text and the UI, and JetBrains Mono for code. All three are embedded, so the theme looks the same on any machine.
- Neutral greys in light and dark mode while **Settings → Appearance → Accent color** is empty. Choosing an accent colour tints the surfaces, text, borders and palette colours from it.
- Alternate checkboxes: `[/]`, `[-]`, `[>]`, `[<]`, `[?]`, `[!]`, `[*]`, `["]`, `[l]`, `[b]`, `[i]`, `[S]`, `[I]`, `[p]`, `[c]`, `[f]`, `[k]`, `[w]`, `[u]` and `[d]` each get their own icon and colour.
- A flat tab strip. Tabs are sized to their titles, and the active tab is underlined.
- Window chrome (ribbon, sidebars, tab strip, view header) can stay hidden until you hover over it, with a dimmed status bar, via the optional [Monograph Companion](https://github.com/Baguma03/obsidian-monograph-companion) plugin.
- Sidebars, ribbon and title bar share the page background.
- PDF export prints backgrounds the same as on screen, and keeps code blocks, tables, callouts and headings from splitting across pages.
- Optional wallpaper-based colours via [Matugen](https://github.com/InioX/matugen), which take precedence over the accent colour.

Based on [Virgo](https://github.com/loveminimal/obsidian-theme-virgo) (MIT).

## Documentation

Full docs live in [`docs/`](docs/README.md):

- [Installation](docs/installation.md) — install the theme, build it from source, add the optional plugin
- [Typography & content](docs/typography-and-content.md) — fonts, headings, links, tables, callouts
- [Checkboxes](docs/checkboxes.md) — every alternate task character
- [Interface](docs/interface.md) — tab strip, breadcrumb, hover-to-reveal chrome
- [Colors & Matugen](docs/colors-and-matugen.md) — neutral palettes, accent-tinted surfaces, wallpaper colours
- [Monograph Companion](docs/monograph-companion.md) — the optional plugin: folder label, hide-until-hovered chrome, keyboard link hints
- [PDF export](docs/pdf-export.md)
- [Development](docs/development.md) — repo layout, SCSS partials, reloading, debugging, releasing
- [Troubleshooting](docs/troubleshooting.md)

## Install

In Obsidian, go to **Settings → Appearance → Themes → Manage**, search for
**Monograph** and select **Install and use**. To build from source instead, see
[Installation](docs/installation.md).

## Monograph Companion (optional)

The theme is complete on its own. The optional
[Monograph Companion](https://github.com/Baguma03/obsidian-monograph-companion)
plugin, installed from **Settings → Community plugins**, adds three extras the
theme styles when present:

- a folder label above each note's title,
- hide-until-hovered window chrome with a dimmed status bar,
- keyboard link hints, on a hotkey you assign under **Settings → Hotkeys**.

Without it, the chrome and status bar stay fully visible and no folder label is
shown; everything else looks the same. See
[Monograph Companion](docs/monograph-companion.md).
