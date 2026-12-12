# Colors & Matugen

## Neutral token palettes

`src/_tokens.scss` defines the theme's neutral greys for each Obsidian colour
scheme. These are the defaults; a Matugen snippet can override the same
variables (below).

| Variable | Dark | Light |
| --- | --- | --- |
| `--background-primary` | `#1a1a1a` | `#ffffff` |
| `--background-primary-alt` | `#202020` | `#fafafa` |
| `--background-secondary` | `#141414` | `#f7f7f8` |
| `--background-secondary-alt` | `#111111` | `#efeff0` |
| `--background-modifier-border` | `#2e2e2e` | `#e5e5e5` |
| `--text-normal` | `#e6e6e6` | `#1f1f1f` |
| `--text-muted` | `#a3a3a3` | `#5c5c5c` |
| `--text-faint` | `#6b6b6b` | `#999999` |
| `--code-background` | `#202020` | `#f7f7f8` |
| `--table-border-color` | `#2e2e2e` | `#e5e5e5` |

## What defines the accent

Monograph never sets an accent colour itself. Two things can supply one:

- By default, **Settings → Appearance → Accent color** — Obsidian's own
  setting — applies, as it would with any theme.
- If the `monograph-matugen` CSS snippet is enabled, it overrides
  `--interactive-accent`, `--text-accent`, `--color-accent` and related
  variables with wallpaper-derived colours, taking precedence over the
  Appearance setting for as long as it's enabled.

Disabling the snippet returns control to Obsidian's Accent color setting.

## Examples

The same note with the accent taken from different wallpapers, in dark and light mode:

| Dark | Light |
| --- | --- |
| ![Warm accent, dark mode](../assets/monograph-dark-warm.png) | ![Warm accent, light mode](../assets/monograph-light-warm.png) |
| ![Green accent, dark mode](../assets/monograph-dark-green.png) | ![Green accent, light mode](../assets/monograph-light-green.png) |
| ![Blue accent, dark mode](../assets/monograph-dark-blue.png) | ![Sand accent, light mode](../assets/monograph-light-sand.png) |

## Where the accent appears

| Feature | Where it's set |
| --- | --- |
| Folder label (eyebrow above the title) | `src/_page-title.scss`, `color: var(--text-accent)` |
| Italic text | `src/_content.scss`, `--italic-color: var(--text-accent)` |
| Link underline and hover colour | `src/_content.scss`, `text-decoration-color` and `--link-color-hover` |
| Active tab underline | `src/_tabs.scss`, `box-shadow` using `--interactive-accent` |
| `[x]` checkboxes | Obsidian's own default checked-checkbox colour, keyed to `--interactive-accent` — Monograph does not override it |
| Selection colour | Obsidian's default `--text-selection`; the Matugen template supplies a tinted version when enabled |
| Link hints (Monograph Companion) | The plugin's `styles.css`, hint badge background is `var(--interactive-accent)` |

## Matugen setup

The template at `matugen/monograph-matugen.css` renders a CSS snippet that
overrides only colour variables for both `body.theme-light` and
`body.theme-dark`: the accent, surfaces, text and borders, plus Obsidian's
named palette colours (`--color-red`, `--color-orange`, `--color-yellow`,
`--color-green`, `--color-cyan`, `--color-blue`, `--color-purple`,
`--color-pink` and their `-rgb` forms). The palette drives checkbox and
callout colours, so those follow the wallpaper too.

1. Symlink the template into Matugen's templates directory:

   ```sh
   mkdir -p ~/.config/matugen/templates/obsidian
   ln -sfn "$PWD/matugen/monograph-matugen.css" ~/.config/matugen/templates/obsidian/monograph-matugen.css
   ```

2. Register it in `~/.config/matugen/config.toml`:

   ```toml
   [templates.obsidian]
   input_path = '~/.config/matugen/templates/obsidian/monograph-matugen.css'
   output_path = '<vault>/.obsidian/snippets/monograph-matugen.css'
   ```

3. Add the palette hues as custom colours in the same file. `blend = true`
   harmonises each hue toward the wallpaper's source colour, so red stays
   recognisably red but matches the palette. The template reads them as
   `{{colors.red.light.hex}}`, `{{colors.red.dark.hex}}` and so on:

   ```toml
   [config.custom_colors]
   red = { color = "#fb464c", blend = true }
   orange = { color = "#e9973f", blend = true }
   yellow = { color = "#e0de71", blend = true }
   green = { color = "#44cf6e", blend = true }
   cyan = { color = "#53dfdd", blend = true }
   blue = { color = "#027aff", blend = true }
   purple = { color = "#a882ff", blend = true }
   pink = { color = "#fa99cd", blend = true }
   ```

   The template requires these eight entries; without them Matugen cannot
   fill the palette placeholders.

4. Run Matugen against a wallpaper (e.g. `matugen image <wallpaper>`), then
   enable the **monograph-matugen** snippet under **Settings → Appearance → CSS
   snippets**.

Obsidian reloads the snippet live whenever Matugen rewrites the output file —
no reload or restart needed for colour updates once the snippet is enabled.

### Testing the template in isolation

To render just this template without touching the rest of a Matugen config,
create a temporary config containing the `[config.custom_colors]` table and
only the `[templates.obsidian]` block, and pass it with `-c`:

```sh
matugen -c <tmp.toml> --source-color-index 0 --mode dark --type scheme-tonal-spot image <wallpaper>
```

This writes the snippet from `<tmp.toml>`'s `output_path` without requiring
or affecting any other templates registered in the real config.

## Light/dark behaviour

With Obsidian's appearance set to **Adapt to system**, Obsidian reads the
system colour scheme at startup. On some Linux desktops, switching the
system's colour scheme while Obsidian is running is not picked up
immediately; it takes effect after Obsidian is restarted. This is
independent of Matugen: the light/dark palettes in this theme and in the
Matugen snippet are both always present, waiting on whichever scheme
Obsidian is currently in.

---
**Next:** [Monograph Companion](monograph-companion.md) · **See also:** [Interface](interface.md), [Troubleshooting](troubleshooting.md)
