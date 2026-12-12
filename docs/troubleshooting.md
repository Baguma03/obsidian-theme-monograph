# Troubleshooting

## Ctrl+; opens "Add file property" instead of link hints

When **Show link hints** (`monograph-companion:show-link-hints`) is assigned
**Ctrl+;** (**Cmd+;** on macOS), Obsidian's built-in **Add file property**
command (`markdown:add-metadata-property`) still uses **Mod+;** by default and
takes precedence. Fix it either:

- Under **Settings → Hotkeys**: clear the binding on **Add file property**, or
- Directly in the vault's `.obsidian/hotkeys.json`:

  ```json
  {
    "markdown:add-metadata-property": [],
    "monograph-companion:show-link-hints": [{ "modifiers": ["Mod"], "key": ";" }]
  }
  ```

See [Installation → Assigning a hotkey to Show link hints](installation.md#assigning-a-hotkey-to-show-link-hints).

## Theme changes aren't appearing

Obsidian caches compiled theme CSS in `app.customCss.csscache`. Switching
away from Monograph and back does not clear it. Open the command palette
(Ctrl+P / Cmd+P) and run **Reload app without saving** — see
[Development → Reloading changes](development.md#reloading-changes).

## The folder label is missing

Check, in order:

1. **Monograph Companion is disabled**, or not installed — the label depends on
   the plugin setting `--monograph-folder` and `.monograph-has-folder` on the
   view. The plugin is optional; without it, no label is shown.
2. **Restricted mode is on** — Obsidian won't run any community plugin,
   including Monograph Companion, while Restricted mode is on.
3. **The note is in the vault root** — root-level notes have no parent
   folder, so the plugin intentionally shows no label for them.
4. **The inline title is turned off** — the label is rendered as a
   `::before` on the container that holds the inline title, gated on
   `.show-inline-title`; with the inline title disabled in **Settings →
   Appearance**, that container's eyebrow never shows either.

## No light mode until Obsidian is restarted

With appearance set to **Adapt to system**, Obsidian reads the system colour
scheme once at startup. A system-level light/dark switch made while Obsidian
is already running isn't picked up until Obsidian is restarted — see
[Colors & Matugen → Light/dark behaviour](colors-and-matugen.md#lightdark-behaviour).

## Colours aren't following the wallpaper

1. The `monograph-matugen` CSS snippet is disabled under **Settings →
   Appearance → CSS snippets** — enable it.
2. The template isn't registered — check that `~/.config/matugen/config.toml`
   has a `[templates.obsidian]` block pointing `input_path` at the symlinked
   template and `output_path` at `<vault>/.obsidian/snippets/monograph-matugen.css`.

See [Colors & Matugen → Matugen setup](colors-and-matugen.md#matugen-setup).

## Surfaces stay grey after choosing an accent colour

1. The `monograph-matugen` CSS snippet is enabled — its colours take
   precedence over the accent colour. Disable it to use the accent tint.
2. Another CSS snippet or theme setting overrides `--background-primary`,
   `--text-normal` or the other tinted variables on `.theme-dark` /
   `.theme-light` or a more specific selector.
3. The installed Obsidian version is too old: the tint needs CSS relative
   colour syntax and `mod()`. Without them the neutral greys apply.

See [Colors & Matugen → Accent-tinted surfaces](colors-and-matugen.md#accent-tinted-surfaces).

---
**Next:** [Development](development.md) · **See also:** [Installation](installation.md), [Colors & Matugen](colors-and-matugen.md)
