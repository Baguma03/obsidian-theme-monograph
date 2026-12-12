# PDF export

`src/_print.scss` applies inside Obsidian's `@media print` block, which is
active for **Export to PDF**.

## What carries over

- Tinted backgrounds — callout tints, inline code chips, code block
  backgrounds — print exactly as they render on screen, via
  `-webkit-print-color-adjust: exact` / `print-color-adjust: exact` on
  `body` and `.print` (Obsidian's export wraps the note in a `.print`
  container). Without this, browsers drop background colours by default when
  printing.
- Layout stays intact across page breaks: code blocks, tables, callouts,
  blockquotes, images, math blocks, Mermaid diagrams and task list items all
  get `page-break-inside: avoid` (the CSS 2 alias of `break-inside`), so
  they aren't split mid-block across a page boundary.
- Headings avoid breaking right after themselves or in their own middle
  (`page-break-after: avoid; page-break-inside: avoid`), so a heading
  doesn't end up alone at the bottom of a page.
- Paragraphs and list items keep at least 3 lines together at the top or
  bottom of a page (`orphans: 3; widows: 3`).

## What differs from the live view

- **Light mode.** PDF export always renders in light mode, regardless of
  which appearance mode is active in the app.
- **Neutral colours.** [Accent-tinted surfaces](colors-and-matugen.md#accent-tinted-surfaces)
  are screen-only, so the PDF uses white paper, the neutral greys and
  Obsidian's default palette colours. The accent colour itself (links,
  italics) still applies. An enabled Matugen snippet is not screen-only and
  applies to the export as well.
- **No folder label.** The eyebrow above the title comes from
  `--monograph-folder` and `.monograph-has-folder`, which Monograph Companion
  sets on the *live* view container element (see
  [Monograph Companion](monograph-companion.md#folder-label)).
  The export renders a static document without that plugin-applied state, so
  the folder label doesn't appear.
- **Note title.** The inline title only appears in the exported PDF if
  **Include file name as title** is turned on for the export.

---
**Next:** [Development](development.md) · **See also:** [Typography & content](typography-and-content.md), [Monograph Companion](monograph-companion.md)
