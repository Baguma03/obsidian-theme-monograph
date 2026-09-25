// Slate Companion:
// - exposes the open note's parent folder name to the Slate theme as the
//   --slate-folder CSS variable, and marks the view with .slate-has-folder;
// - adds Vimium-style link hints: a hotkey labels every visible clickable
//   element with a few letters, and typing a label clicks that element;
// - toggles the theme's hover-to-reveal chrome via .slate-autohide on the body.
const { Component, Notice, Plugin, PluginSettingTab, Setting } = require("obsidian");

const AUTOHIDE_CLASS = "slate-autohide";
const DEFAULT_SETTINGS = { autoHide: true };

const CLASS = "slate-has-folder";
const PROP = "--slate-folder";

// Home row first, so the most common labels are the easiest to type.
const HINT_ALPHABET = "asdfghjklqwertyuiopzxcvbnm";
const HINTS_ACTIVE_CLASS = "slate-hints-active";
const HINT_SELECTORS = [
    "a[href]", "button", '[role="button"]', ".clickable-icon",
    ".nav-file-title", ".nav-folder-title", ".tree-item-self.is-clickable",
    ".workspace-tab-header", ".side-dock-ribbon-action", ".view-action",
    'input[type="checkbox"]', ".task-list-item-checkbox",
    ".callout.is-collapsible > .callout-title",
    ".internal-link", ".external-link", ".tag",
    ".cm-hmd-internal-link", ".cm-link", ".cm-url", ".cm-hashtag",
    ".status-bar-item.mod-clickable", "summary", ".dropdown",
    ".checkbox-container", ".setting-item-control input",
    ".metadata-property-key", ".suggestion-item", ".menu-item",
].join(", ");
// Open menus and modals are appended to the body; the last one is on top.
const OVERLAY_SCOPES = ":scope > .menu, :scope > .modal-container";
// Live preview may split one link into several adjacent spans with these classes.
const CM_LINK_CLASSES = ["cm-hmd-internal-link", "cm-link", "cm-url", "cm-hashtag"];
const MODIFIER_KEYS = new Set(["Shift", "Control", "Alt", "AltGraph", "Meta", "CapsLock"]);

module.exports = class SlateCompanion extends Plugin {
    async onload() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
        this.addSettingTab(new SlateSettingTab(this.app, this));
        this.applyAutoHide();
        this.registerEvent(this.app.workspace.on("window-open", () => this.applyAutoHide()));

        const update = () => this.updateLeaves();
        this.app.workspace.onLayoutReady(update);
        this.registerEvent(this.app.workspace.on("file-open", update));
        this.registerEvent(this.app.workspace.on("layout-change", update));
        this.registerEvent(this.app.vault.on("rename", update));

        this.hints = null;
        this.addCommand({
            id: "show-link-hints",
            name: "Show link hints",
            hotkeys: [{ modifiers: ["Mod"], key: ";" }],
            callback: () => this.toggleHints(),
        });
    }

    onunload() {
        this.exitHints();
        this.forEachBody((body) => body.classList.remove(AUTOHIDE_CLASS));
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
            clear(leaf.view.containerEl);
        }
    }

    // The main window plus any popout windows.
    forEachBody(fn) {
        fn(document.body);
        this.app.workspace.iterateAllLeaves((leaf) => {
            const body = leaf.view.containerEl.doc.body;
            if (body !== document.body) fn(body);
        });
    }

    applyAutoHide() {
        const on = this.settings.autoHide;
        this.forEachBody((body) => body.classList.toggle(AUTOHIDE_CLASS, on));
    }

    async setAutoHide(on) {
        this.settings.autoHide = on;
        await this.saveData(this.settings);
        this.applyAutoHide();
    }

    updateLeaves() {
        for (const leaf of this.app.workspace.getLeavesOfType("markdown")) {
            const el = leaf.view.containerEl;
            const folder = leaf.view.file && leaf.view.file.parent;
            if (folder && !folder.isRoot()) {
                el.style.setProperty(PROP, JSON.stringify(folder.name));
                el.classList.add(CLASS);
            } else {
                clear(el);
            }
        }
    }

    // Reveals the hidden chrome, then labels targets on the next frame.
    toggleHints() {
        if (this.hints) {
            this.exitHints();
            return;
        }
        const doc = activeDocument;
        const win = doc.defaultView || activeWindow;
        // Owns this session's listeners; removing it detaches them all.
        const session = new Component();
        this.addChild(session);
        this.hints = { doc, win, session, targets: [], typed: "", overlay: null };
        doc.body.classList.add(HINTS_ACTIVE_CLASS);
        win.requestAnimationFrame(() => {
            if (this.hints && this.hints.session === session) this.showHints();
        });
    }

    showHints() {
        const hints = this.hints;
        const { doc, win, session } = hints;
        const targets = collectTargets(doc, win);
        if (targets.length === 0) {
            new Notice("No clickable elements in view");
            this.exitHints();
            return;
        }
        const labels = makeLabels(targets.length);
        hints.overlay = doc.body.createDiv({ cls: "slate-hints" });
        hints.targets = targets.map((target, i) => ({
            ...target,
            label: labels[i],
            hintEl: createHint(hints.overlay, target.rect),
        }));
        this.renderHints();

        const exit = () => this.exitHints();
        session.registerDomEvent(win, "keydown", (evt) => this.onHintKey(evt), { capture: true });
        session.registerDomEvent(win, "mousedown", exit, { capture: true });
        session.registerDomEvent(win, "blur", exit);
        session.registerDomEvent(win, "resize", exit);
        session.registerDomEvent(doc, "scroll", exit, { capture: true });
        session.registerEvent(this.app.workspace.on("layout-change", exit));
    }

    // Letters narrow the hints, Backspace undoes one, anything else exits.
    // Every key is swallowed so the editor and hotkeys never see it.
    onHintKey(evt) {
        if (MODIFIER_KEYS.has(evt.key)) return;
        evt.preventDefault();
        evt.stopImmediatePropagation();
        const hints = this.hints;
        const key = evt.key.toLowerCase();

        if (evt.key === "Backspace") {
            hints.typed = hints.typed.slice(0, -1);
            this.renderHints();
            return;
        }
        const plain = !evt.ctrlKey && !evt.altKey && !evt.metaKey;
        if (!plain || key.length !== 1 || !HINT_ALPHABET.includes(key)) {
            this.exitHints();
            return;
        }
        const typed = hints.typed + key;
        const matches = hints.targets.filter((t) => t.label.startsWith(typed));
        if (matches.length === 0) return; // a letter no label continues with is ignored
        const exact = matches.find((t) => t.label === typed);
        if (exact) {
            this.exitHints();
            clickElement(exact.el, exact.point);
            return;
        }
        hints.typed = typed;
        this.renderHints();
    }

    renderHints() {
        const { targets, typed } = this.hints;
        for (const { hintEl, label } of targets) {
            const match = label.startsWith(typed);
            hintEl.toggleClass("slate-hint-hidden", !match);
            hintEl.empty();
            if (!match) continue;
            if (typed) hintEl.createSpan({ cls: "slate-hint-typed", text: typed });
            hintEl.appendText(label.slice(typed.length));
        }
    }

    exitHints() {
        const hints = this.hints;
        if (!hints) return;
        this.hints = null;
        this.removeChild(hints.session);
        if (hints.overlay) hints.overlay.remove();
        hints.doc.body.classList.remove(HINTS_ACTIVE_CLASS);
    }
};

function clear(el) {
    el.style.removeProperty(PROP);
    el.classList.remove(CLASS);
}

// Returns `n` labels of equal length, so none is a prefix of another. The first
// letter varies fastest, spreading targets across the home row.
function makeLabels(n, alphabet = HINT_ALPHABET) {
    if (n <= 0) return [];
    let length = 1;
    while (alphabet.length ** length < n) length++;
    const labels = [];
    for (let i = 0; i < n; i++) {
        let label = "";
        for (let rest = i, p = 0; p < length; p++, rest = Math.floor(rest / alphabet.length)) {
            label += alphabet[rest % alphabet.length];
        }
        labels.push(label);
    }
    return labels;
}

// Drops items whose element sits inside another kept item's element, so an
// outer target (e.g. .nav-file-title) wins over its inner parts. Items must be
// in document order, where ancestors always come before descendants.
function dropNested(items) {
    const kept = [];
    for (const item of items) {
        if (!kept.some((k) => k.el !== item.el && k.el.contains(item.el))) kept.push(item);
    }
    return kept;
}

// Finds visible clickable elements, limited to the topmost menu or modal if one is open.
function collectTargets(doc, win) {
    const scopes = doc.body.querySelectorAll(OVERLAY_SCOPES);
    const scope = scopes[scopes.length - 1] || doc.body;
    const found = [];
    for (const el of scope.querySelectorAll(HINT_SELECTORS)) {
        if (continuesLink(el)) continue;
        const hit = visibleRect(el, doc, win);
        if (hit) found.push({ el, ...hit });
    }
    return dropNested(found);
}

// True for a live-preview link span that directly follows a span of the same link.
function continuesLink(el) {
    const prev = el.previousElementSibling;
    return !!prev && CM_LINK_CLASSES.some((c) => el.classList.contains(c) && prev.classList.contains(c));
}

// Returns the first of the element's boxes that is inside the viewport and not
// covered by anything else, with its centre as the click point; else null.
// Checking each box separately handles links that wrap across lines.
function visibleRect(el, doc, win) {
    if (win.getComputedStyle(el).visibility === "hidden") return null;
    for (const rect of el.getClientRects()) {
        const left = Math.max(rect.left, 0);
        const top = Math.max(rect.top, 0);
        const right = Math.min(rect.right, win.innerWidth);
        const bottom = Math.min(rect.bottom, win.innerHeight);
        if (right <= left || bottom <= top) continue;
        const point = { x: (left + right) / 2, y: (top + bottom) / 2 };
        const hit = doc.elementFromPoint(point.x, point.y);
        if (hit && el.contains(hit)) return { rect: { left, top }, point };
    }
    return null;
}

function createHint(overlay, rect) {
    const hint = overlay.createSpan({ cls: "slate-hint" });
    hint.style.left = `${Math.max(0, rect.left - 4)}px`;
    hint.style.top = `${Math.max(0, rect.top - 4)}px`;
    return hint;
}

// Mimics a real left click: focus, then mousedown/mouseup/click at the centre,
// since CodeMirror and Obsidian act on mousedown. Checkboxes toggle through the
// native activation of the single dispatched click; nothing else toggles them.
function clickElement(el, point) {
    const win = el.ownerDocument.defaultView;
    if (el.matches("a[href], button, input, select, textarea, summary, [tabindex]")) {
        el.focus({ preventScroll: true });
    }
    const init = {
        bubbles: true, cancelable: true, composed: true, view: win,
        button: 0, clientX: point.x, clientY: point.y,
    };
    el.dispatchEvent(new win.MouseEvent("mousedown", { ...init, buttons: 1 }));
    el.dispatchEvent(new win.MouseEvent("mouseup", init));
    el.dispatchEvent(new win.MouseEvent("click", init));
}

module.exports.__test = { makeLabels, dropNested, continuesLink };

class SlateSettingTab extends PluginSettingTab {
    constructor(app, plugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display() {
        this.containerEl.empty();
        new Setting(this.containerEl)
            .setName("Hide interface until hovered")
            .setDesc("Fade out the ribbon, sidebars, tab strip, view header and status bar until you hover over them.")
            .addToggle((toggle) => toggle
                .setValue(this.plugin.settings.autoHide)
                .onChange((value) => this.plugin.setAutoHide(value)));
    }
}
