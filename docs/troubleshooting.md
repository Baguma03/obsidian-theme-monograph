# Troubleshooting

## Ctrl+; opens "Add file property" instead of link hints

Obsidian's built-in `markdown:add-metadata-property` command also defaults to
**Mod+;**, and it wins the conflict over Slate Companion's
`slate-companion:show-link-hints`. Fix it either:

- Under **Settings → Hotkeys**: clear the binding on **Add file property**
  (and set **Show link hints** to Ctrl+;/Cmd+; if it isn't already), or
- Directly in the vault's `.obsidian/hotkeys.json`:

  ```json
  {
    "markdown:add-metadata-property": [],
    "slate-companion:show-link-hints": [{ "modifiers": ["Mod"], "key": ";" }]
  }
  ```

See [Installation → The Ctrl+; hotkey conflict](installation.md#the-ctrl-hotkey-conflict).

## Theme changes aren't appearing

Obsidian caches compiled theme CSS in `app.customCss.csscache`. Switching
away from Slate and back does not clear it. Open the command palette
(Ctrl+P / Cmd+P) and run **Reload app without saving** — see
[Development → Reloading changes](development.md#reloading-changes).

## The folder label is missing

Check, in order:

1. **Slate Companion is disabled**, or not installed — the label depends on
   the plugin setting `--slate-folder` and `.slate-has-folder` on the view.
2. **Restricted mode is on** — Obsidian won't run any community plugin,
   including Slate Companion, while Restricted mode is on.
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

1. The `slate-matugen` CSS snippet is disabled under **Settings →
   Appearance → CSS snippets** — enable it.
2. The template isn't registered — check that `~/.config/matugen/config.toml`
   has a `[templates.obsidian]` block pointing `input_path` at the symlinked
   template and `output_path` at `<vault>/.obsidian/snippets/slate-matugen.css`.

See [Colors & Matugen → Matugen setup](colors-and-matugen.md#matugen-setup).

---
**Next:** [Development](development.md) · **See also:** [Installation](installation.md), [Colors & Matugen](colors-and-matugen.md)
