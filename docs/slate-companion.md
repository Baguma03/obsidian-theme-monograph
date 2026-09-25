# Slate Companion

Slate Companion (`plugin/main.js`, plain CommonJS, no build step) provides
three things the theme's CSS can't do on its own: reading a note's folder
name, driving Obsidian entirely from the keyboard, and toggling the
hover-to-reveal chrome.

## Folder label

A stylesheet can't read the vault's folder structure, so the plugin does it
for the theme. On `layout-change`, `file-open`, vault `rename`, and once at
startup (`onLayoutReady`), `updateLeaves()` walks every open markdown leaf:

- If the note has a parent folder that isn't the vault root, the plugin sets
  a CSS variable and a class on the leaf's view container:
  `--slate-folder: "<folder name>"` and `.slate-has-folder`.
- Otherwise (root-level notes) it clears both.

`src/_page-title.scss` reads `--slate-folder` as generated `content` on a
`::before` pseudo-element shown above the inline title, gated on
`.slate-has-folder` and `.show-inline-title` both being present. See
[Typography & content](typography-and-content.md#note-title-and-folder-label).

## Hide interface until hovered

The **Hide interface until hovered** toggle in the plugin's settings tab
(on by default) controls the `slate-autohide` class on `<body>`, which the
theme's `auto-hide` mixin keys off — see
[Interface → Hover-to-reveal chrome](interface.md#hover-to-reveal-chrome).

The class is applied to every open window, not just the main one:
`forEachBody()` runs a callback against `document.body` and against the
`body` of every leaf's document that differs from it — i.e. every popout
window — and the plugin re-applies auto-hide whenever a new popout opens
(the `window-open` workspace event). Turning the setting off removes the
class from all of them at once.

## Link hints

**Ctrl+;** (**Cmd+;** on macOS) runs the **Show link hints** command, which
toggles hint mode: pressing it again while hints are showing closes them.

**Labels.** Every matched target gets a short label built from
`asdfghjklqwertyuiopzxcvbnm` — home row first, so the most common targets get
the easiest-to-type labels. All labels for a given hint session are generated
at the same fixed length (the smallest length whose alphabet space covers the
target count), which makes the label set prefix-free: no label is a prefix of
another, so a partial match is always unambiguous.

**Typing.** Each typed letter narrows the visible hints to those still
starting with what's been typed; matching down to one exact label clicks it
immediately. **Backspace** removes the last typed letter. Every keystroke
while hints are open is captured and swallowed (`preventDefault` +
`stopImmediatePropagation`) so the editor and other hotkeys never see it.

**What closes the hints:** an exact label match (which also clicks), **Esc**
or any other key that isn't a plain letter from the alphabet, a `mousedown`
anywhere, the window losing focus (`blur`), a `resize`, a `scroll`, or a
workspace `layout-change`.

**Target selection.** Candidates come from a fixed list of selectors (links,
buttons, nav items, tab headers, checkboxes, callout titles, tags, menu
items, and more). Each candidate must be visible (`visibility` isn't
`hidden`) and pass a hit test: for each of the element's client rects,
`elementFromPoint` at its centre must return that element or one of its
descendants — this rejects rects that are off-screen or covered by something
else, and handles a link that wraps across lines by checking each line's box.
Where one matched element contains another (e.g. a folder row containing its
own inner spans), the outer element wins and the inner one is dropped, so
larger, more clickable targets are preferred over their contents. When a menu
or modal is open, targets are limited to the topmost one (the last
`.menu`/`.modal-container` under `<body>`) instead of the whole page.

**Click dispatch.** Selecting a label focuses the element (if it's normally
focusable) and dispatches a `mousedown`, `mouseup`, then `click`, all at the
element's centre point — this matches how CodeMirror and Obsidian's own UI
listen for clicks (many act on `mousedown` rather than `click`).

**Known limits:**

- A tab's close button has no selector in the target list, so it never gets
  its own hint.
- A link nested inside a callout title gets no hint of its own: the callout
  title itself is an outer target, and since it contains the link, the
  nested-target rule drops the link in favour of the title.
- Selecting a `<select>` dropdown's hint focuses and "clicks" it, but the
  synthetic click doesn't open the browser's native option list.

---
**Next:** [PDF export](pdf-export.md) · **See also:** [Interface](interface.md), [Installation](installation.md)
