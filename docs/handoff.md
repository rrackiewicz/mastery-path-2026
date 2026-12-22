# Handoff: Where Pathforge Is and How to Work on It

**Read this first.** It's the durable briefing for the next session or agent: where the project has been, where it is, where it's going, and the exact workflow for working on the prototypes. Last updated 2026-12-22. Update it at the end of every working session.

## Who and what

- **Ray** is a solo hobby developer: UI/UX designer, programmer and graphic designer. Pathforge is a passion project with no VC and no revenue pressure. Ray leads the conversation, iterates on UI fast, and wants candid pushback, not agreement.
- **Pathforge** (working codename; Ray sometimes says "Mastery Path", the old name) is a learning platform. People build or follow guided **paths** of **nodes** through the best resources on the open web. Start with [Vision](vision.md).
- **This repo holds design docs and prototype tests only.** There's no product code yet. The working prototypes live in Claude artifacts (below).

## How to work with Ray

These are standing rules; Claude's memory holds them too.

- **Apply a suggestion to every like element.** A change to one tab, panel or button applies to all of its kind.
- **Record every style decision** in [Style Guide](style-guide.md) as it's made, and turn fine-tuning into **principles that carry over to React** (the Foundations list at the top of the style guide).
- **Log each session** in [Landing Page Log](landing-page-log.md), with a dated entry.
- **Claude owns database design.** Ray's priorities are performance, optimisation and no repeated data.
- **Vocabulary:** node (never "blaze"), block (never "widget"), default, variant, template, tag kind. Marketing copy writes "Ai", never "AI".
- **Respond, then wait.** Ray leads; don't push next steps.
- **No files in the repo root.** Commit only when Ray asks. Work through 2026-12-22 (sessions 4–8) is committed on `landing-page-mockups` and merged into `main`. From the next session, work happens on a new, more focused feature branch per topic.

## Where we've been

The full history is in [Landing Page Log](landing-page-log.md).

- **Sessions 1–3:** the vision docs, the landing page mock-up, the Path Builder outline with Ai suggestion mock-ups.
- **Session 4 (2026-12-16):**
  - Outline drag and drop.
  - The node editor.
  - The data model: Postgres, JSONB documents, runs with marks.
  - The 10px interface and the Notion-like reading scale.
  - The Style panel and its spacing system.
  - The Foundations for React.
- **Sessions 5–6 (12-17, 12-19):** Style panel refinements and outline spacing.
- **Session 7 (12-21), a very long one:**
  - **Rich text in a live editable box,** with marks: bold, italic, underline, strike, superscript and subscript, colour, highlight, links.
  - **Shortcuts at two levels,** with the remove-colour button.
  - **New blocks and placeholders:**
    - Horizontal rule, with styles in the Style panel.
    - Bulleted list, with per-bullet controls like the outline's.
    - Placeholders for equation and music, both inline and as blocks.
  - **Sticky toolbar and pinned current node.**
  - **Modals and toasts:** a five-tone modal vocabulary, and Reset styles.
  - **Text areas:** the refactor that shares the editing engine between blocks.
  - **One undo history** for everything.
- **Session 8 (12-22):**
  - The style cascade foundation.
  - Tags with kinds.
  - [The Pathforge Style Cascade](style-cascade.md).
  - This handoff.

## Where we are

**The prototypes are two Claude artifacts:**

| Artifact | Slug | What it is |
|---|---|---|
| **Lab:** "Path builder: drag and drop" | `d7ee4e0c-3ded-43ec-ad91-7beb51320ece` | Try changes here first. Its only file is `project/Main.dc.html`. |
| **Live:** "Pathforge landing page" | `790eff1e-7921-4fa3-884e-475472884d06` | The landing page (`project/Main.dc.html`) plus the builder (`project/Builder.dc.html`, mounted by Main). |

**The lab and the live builder are the same file,** except for one line: the lab saves its session under `this.SAVE_KEY = 'pf-builder-lab-session'`, and the live builder under `'pf-builder-session'`. Recently, Ray has asked for most changes in both at once.

**How the two behave:**
- **The lab** opens on its own, with the sample path ("Vibe Code with Claude Code for Beginners") and its nodes already filled in, and restores whatever was last done there. It's the test bench: a known path with real content to try things against.
- **The live builder** is the real experience. It's reached from the landing page: someone types what they want to learn, and the landing page hands that name to the builder (the `start` prop), which opens a **blank path** with that name. Starting again with the same name resumes the outline as it was; a new name starts a fresh, empty path. It also restores its own saved session.
- **Their saved sessions are separate** (the two save keys), so testing in the lab never touches what Ray has built in the live builder, and the reverse.
- **What this means for changes:** anything that depends on existing content (styles, tags, lists, undo) is easiest to check in the lab. Anything about first use (an empty path, an empty node, onboarding moments, log-in prompts) has to be checked in the live builder, coming in from the landing page.


**What's built in the builder:**
- **The outline:**
  - Path and Node views.
  - Drag and drop.
  - Undo with a toast.
  - Ai suggestion mock-ups.
  - Go-to-node by number.
  - The current node pinned while scrolling.
- **The node editor:**
  - **A sticky toolbar:** Heading, Paragraph, Bulleted list, Rule | Equation and Music placeholders | node options ⋯ | Add with Ai.
  - **Blocks** with a grip, arrows, a side strip (Ai, keyboard shortcuts, ⋯) and a bottom bar.
  - **Paragraph** rich text.
  - **Heading:** a plain input; rich text comes later.
  - **Bulleted list:** a text area per bullet, with Enter, Backspace, arrow keys, and per-bullet up, down, add, Ai and delete.
  - **Horizontal rule:** 10 styles.
- **The bottom bar** (shared by every rich-text block), in groups:
  - Colour and highlight.
  - B I U S.
  - Superscript and subscript.
  - Link and tag.
  - Emoji, maths and music (placeholders), then Reset styles.
- **The Style panel:**
  - **Tabs:** the first one depends on the block (Typography, List or Line), then Background, Border (including padding and margin) and Other.
  - **Live preview** in a floating window.
  - **Wired up:** text colour, rule styles, list styles, and "use for every … in this node / the whole path". The Background, Border and Typography sliders are still mock-ups.
- **The style cascade:** built-in defaults → path → node → block → marks, resolved by `eff()`.
- **One undo history** across outline and content.
- **Previews and export:** Preview, the Live preview window, and the `nodeToHTML` converter (escaped, classes only).

**Data shape** (stored in the browser's localStorage for now):
- A node's blocks: `{ id, type: 'para' | 'heading' | 'list' | 'rule', … }`.
- Rich text is `runs: [{ text, marks: [...] }]`.
- The mark order is fixed: link, tag, bold, italic, underline, strike, sup, sub, color, highlight.
- The style layers live in `pathStyles` and `nodeStyles`.

The real database design is in [Data and ML Strategy](data-and-ml-strategy.md).

## Where we're going

**The big directions (Ray, 2026-12-22):**
1. **Keep building the node builder, block by block.** Every new block reuses the shared engine, toolbar, Style panel and undo, so each one gets cheaper.
2. **Maths and music notation are different jobs.** Maths is mostly *writing*: inline formulas, and display equations with aligned derivations, numbering, step-by-step reveals and later graphs (LaTeX, rendered with KaTeX). Music is a short snippet inline, but a Music block is *composing*: a score editor on a staff, with playback (likely ABC notation with abcjs, and the Bravura font). Both store notation as text and render it. See [Path Builder](path-builder.md).
3. **Import and export.** Import Markdown, and perhaps Excel or CSV structure, to bootstrap a path's outline. Export to Markdown and JSON so work moves between products. Recommendation: basic export of your own content is free (lock-in would contradict the open-web spirit, and GDPR's data-portability right points the same way); paid tiers add fidelity and convenience. See [AI and Free Features](ai-and-free-features.md).
4. **The style cascade, in full,** including the account layer, built against a **simulated logged-in user**. See [The Pathforge Style Cascade](style-cascade.md).
5. **Ai at every level:** path, node, block and text. So far only the path level has had cursory attention. This is what makes the new Pathforge different from Mastery Path, and it needs its own design session. See [AI Integration Strategy](ai-integration-strategy.md).
6. **Pathfinding:** a branch off the homepage where builders and followers browse paths, find ones that meet their learning needs, and see what others have made. See [Taxonomy and Discovery](taxonomy-and-discovery.md).
7. **A user dashboard,** enabled by the simulated login: a big-picture view of every path you've created or followed, with two modes (created and followed). Creators manage followers, read what people are saying, and see ratings. See [Product Entry Points](product-entry-points.md).
8. **Node types, structurally (to explore):** today Default, Resources, Reference, Assessment and Aside are only a label and an icon; every type opens the same editor. Explore what each type presents to creators and learners: templates or allowed blocks per type, its own layout and styling (perhaps a node-type layer in the cascade), how it's tracked and gated for learners, what happens when a node's type changes, and Ai per type. See [Path Builder](path-builder.md), Node Types.
9. **Versioning, for creators and followers (to design):** drafts versus published versions; version numbers defined by impact on followers (major changes what's required, minor adds optional content, patch fixes), computed from the diff; followers pinned on major changes, with creator-flagged required updates; progress is never rewound (a new upstream required gate becomes a catch-up requirement before the follower's next gate); progress as an overlay keyed to stable node ids. See [Data and ML Strategy](data-and-ml-strategy.md), Versioning and Progress.

**Immediate next steps:**

**Next, in Ray's order:**
1. Finish the node builder's capabilities.
2. Build **path search**.

**Open items** (details are in [Path Builder](path-builder.md) and [The Pathforge Style Cascade](style-cascade.md)):
- **Style panel:**
  - Wire the mock tabs (background, border, spacing, typography) into the cascade.
  - Inheritance markers.
  - Variants.
  - Node-level styling.
  - Kind management (rename, recolour, delete).
- **Blocks:**
  - Rich-text headings.
  - Nested bullets, as the step towards outlines.
  - Numbered lists.
  - Tables.
  - Equation and music blocks.
  - The emoji and symbol picker, built on a library.
  - Footnotes tied to a bibliography.
  - "Stored marks", so that pressing a style button with no text selected applies it to what's typed next.
  - Ai per bullet.
- **Editor feel:** pasting several paragraphs should split them into blocks, and a type-to-insert command should exist, so the block editor feels like continuous writing (see the style cascade doc).
- **Accounts:** what needs one versus what works in local storage is decided (see the style cascade doc), but the account layer and the log-in prompts aren't built.
- **Narrow screens:** the builder's layout on phones and tablets hasn't been designed.

## The prototype workflow

The artifact tools are the `mcp__claude-artifacts__*` functions.

1. **Get the current file.** Call `get_artifact` on the artifact to learn its live version, then `read_file` with `paths: ["project/Main.dc.html"]` (or `Builder.dc.html` for the live builder). The file is saved to the session's scratch folder; work on a copy there.
2. **Before every update,** call `get_artifact` again. If the version isn't the one you last wrote, download it and compare with your copy. Ray sometimes edits, and the version number sometimes moves with no change. Never overwrite unseen changes.
3. **Edit with small, verified scripts:** replace an exact string, and assert it occurs exactly once. The file is about 330KB, and a careless regex can delete things.
4. **Check the syntax:** extract the script (`python3 prototypes/tests/extract.py <file>`), then run `node --check prototypes/tests/comp.js`.
5. **Run the tests:** `node prototypes/tests/editor.test.js`. They run the editor engine (rich text, marks, links, tags, lists, rules, the cascade, undo) against a stand-in DOM. Add tests for anything new. Nothing here runs in a real browser, so say so when reporting, and tell Ray what to try.
6. **Make the live copy:** copy the lab file to `Builder.dc.html`, change the `SAVE_KEY` line, and update both artifacts with `publish_files`, giving the version you checked as `base_version`.
7. **Update the docs:** the spec in [Path Builder](path-builder.md), the rule in [Style Guide](style-guide.md) (and the Foundations if it's a principle), and a line in the log.

**The prototype format, DC**, has rules:
- **Holes:** only `{{ name }}` lookups.
- **Control flow:** `sc-if` and `sc-for`.
- **Logic:** lives in `class Component extends DCLogic` with `renderVals()`.
- **No building UI from script and no raw HTML,** except deliberately inside rich-text boxes, where `rtRender` builds elements one by one.
- **No spread syntax in `renderVals`:** use explicit keys.
- **No mid-line `//` comments,** because they've broken the format before. Use `/* */`.
- **Fonts:** the only external resource is Google Fonts (Inter).

**Lessons from this session:**
- **Inherited styles:** when a box doesn't behave, check whether it inherits `width: 100%` or a margin from a shared class. That caused two round trips.
- **Sticky elements** only stick within their own container: give that container the full height.
- **Browser-reserved shortcuts:** ⌘T, ⌘W, ⌘N and ⌘⇧T can't be used.

## Docs map

- **Product:**
  - [Vision](vision.md)
  - [Roadmap](roadmap.md)
  - [Product Entry Points](product-entry-points.md)
  - [Taxonomy and Discovery](taxonomy-and-discovery.md)
  - [Learning Layer](learning-layer.md)
  - [Composability](composability.md)
- **Ai and money:**
  - [AI Integration Strategy](ai-integration-strategy.md)
  - [AI and Free Features](ai-and-free-features.md)
  - [Credibility and Monetization](credibility-and-monetization.md)
- **Builder and design:**
  - [Path Builder](path-builder.md), the spec
  - [Style Guide](style-guide.md), the rules and the Foundations for React
  - [The Pathforge Style Cascade](style-cascade.md)
  - [Path Visualization](path-visualization.md)
  - [Landing Page](landing-page.md)
  - [Landing Page Log](landing-page-log.md), the session history
- **Data and platform:**
  - [Data and ML Strategy](data-and-ml-strategy.md)
  - [Plugin Architecture](plugin-architecture.md)
  - [Cross-Platform Research](cross-platform-research.md)
  - [Candidate Names](candidate-names.md)
