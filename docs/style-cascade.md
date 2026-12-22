# The Pathforge Style Cascade

How Pathforge decides what anything looks like, from built-in defaults down to a single word, and how far people can make Pathforge their own. Started 2026-12-22. The rules live here; visual specifics stay in the [Style Guide](style-guide.md), and block specs in [Path Builder](path-builder.md).

## Why nodes are built from blocks

New creators will ask: "Why isn't this one text editor? Why must a node be built from blocks?" The answer is what the blocks unlock:

- **Change once, change everywhere.** Every paragraph, list, rule or tag kind can take its look from the path or node, so one change restyles a whole path.
- **Make one thing different on purpose.** Any block can override what it inherits, without breaking the rest.
- **Structure for learning, not just looks.** Resource, assessment, notation and other blocks; Ai working per block; learner analytics per block. A single text box can't carry any of that.

Two conditions make the argument land:

1. **The editor must feel like one continuous document.** Arrows flow between blocks; Enter makes a new paragraph; pasting several paragraphs splits them into blocks; later, a type-to-insert command. The blocks should only show when they're useful. If the editor feels like stacked boxes, the objection wins.
2. **Show the payoff early.** One onboarding moment explains it better than any help page: change the "Key term" colour, and every term in the path changes at once. "Inherited from the path" markers in the Style panel keep teaching it afterwards.

## How this compares

| Tool | Model | What Pathforge does differently |
|---|---|---|
| Notion | Blocks; per-block colour and background; three page fonts | Defaults, inheritance, variants and kinds; changing every callout at once |
| Google Docs and Word | Named styles per document (Normal, Heading 1), "update to match selection" | The same idea across a whole path and its nodes, plus real block structure |
| WordPress block editor | Theme global styles, block variations, per-block overrides | The closest analogue: the same layering with a Notion-like writing feel, and no site-building |
| Webflow and Framer | Classes and global styles; full CSS power for designers | Safe limits ("brand within limits"): creators can't break readability |
| Obsidian | User CSS snippets and themes | App customisation separated from content styling, and shareable as style kits |

Pathforge's position: the cascade of the block-based website builders, with a Notion-like writing feel, for learning paths, plus meaning (tag kinds feeding glossaries and search) and shareable style kits.

## The content cascade

From lowest to highest; a higher layer wins only for what it sets:

| Layer | Holds | Who sets it | Status |
|---|---|---|---|
| 1. Pathforge defaults | Every style's base value; the starter tag kinds | Pathforge | Built (`STYLE_DEFAULTS`, `TAG_KINDS`) |
| 2. Account (global) | A creator's own defaults, kinds, variants and templates for every path they make | The creator | Planned; needs an account |
| 3. Style kit | An imported or shared set of defaults, kinds and variants | Another creator, via a share code | Planned |
| 4. Path | Defaults and tag kinds for one path | The creator ("In the whole path") | **Built** |
| 5. Node | Defaults for one node | The creator ("In this node") | **Built** |
| 6. Block | One block's own settings | The creator (Style panel) | **Built** |
| 7. Marks | Formatting on selected text: bold, colour, highlight, links, tags | The creator (bottom bar) | **Built** |
| 8. Reader preferences | Larger text, a dyslexia-friendly font, high contrast, reduced motion | The learner | Planned |

**Rules**
- **Each layer stores only what it changes.** An empty layer costs nothing.
- **"Default" means inherit.** Clearing a setting, or choosing Default, falls back to the next layer down.
- **One resolver answers "what does this use?"** In code that's `eff(block)`. The editor, Preview, the Live preview window and the converter all use it, so they can't disagree.
- **Promoting:** the Style panel footer's "Use these settings for every paragraph: In this node / In the whole path" moves the block's own settings up a layer, and the block goes back to inheriting.
- **Undo covers the layers.** Promoting a setting or creating a tag kind is one undoable step, together with the blocks it changed.
- **Exports stand alone.** The stored document and the HTML carry resolved values, so they look right without Pathforge's style data.
- **Reader preferences win only within limits.** A learner's accessibility settings (layer 8) override creator styling for size, font, contrast and motion, never for meaning. Tags stay tags and warnings stay warnings. This is "brand within limits" seen from the learner's side.

**Still to build**
- **Variants:** named alternative looks such as "Callout" or "Pull quote". Each is a bundle of block settings that sits between the node and the block.
- **Inheritance markers** in the Style panel ("from the path", "from this node"), with a one-click "use inherited".
- **Node styling:** applying settings from Node styling to the node layer, not just to its blocks.
- **The account layer.**
- **The remaining mock tabs:** background, border, spacing and typography, wired into the cascade.

## Tag kinds

Kinds are the first named style concept, and the model for variants.

- **A kind is a named tag category with a default colour,** such as Key term, Tool, Warning or Prerequisite. New kinds are created in the tag dialog and saved to the path's styles.
- **Each tag stores its kind,** plus an optional custom colour (`null` means the kind's colour), its own tooltip, and its shape: **corners** (round or sharp) and **border style** (solid, dashed, dotted or double). **A tag always has a border**; only its style can change (Ray, 2026-12-22). Later, kinds can carry default corners and border styles too.
- **Kinds give tags meaning.** They can feed a path glossary (Key terms), a "tools you'll use" list, the prerequisites, and search.
- **Planned:**
  - Manage kinds in the Style panel: rename, recolour and delete, with a fallback for tags that use a deleted kind.
  - A default tooltip per kind, so a glossary term explains itself the same way every time.
  - Kinds at the account and style-kit layers.

## Customising the Pathforge interface

A separate cascade for the app itself, never mixed with content styling:

| Layer | Examples | Status |
|---|---|---|
| Pathforge default | The standard theme, 10px interface text, the layout | Built |
| Account | Light or dark, accent colour, interface density and size, toolbar arrangement, keyboard preferences | Light/dark built (saved per browser); the rest planned |
| Device | Overrides for this screen, such as denser on a laptop or larger on a tablet | Planned |

**Rules**
- **Interface customisation never changes what learners see.** Content looks come only from the content cascade.
- **Accessibility settings come first:** text size, contrast and reduced motion are first-class, not hidden in an advanced menu.
- **Interface themes can be shared** the same way as style kits, as long as they pass the contrast checks.

## Account or browser only

**To build it before real accounts exist, the prototypes will simulate a logged-in user** (a fake account with its own saved defaults, kinds and paths), so the account layer, the log-in prompts, the sign-up import and the dashboard can all be built and tried (Ray, 2026-12-22).


Everything works without an account, saved in this browser's local storage, so trying Pathforge costs nothing. An account is what makes work last, travel between devices and reach other people.

| Without an account (this browser only) | Needs an account |
|---|---|
| Building and editing a draft path and its nodes | Saving to the cloud: safe from a cleared browser, available on every device |
| All content styling within that path: block, node and path layers, and tag kinds | Account-level defaults, kinds, variants and templates reused across all paths |
| Undo history for the session | Publishing and sharing a path |
| Light/dark and other interface preferences on this device | Style kits: exporting, importing and share codes |
| Preview and the Live preview | Interface preferences synced across devices |
| | Version history ("restore an earlier version") |
| | Collaboration |
| | Ai features (pay-per-use with a cap) |
| | Learner progress, check-ins and outcomes |

**When to invite someone to log in:** at the moment it matters, never as a wall.
- **Promoting a style to "the whole path",** creating a tag kind, or saving a template or variant: "Saved in this browser only. Log in to keep it, and to use it in your other paths."
- **The first time a draft has real content:** a quiet note that browser storage can be cleared, with "Log in to keep it safe".
- **Choosing "Save as a variant…" or a style kit action:** these need an account, so the button explains why and offers to log in.

**On sign-up, nothing is lost:** local drafts, styles and kinds are imported into the account, and the user picks what to keep if anything conflicts.

## Related

[Style Guide](style-guide.md) · [Path Builder](path-builder.md) · [Data and ML Strategy](data-and-ml-strategy.md) · [AI and Free Features](ai-and-free-features.md)
