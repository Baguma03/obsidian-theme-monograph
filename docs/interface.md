# Interface

## Tab strip

The root workspace's tab strip is flattened: no curve, no radius, no divider
lines, transparent background on the container and on each tab
(`src/_tabs.scss`). Tabs are sized to their title text instead of splitting
the strip evenly — `flex: 0 1 auto` with `max-width: 240px` — and the active
tab gets a 2px accent underline (`box-shadow: inset 0 -2px 0 var(--interactive-accent)`)
instead of a filled background.

Sizing a tab to its title requires overriding Obsidian's `container-type`
containment: Obsidian applies CSS containment to the tab header so it can
answer container queries, but that containment collapses the header's
intrinsic size to 0, which defeats `flex: 0 1 auto` sizing. Setting
`container-type: normal` on `.workspace-tab-header` turns that containment
off for this element so the flex box can size itself from its content again.

## Breadcrumb

The view header's title area is left-aligned next to the back/forward nav
arrows (`--file-header-justify: flex-start`) rather than centred. Parent
folders are shown as a breadcrumb — `Folder › Folder`, muted
(`--text-muted`) — followed by the file name in bold, full `--text-normal`
(`src/_chrome.scss`). Each `›` separator is a small chevron SVG painted with
`background-color: currentColor` through a `-webkit-mask`, not a text
character, so it inherits `--text-faint`.

## Shared background

Sidebars, the ribbon and the title bar all use `--background-primary`, the
same background as the page, via `--ribbon-background`,
`--tab-container-background`, `--titlebar-background`, and direct background
rules on `.workspace-ribbon`, `.workspace-split.mod-sidedock` and its
children (`src/_chrome.scss`). The effect is a single continuous surface
instead of visually separate panels.

## Hover-to-reveal chrome

The ribbon, both sidebars, the tab header container, the view header and the
title bar's right-hand controls all fade to `opacity: 0` and fade back in on
`:hover` (the `auto-hide` mixin in `src/_mixins.scss`). This only happens
while the document `<body>` carries the `monograph-autohide` class:

```scss
@mixin auto-hide {
    .monograph-autohide & {
        transition: opacity 0.3s linear;
        opacity: 0;
        &:hover { opacity: 1; }
    }
}
```

The optional Monograph Companion plugin toggles that class from its **Hide
interface until hovered** setting (on by default) — see
[Monograph Companion](monograph-companion.md). **Without the plugin installed
or enabled, `monograph-autohide` is never added, so none of the
`.monograph-autohide &` rules ever match and the chrome stays fully visible at
all times.**

## Status bar dimming

With auto-hide active, status bar items dim independently of each other
(`src/_status-bar.scss`):

| Item | Idle opacity |
| --- | --- |
| Backlinks count | 0 (hidden) |
| Properties count | 0 (hidden) |
| Editor status (word/char position) | 0.3 |
| Word count | 0.3 |

All four return to full opacity on hover.

---
**Next:** [Colors & Matugen](colors-and-matugen.md) · **See also:** [Monograph Companion](monograph-companion.md), [Typography & content](typography-and-content.md)
