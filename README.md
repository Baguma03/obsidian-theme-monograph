# Monograph

A documentation-site theme for Obsidian.

![Monograph with the interface hidden until hovered](assets/monograph-focus.png)

![Monograph in light mode](assets/monograph-light.png)

| Neutral | Blue | Green | Warm |
| --- | --- | --- | --- |
| ![Neutral accent](assets/monograph-neutral.png) | ![Blue accent from the wallpaper](assets/monograph-blue.png) | ![Green accent from the wallpaper](assets/monograph-green.png) | ![Warm accent from the wallpaper](assets/monograph-warm.png) |

The blue, green and warm variants take their accent from the wallpaper through [Matugen](docs/colors-and-matugen.md).

## Features

- Wikipedia-style type: Libertinus Serif for H1, H2 and the note title, Inter for body text and the UI, and JetBrains Mono for code. All three are embedded, so the theme looks the same on any machine.
- Neutral greys in light and dark mode. The accent colour comes from **Settings → Appearance → Accent color**, or from an optional Matugen wallpaper snippet.
- Alternate checkboxes: `[/]`, `[-]`, `[>]`, `[<]`, `[?]`, `[!]`, `[*]`, `["]`, `[l]`, `[b]`, `[i]`, `[S]`, `[I]`, `[p]`, `[c]`, `[f]`, `[k]`, `[w]`, `[u]` and `[d]` each get their own icon and colour.
- A flat tab strip. Tabs are sized to their titles, and the active tab is underlined.
- Window chrome (ribbon, sidebars, tab strip, view header) can stay hidden until you hover over it, with a dimmed status bar, via the optional [Monograph Companion](https://github.com/Baguma03/obsidian-monograph-companion) plugin.
- Sidebars, ribbon and title bar share the page background.
- PDF export prints backgrounds the same as on screen, and keeps code blocks, tables, callouts and headings from splitting across pages.
- Optional wallpaper-based colours via [Matugen](https://github.com/InioX/matugen).

Based on [Virgo](https://github.com/loveminimal/obsidian-theme-virgo) (MIT).

## Documentation

Full docs live in [`docs/`](docs/README.md):

- [Installation](docs/installation.md) — install the theme, build it from source, add the optional plugin
- [Typography & content](docs/typography-and-content.md) — fonts, headings, links, tables, callouts
- [Checkboxes](docs/checkboxes.md) — every alternate task character
- [Interface](docs/interface.md) — tab strip, breadcrumb, hover-to-reveal chrome
- [Colors & Matugen](docs/colors-and-matugen.md) — neutral palettes, the accent colour, wallpaper colours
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
