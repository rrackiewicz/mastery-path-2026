# Landing Page Mock-up Log

A running record of how the Pathforge landing page mock-up evolves. Each working session adds a dated entry at the bottom: what changed, what was decided and why, and what was tried and rejected.

- **Mock-up:** private Claude Design artifact, https://claude.ai/artifact/Fx2s3LYXicRjWPuBwmYubj
- **Current copy and structure:** [Landing Page](landing-page.md)
- **Free vs. AI-paid rules:** [AI and Free Features](ai-and-free-features.md)

---

## 2026-12-14 — Session 1: First mock-up

**Goal:** Turn the landing page copy into a working, responsive mock-up and use it to explore the UX. Focus on layout, not imagery. Artifacts replace the retired Claude Design app as the design tool.

### What we built, in order

1. **First pass.** A sub-agent built the page from `landing-page.md` with no images. Log in and Sign up appear only as quiet links in the header.
2. **Start box.** Removed the `AI Required` tag from the hero so getting started doesn't look like it depends on AI. Added a random example placeholder ("e.g. sewing", "e.g. sculling").
3. **Learn/share switch.** The word "learn" in "What do you want to learn?" became a clickable word that rolls to "share", with a bouncy odometer animation. The button, placeholder and right-now panel follow it. It peeks once on load to show it can change. This gives the Share Your Expertise door equal standing without a two-sided toggle.
4. **Input behaviour.** The button stays disabled until there's text. A clear (×) button appears inside the field, and text never runs under it.
5. **Right now panel.** "People are learning / building right now", following the mode. It went from a list (too tall) to large pill tags (too tall) to compact rounded tags capped to the start box's height. Learning tags link to search. Building tags aren't links.
6. **Choose Your Path cards.** Each card got a "Learn more" that expands only that card, with a line drawn across it and the new text arriving in stages. Build Your Journey lost its special colouring so all three cards carry equal weight. Its link became "Select topic →".
7. **Not a course platform, without saying it.** The Share card's "Learn more" shows an example path stitched from sources across the web, each marked ↗.
8. **Monetizing modal.** "monetize what you've built" became a link that opens an explanation of how monetizing is earned.
9. **Value proposition.** Problem and solution merged into one line and tightened over several rounds for an AI-aware, skeptical reader: "**Build** or **follow** a guided path through the best of what's already online — not locked into one platform's way, not left guessing what comes next."
10. **What Ai adds.** For Learners and For Creators each got an amber disclosure listing AI-powered features with green + icons, a boxed own-API-key note with a key icon, and a soft amber pricing button.
11. **Visual language.** Amber is for Ai (tags, toggles, pricing buttons), green is for value added (+ icons), true blue is for info icons, and the accent blue is for links. "Ai" is written with a lowercase i throughout. The eyebrow reads "POWERED BY Ai".

### Decisions

- **Free vs. paid.** Nothing that works without AI goes behind a paywall. Infrastructure AI, such as search, topic inference and matching, is free. Generative AI done for one person is paid. Bringing your own API key replaces the subscription. Recorded in [AI and Free Features](ai-and-free-features.md).
- **Build Your Journey requires AI.** A learner's own custom path can't be curated without AI. Following is the free way in, and Share Your Expertise is free with optional AI features.
- **Accountability partners are free.**
- **Creators get AI-built tools:** assessments, memory aids, practice exercises and tracking, and advanced analytics. Learners get practice generated on the fly. Developers can build plugins with AI.
- **The product is fully functional without paying,** and the page says plainly where AI is required.

### Tried and rejected

- A tall list for the right-now panel, then large pill tags. Both were too tall.
- "all for free" in the value proposition. AI-assisted building and paid paths would make it misleading.
- "a hundred open tabs". It's hyperbole.
- A bot icon next to every "Ai". It suggests a chatbot, reads as hype to this audience, and adds a fifth colour.
- Making the pricing links solid primary buttons. They would compete with the main call to action.

### Open items

- The Follow a Path "Learn more" says "Paths never sit behind a paywall", which conflicts with paid paths. Suggested: "No step is ever blocked by a paywall."
- Tenet 7 on the mock-up still has the old wording.
- The headline, "Forge your path to anything worth learning.", hasn't been revisited.
- The API-key note box has uneven padding (10px left, 16px right).
- The accent blue used for links reads as violet next to the true-blue info icons.
- The empty platform at launch: the free experience depends on paths existing, but Build Your Journey, the entry point that works on day one, requires AI.

### Ideas for later

- Show a sample path woven from threads in the Composability section, perhaps in a modal.
- Split the Core Tenets into learner and creator groups, with a toggle or two columns. Tenets 1, 6 and 7 apply to both.

---

## 2026-12-15 — Session 2: Vocabulary, anatomy, and the Path Builder

**Goal:** Keep refining the landing page, settle Pathforge's vocabulary, and design the Path Builder as a second artifact that will later feed the landing page.

### Landing page

1. **Range examples.** The short-to-long examples ("rebuilding Honda lawn mower carburetors" to "mastering the piano") became the second item in For Learners ("Learn for your reasons") and For Creators ("No topic too small"), styled like their neighbours. Short examples must still need a path: more than one video can cover.
2. **Balanced sections.** "Ai does the legwork" was removed as redundant. For Learners gained "Follow or forge", with inline `Ai Optional` and `Ai Required` pills. Both "free" items gained an "Add Ai to supercharge…" line with a pill. For Creators gained "Free to share".
3. **Vocabulary.** "Blaze (node)" replaced "node". Threads, weaving and stitching are KnowWeave's metaphors and were removed. Composability now says paths *can* be joined with other paths. "Master-led" became "mentor-led".
4. **Composability** became six cards with blaze diagrams (reuse, free gateways, shared maintenance, cross-boundary discovery, distributed expertise, asides), tagged "For Path Builders".
5. **Anatomy of a path** (learners/builders switch) went through two diagram attempts: a stacked web/path view, then an interactive line of blazes with tilted tags. Both were rejected; the section's visual will come from the Path Builder. A sample-path stub remains.
6. **Small changes:**
   - an anvil mark beside the wordmark
   - "POWERED BY Ai" in amber
   - a lighter dark-theme background
   - "a cohesive journey"
   - free gateways as "get to know your voice"
7. **Linked to the builder.** In share mode, Name Your Path (or Enter) shows "Preparing to forge…" with a heating ember, then opens the builder with the typed name.

### Path Builder (new artifact)

https://claude.ai/artifact/TfWv8n2EU1effQgCMy5j5X, specified in [Path Builder](path-builder.md). It's an outline of numbered nodes (1, 1.1, …) with:
- type and gate icons
- hover controls
- inline green and amber add icons
- contextual, numbered header pills
- Ai suggestions you accept or dismiss, with optional reasons
- undo and redo with a toast
- a fixed header
- a navigation rail
- keyboard shortcuts with a modal
- a Path details modal (Ai tags, executive summary)
- an edit mode that compresses the outline into a sidebar

### Decisions

- **Vocabulary:** blazes (nodes); paths can include paths; no thread or weave language; "guild" is retired and the name is still to be decided.
- **Ai in the product:** Ai suggests and a person accepts. Structure is always a human decision. Outcomes judge a path. Conversations with Ai are scoped to one field. Feedback on suggestions is optional.
- **Roadmap:** core → Ai-powered building (onboarding is the top priority) → later → someday ([Roadmap](roadmap.md)).
- **Business:** a solo hobby project where money is part of the design but not the motivation. Ai pricing leans pay-per-use with a cap. Affiliate recommendations unlock at the monetization threshold.
- **New docs:** [Learning Layer](learning-layer.md) (creator-defined success, submissions, vitae), certifications, enterprise as a fourth audience, and topic communities.

### Tried and rejected

- The three-band "open web / path" anatomy diagram, and the tilted-tag interactive line.
- Extra space below the selection when arrow-navigating (reverted; it had no effect in the viewer).
- A bot icon beside "Ai", and blue Ai buttons (amber kept).
- Opening the builder after a delay. Browsers only allow a new tab within about a second of a click, and the artifact sandbox silently blocks scripted tabs.

### Open items

- **Opening the builder:** make Name Your Path a plain link that opens it immediately, and move the forge animation into the builder's opening moment.
- **Passing the name:** it's unconfirmed whether the builder can read the name from its link inside the viewer.
- **Node editor:** still a placeholder. It's the next priority for the builder.
- **Escape:** it can exit the canvas's play mode. Stopping the keypress fixed this for node rows; it's untested for modals.
- **Unchanged from session 1:**
  - "Paths never sit behind a paywall" wording
  - tenet 7 on the mock-up
  - the headline
  - the node word (blaze is in the docs; the builder says "Node")

### Ideas for later

- The learning-network background (see [Landing Page](landing-page.md), Ideas for Later).
- The builder's journey (Build → Test → Launch → Grow → Monetize).
- Splitting Core Tenets by audience.
- Constellation to path.
- The 3D PathBrain.

## 2026-12-15 — Session 3: Network background, controls, and one app

### What we built, in order

- **Learning-network background** moved from its style prototype onto the landing page, behind the hero and Choose Your Path, with defaults per screen width. All node labels show by default (Ray preferred it to labelling only the lit route).
- **Pulse dot fix:** the navigator's new CSS reused the "right now" dot's class name, which turned the dot into a hollow ellipse and made the navigator pulse. Renamed; the dot is a solid circle with a pulsing ring again.
- **Navigator rail** (right edge, 1200px and up): up and down arrows with section dots that light up as you scroll (no pulsing), then the background toggle, then background settings.
- **Background playground** kept on the real site as a discoverable extra. Header icons: Reset (disabled at the defaults), Pause/Play (freezes orbit, drift and the spark), and the background toggle. Panel title has a small graph icon.
- **Background toggle** uses the Lucide wallpaper icon; settings keep the sliders icon. Separate affordances: a lasting pressed state vs. a button that opens a panel.
- **Light/dark control** in the header: a two-part segmented control (sun / moon) with a raised, sliding tab, a springy snap, and a blue icon on the active side. It follows the system until the visitor picks the other side; picking the side that matches the system goes back to following it. New tokens `--segtr` and `--segth` keep the dark-mode tab visible.
- **One app:** the Path Builder now lives inside the landing artifact as a second artboard (`Builder.dc.html`). Name Your Path plays "Firing up the forge" on the button (a dot stepping through blacksmith heat colours to yellow, about 7.7 seconds, click to skip), then swaps to the builder in place with the typed name. The Pathforge logo goes back. The standalone builder artifact is an archive.
- **Builder:** top-level node names are bold.

### Decisions

- **Control language for the product:** toggle for on/off, segmented control for modes, panel buttons active only while open, disabled when there's nothing to do (recorded in [Path Builder](path-builder.md), Visual Language).
- **Theme tokens are placeholders** for the style guide; light and dark values get tuned there, with contrast checked in both. Consider consolidating with CSS `light-dark()`.
- **The playground is a delighter** (Kano): findable, unannounced, never costing the page anything.
- **Ai suggestions get wired up for real,** one touchpoint at a time. Expectations so far (in [Path Builder](path-builder.md), Ai Suggestions): fill the slot being added, with whole-path context including Path Details; "Try another" and reasons that fetch the next one; the summary drafts from the same context; edits to human-written text appear as a red/green diff to accept or reject.
- **Ai path analysis** is a later, whole-path tool, deferred until there's a good way to approve its changes.

### Tried and rejected

- A graph icon toggle in the header (cryptic there; moved to the rail as the wallpaper toggle).
- A single swap-icon theme button, then a pressed-style theme toggle (a mode isn't on/off).
- A three-part Light / System / Dark control (System reads as redundant; the two-part control follows the system anyway).
- Opening the builder in a new tab after the animation (browsers and the artifact sandbox block it), a plain link (worked, but the name never arrived), a full-screen intro inside the builder (Ray wanted it on the button), and a second "Enter the forge" click.

### Open items

- **Test the one-app swap:** fixed header, keyboard focus straight after the swap, return to the same scroll spot.
- **Ai test call:** confirm that asking Claude works inside a Design canvas artifact before wiring Add node with Ai.
- **"Try another"** and reason-triggered follow-ups: proposed, awaiting Ray's OK.
- **Tag regeneration:** after an accepted summary now; a "refresh tags" button later (proposed).
- **Dark mode tuning:** the network's opacity may need its own dark default.
- **Background toggle on phones** only lives inside the panel.
- Unchanged: the node editor (next builder priority), Tab behaviour, the paywall wording, tenet 7 on the mock-up, the headline.

## 2026-12-16 — Session 4: Drag and drop, the node editor, and the data model

### What we built, in order

- **Vocabulary:** "blaze" retired; the word is **node** everywhere (docs, mock-up copy, the `nodes` table).
- **Drag-and-drop lab:** the standalone builder artifact became "Path builder: drag and drop" (https://claude.ai/artifact/TfWv8n2EU1effQgCMy5j5X), the place to try builder changes first and port them once they feel right.
- **Outline drag and drop** (ported the same day): grip (Lucide grip-vertical) only on the selected node, sliding open and hidden while its name is being edited; a box carrying the node and its children; a blue insertion line whose level defaults to the row below, pulling right to nest deeper; undoable.
- **Full-width rules at section ends**, and **bold top-level nodes** (name and number) in every view.
- **Compact scale:** 10px text, 30px rows, 24px controls, 28px top-row buttons; **Inter** as the builder's typeface (lab trial).
- **Path / Node switch** in the top row (replacing "Back to outline"), with focus returning to the selected node; Add buttons hidden in node view; a mock **Preview** toggle that became real.
- **Collapsible outline** in node view (numbers only), and **go to a node by number** from the side rail.
- **Node editor:** no container; a borderless toolbar with **Heading** (a drawer of H1–H5) and **Paragraph** (¶); widgets as cards with dotted rules, a permanent grip with up and down arrows, drag and drop, and a compact side toolbar (Suggest with Ai in goldenrod, plus a meatball menu listing Border, Background, Save as a custom widget, Settings and Delete with icons and names). Headings grow with their text and have a level picker, text colour, italic, link and emoji; paragraphs grow as they wrap and have the full selection toolbar. Text colour offers theme-aware swatches plus a custom fixed colour.
- **Keyboard:** arrow keys follow focus (widgets in the editor, nodes in the sidebar), Enter steps in and out of a widget's text, Tab reaches both areas; after a delete, the widget above is selected; inserts land after the selection.
- **Preview:** a read-only rendering of the node in a dotted box, from the stored JSON shape, plus a **JSONB → HTML converter** (`nodeToHTML`) with class-based styling and one shared stylesheet.
- **Session memory:** the lab (and now the live builder) restores where you were after an update.
- **Preview note:** a dismissible, softly striped yellow note above the preview with a blue info icon.
- **Reading scale:** one fluid scale for headings and paragraphs, identical in the editor and Preview (Notion's approach); interface text stays 10px.
- **Style guide:** a new [Style Guide](style-guide.md) gathers typography, colour, controls, icons, layout, motion and keyboard rules.
- **Naming:** the things inserted into a node are **blocks** (not widgets); docs, on-screen text and the JSON shape were switched. Earlier entries keep the old word.
- The whole lab was ported to the live builder at the end of the session.

### Decisions

- **Data model** (Claude as database lead; Ray's priorities: performance, optimization, no repeated data): Postgres; paths and nodes in separate tables; a path's outline and a node's widget tree are JSONB documents, never relational hierarchy patterns; text inside widgets is flat runs with marks; heavy datasets stored once by reference; a node's name stored once; undo lives in the browser, saving is debounced, with occasional version snapshots; learner activity in ordinary tables. See [Data and ML Strategy](data-and-ml-strategy.md).
- **Node editor model:** composed from widgets (Notion plus Google Forms), not WYSIWYG, with a rendered preview (Obsidian-style); Markdown, spreadsheet and many other import formats onto one model; templates and style templates; settings at account, path and in-context levels.
- **Product direction recorded:** prerequisites without a level taxonomy, the scripted learning counsellor, diagnostic sliders, "every step must lead somewhere", path audits as feedback not badges, operational Ai as a cost of business, and generate-once-and-store for shared visuals.

### Tried and rejected

- A breadcrumb trail with the current node (inconsistent and unnecessary; back to "Pathforge · PATH BUILDER").
- A grip rotated 90° (Lucide's grip-vertical is already the right orientation); reserving grip space on every row (only the selected row shifts now).
- A six-button side toolbar (replaced by Ai plus a menu); a hamburger (the meatball fits better and isn't confused with the grip).
- Splitting node documents at horizontal rules, and a table per widget type.

### Open items

- The add-button question in the outline (first child vs. new section) is still unresolved.
- Formatting, links, emoji, equations, Border, Background, custom widgets, settings and Ai suggestions are mock-ups; widgets aren't in undo.
- Preview background colour; whether Inter becomes the product typeface; 10px text legibility on Windows.
- The node editor's widget wrappers (tabs, accordions, grids) and dragging into them.

## 2026-12-16 — Session 4, continued: the Style panel and foundational principles

### What we built, in order

- **Style panel** for blocks and nodes (Style… in the card and node menus): a 310px column that pushes the editor and collapses the outline; a 38px header band ("Paragraph styling", "Heading 2 styling", "Node styling") with a close button; tabs Background, Border, Spacing, Typography; Reset to default per tab; "Use as the default for …" and "Save as a variant…" in the footer. Closes when Preview turns on.
- **Live preview window:** a toggle at the top of the panel opens a floating, draggable, resizable window that renders the block with its styles, its text column measured from the editor, height fitting the content (max 70% of the screen), with its own light/dark switch.
- **Panel spacing system:** Flexbox, no `gap`, collapse to zero, margins between groups, the label owning its gap to the control; one all-caps label style; full-width 28px buttons; fixed pieces never shrink.
- **Value controls:** sliders with notches, first with a number field beside them, now with a borderless read-only value flush with the label (the slider is the only control); padding and margin stay typed number fields.
- **Fields size to their content:** the path name grows into free space only and truncates with an ellipsis rather than pushing the buttons beside it; number fields fit their value.
- **Placeholders everywhere** a field can be emptied ("Name this path", defaults in number fields, "#" in go-to), dimmed to 55% so they never read as values or labels.
- **Number field component:** rebuilt from scratch as a wrapper (border, fill, focus ring) holding an optional icon, a borderless text input and an optional unit; fixes the native number input's problems (no backspace, no content sizing).
- **Corner radius icon** (a quarter circle) tried as the first label-replacing icon, then reverted to its label for consistency.
- The lab and the live builder were kept in step throughout.

### Decisions

- **Foundations for the React build:** fine-tuning in prototypes is turned into general principles in the [Style Guide](style-guide.md) (tokens, one component per control kind, headless parts underneath, spacing built into components, fields as wrappers, content decides size, one state language, minimal labels, keyboard model), so the React build doesn't repeat it.
- **Minimize labels:** an icon inside the field replaces its label, but only when a whole set of fields can take icons (padding and margin sides); a lone icon keeps its text label.
- **Read-only values beside sliders,** with no border so nobody tries to click them.
- **Planned (not built):** padding and margin move into the Border tab; a new **Other** tab replaces Spacing.

### Tried and rejected

- Typed number fields beside sliders (native number inputs blocked backspace and wouldn't size to their content; then read-only was the right call anyway).
- A single icon for corner radius among labelled fields.
- Styles shown inside the editor itself (clashes with the editor's own borders and focus rings; the floating Live preview replaced it).

### Open items

- Wire the Style panel controls to actually style blocks (all mock-ups so far).
- Move padding and margin into Border; design the Other tab.
- Evaluate padding and margin sides as the first icon set.
- Tighten the number field component; tab visual redesign; narrow-screen layout (the header row no longer wraps).
- Convert the rest of the builder to the Flexbox, no-`gap` spacing system.

## 2026-12-17 — Session 5

- **Style panel tabs reorganised:** padding and margin moved into **Border** below an edge-to-edge dotted rule (border, padding and margin as one box model); tab order is now Background, Border, Typography, **Other** (empty for now). The Spacing tab is gone.
- **Style panel side padding:** 10px on both sides for the header and content (was 8px/6px, header 10px/6px); the panel reserves a lane for its scroll bar so it no longer overlaps the controls.
- **Trial, Border tab only:** labels regular weight; PADDING and MARGIN headings 12px bold with 12px below (labels elsewhere unchanged: 10px bold, 8px below). Not in the style guide until decided.
- **Trial, Border tab:** a BORDER PROPERTIES heading (same style as PADDING and MARGIN) above the border controls; a section heading owns its 12px gap to the first group.
- **Style panel title** ("PARAGRAPH STYLING", "HEADING 2 STYLING", "NODE STYLING"): 12px, all caps, letter-spaced 0.06em, bold, in the main text colour.

## 2026-12-19 — Session 6

- **Outline number spacing normalised:** node numbers had a 30px minimum width, so "1" sat far from the node-type icon and "3.4.1" close to it. Numbers now size to their text with a fixed 16px to the icon at every depth.

## 2026-12-21 — Session 7: rich text, first mark (bold)

- **Paragraph block is now a live rich-text box** (a `contenteditable` div replacing the textarea), in the lab and the live builder, as a test. The framework draws the box once; our script owns its contents. Stored as runs with marks (`[{text}, {text, marks: ['bold']}]`) plus plain text; old plain-text paragraphs load as one run.
- **Bold:** select text (drag or double-click), press **B** in the paragraph toolbar or ⌘B/Ctrl+B; press again to unbold. A mixed selection becomes all bold; the button shows pressed when the selection is bold; the selection stays after toggling.
- Enter inserts a line break; paste is plain text only; ⌘I and ⌘U do nothing yet (so the browser can't add its own formatting); dropping text into the box is blocked.
- Preview, the Live preview window and the `nodeToHTML` converter all show bold.
- Engine tested outside the browser against a stand-in DOM (render/read round trips, cursor positions, bold, unbold, partial and cross-line selections, Enter, paste, old data, converter): all passed. Not yet tried in a real browser.
- **Known gaps:** native ⌘Z inside the paragraph may behave oddly after a bold toggle (block content isn't in the builder's undo yet); headings are still plain inputs.
- **Marks generalised (compound styles):** each run now carries a set of marks in a fixed order (bold, italic, underline, strike, colour), so text can be bold and italic and blue at once. One toggle rule for every mark: if the whole selection has it, remove it; otherwise add it to all.
- **Italic (⌘I), underline (⌘U), strikethrough (⌘⇧X)** work like bold; their buttons show pressed for the selection. A divider now follows strikethrough, grouping B I U S.
- **Text colour in the paragraph toolbar is now selection-based:** select text, pick a swatch (or Custom); Default removes it; a new colour replaces the old. The colour icon's underline shows the selection's colour.
- **Whole-block text colour moved to the Style panel** (Typography tab, Text colour swatches; ring shows the current one; node styling colours every block). Headings keep their toolbar colour for now (they're plain inputs, not rich text yet).
- **Font smoothing:** the builder now draws text with antialiased smoothing on macOS (thinner, crisper, Notion-like); no change on Windows.
- Engine tests (stand-in DOM): compound round trips, canonical order, toggles, colour replace/remove, custom colour via saved selection, typing inherits marks, foreign markup, converter, preview classes, colour sanitising: all pass.
- **Remove colour button:** the colour menu shows a red 'no' sign (Lucide ban, swatch-sized, first in the row) only when the selection has a colour (paragraphs) or the heading has one; it removes the colour. Plain colour picking shows just the swatches.
- **Shortcuts, two levels (Ray, 2026-12-21):** the shortcuts modal is about getting around and depends on the view (Path view: outline, building, history; Node view: the outline, between blocks, help, plus a note pointing to the block popover). A block's own shortcuts sit in a keyboard button in the selected block's side strip, above the ⋯ menu: a compact popover (paragraph: ⌘B/I/U, ⌘⇧X, Enter new line, Esc back to the block; heading: Enter finish, Esc back; plus ↑/↓ and Enter on the block). It closes on outside click, Esc or typing. ⌘/ (Ctrl+/) opens the modal from anywhere, even while typing; ⌘ shows on Macs, Ctrl elsewhere.
- **Esc leaves a block's text** (paragraph and heading), keeping the block selected, matching "Esc backs out a level".
- **Block shortcut popover headings:** paragraph formatting shortcuts sit under "With text selected" (they need a selection); Enter and Esc under "While typing".
- **Menu buttons look active while open:** any button that opens a menu or popover (⋯, keyboard, colour, heading level, the Heading tool, node options) turns accent blue with a pale blue fill while its menu is open.
- **Link dialog (lab only, for review):** the paragraph's Link button (or ⌘K) opens the standard modal: **Text** (prefilled with the selection; empty with just a caret, which inserts new linked text), **Web address** with an **Open** button (tests it in a new tab) and **Suggest with Ai** (not wired; shows a note), then Cancel and Add link (Update when editing). Inside an existing link, the button shows pressed and the dialog edits the whole link, with **Remove link**. Addresses: http/https only, "example.com" gets https:// added, an inline message for anything else. Links aren't inclusive (typing at a link's end is plain text; typing inside stays linked). Converter writes `target="_blank" rel="noopener noreferrer"`; Preview links are clickable. Tested against the stand-in DOM, all pass.
- **Link dialog ported to the live builder** after review.
- **Highlight:** a value mark like text colour. Toolbar button is Lucide's highlighter drawn smaller with a colour bar underneath (the bar shows the selection's highlight, amber by default), opening the same swatch menu: amber, green, blue, red, purple, grey, Custom, and the remove button when the selection has a highlight. Highlights are a 32% tint of the theme colour (`color-mix`), so they adapt to light and dark; custom colours get the same tint. Combines with every other mark (a coloured, highlighted, bold word works). Converter writes `<mark class="pf-hl-amber">`. Lab and live.
- **Highlighter icon fixed:** was too thin-bodied and heavy-lined (strokes weren't scaling with the icon); now 80% size, the same height as the text-colour A, at the same line weight as the other icons.
- **Music notation placeholder:** a custom treble-clef button beside Σ in the paragraph toolbar's insert group (emoji, maths, music); both maths and music are placeholders. Toolbar plan, footnotes versus superscript, and notation approach recorded in [Path Builder](path-builder.md).
- **Superscript and subscript built:** own toolbar section after B I U S (Lucide superscript and subscript icons), ⌘. and ⌘, (Google Docs' shortcuts), mutually exclusive (applying one removes the other), 75% size without pushing lines apart; converter writes <sup>/<sub>. Footnote placeholder hidden until its custom icon exists. Lab and live.
- **Music button icon:** Lucide's single eighth note (music-2) replaces the custom treble clef.
- **Top toolbar placeholders:** after Heading and Paragraph, a divider, then Equation block (Lucide square-sigma) and Music block (Lucide music, beamed notes); both inert, "coming later" on hover. Lab and live.
- **Horizontal rule block:** top toolbar button beside Paragraph (Lucide separator-horizontal). Inserted after the selection and selected as a block (no text). Its bottom bar has a colour menu (theme colours, custom, remove), shown by a colour bar icon. Default is a faint 1px line (28% of the text colour); colour drives the line via currentColor. Stored as { type: 'rule', style: { color } }; converter writes <hr class="pf-hr pf-c-…">; Preview and Live preview draw it. Lab and live.
- **Rule fix:** the rule was invisible in its card (the field is a row, so the rule's wrapper shrank to nothing); it now fills the block's width and sits vertically centred in a 40px-tall card.
- **Rule styling moved to the Style panel:** the rule's bottom bar is gone (it has no text; everything is whole-block styling), so it stays centred when selected. ⋯ → Style… opens a single **Line** tab: Style (solid, dashed, dotted, double, thick and thin, swelled, fade; ornaments: dinkus, asterism, fleuron), Colour swatches, Thickness/Size, Width, Alignment, working Reset. One set of `pf-hr-*` classes draws the rule in the editor, Preview, Live preview and exported HTML. Researched section-break traditions (dinkus, asterism, fleuron, Oxford/Scotch and swelled rules). Lab and live.
- **Node editor toolbar fixed while scrolling:** sticks under the builder header (measured height, --hdr-h), opaque band; the Style panel now sticks at the same measured line instead of a guessed 72px. Lab and live.
- **Current node row pinned (Node view):** 38px tall like the toolbar, sticky at the header line (level with the toolbar) or the bottom of the screen, opaque selection tint. Lab and live.
- **Pinned row refined:** grows to 38px only while it's actually pinned (detected on scroll by comparing it with the row above), growing over the covered row so nothing moves; the stray line was the header's scrolled border and shadow, now dropped in Node view. Lab and live.
- **Toolbar stays pinned on empty or short nodes:** the editor column now stretches to the layout's full height (sticky only works within its container, and an empty node made that container just the toolbar). Lab and live.
- **Modal restyle and tone vocabulary:** every modal (Path details, Link, Keyboard shortcuts, Add with Ai, Delete node, and the new Reset styles) now has square corners and a 38px header band like the Style panel's (icon, all-caps title, room for icons, X), tinted by tone with a 3px stripe: neutral, info (blue), success (green), warning (yellow, new `--warn` token), danger (red). Ai modals use the neutral band with the gold sparkles icon, so amber never reads as a warning. Toasts take the same tones (undo toast neutral, thank-you toast green), square with the stripe.
- **Reset styles:** right-aligned in heading and paragraph bottom bars (reset icon + "Reset styles"), disabled when nothing's styled; confirms in a warning modal. Paragraphs lose all marks except links and their block colour; headings lose their colour. Lab and live.
- **Refactor, text areas:** the rich-text engine and bottom bar now act on a text area (a paragraph, or one bullet of a list) instead of a block, so every text tool is written once and shared. Ready for outlines and tables.
- **Bulleted list block:** top toolbar button after Paragraph; starts with one bullet ("List item" placeholder). Enter splits/new bullet, Enter on an empty bullet ends the list (splitting it if in the middle), Shift+Enter line break, Backspace at start joins, ↑/↓ between bullets. Same bottom bar as paragraphs. Style panel List tab: bullet (disc, circle, square, dash, arrow, check), size, colour, indent, gap, spacing, reset; bullets drawn by CSS, exported as <ul>/<li>. Tested (split, join, exit, toolbar targeting, classes, document, converter). Lab and live.
- **List leading fixed in Preview and export:** lists now take the paragraph's reading size and line height (16px, 1.5); the editor already matched.
- **List spacing in the editor matches Preview:** each bullet's text box lost its 2px vertical padding and 1px border, which had added about 6px between bullets; item spacing is now the only gap.
- **Delete bullet:** trash icon at the right of each bullet's line (on hover or with the cursor in it), red on hover; cursor moves to the neighbouring bullet; the only bullet takes the list with it. Tested. Lab and live.
- **Bullet controls match the outline rows:** up, down, green + (add below), amber Ai + (placeholder), delete; on hover or with the cursor in the bullet, space reserved. Move keeps the cursor; add focuses the new bullet. Tested. Lab and live.
- **Bullet text box fits its text:** each bullet's editable box is only as wide as its text or placeholder (so its focus ring hugs the words), wrapping at the controls; clicking the empty rest of the line puts the cursor at the end. Lab and live.
- **Fix:** bullet boxes were still full width (they inherited the paragraph box's width: 100%); now width auto, so they size to their text like the heading field.
- **Fix:** bullet controls sit at the right edge again (an override had replaced the outline's margin-left: auto, so they followed the now-narrow text box).
- **Undo and redo for all blocks:** one history shared with the outline; every node-content change is a step (blocks added, deleted, moved; typing bursts; formatting, colour, highlight, links, Reset styles; heading level and colour; all list actions; Style panel text colour, rule and list settings, a slider drag as one step). ⌘Z/⌘⇧Z/Ctrl+Y work inside text too (replacing the browser's text undo, which can't follow our redraws); the cursor returns to where it was; undoing a change in another node opens it; structural steps show the Undo toast. Tested (steps, typing bursts and pauses, lists, sliders, redo clearing, stale labels, shared order with the outline). Lab and live.

## 2026-12-22 — Session 8: style cascade and tags

- **Style cascade foundation (built):** defaults → path styles → node styles → block → marks; one resolver (`eff`) used by the editor, Preview and export; "Default" now means inherit; the Style panel footer's mock checkbox became "Use these settings for every <block>: In this node / In the whole path" (moves the block's settings up a layer); style layers are saved with the session and covered by undo.
- **Tags (built):** a mark with kind, optional custom colour and tooltip; chip with tint, border and side padding; CSS-only tooltip (accessible child tooltip in export); not inclusive at its end; kept by Reset styles. Tag dialog (⌘⇧E; ⌘⇧T is reserved by browsers): live chip preview, text, kind (four starters plus "New kind…", saved to the path's styles), colour (kind's colour by default, theme or custom, deselectable), tooltip, Remove when editing. Tested (cascade layers, promote and undo, document resolution, tag round trip, separate chips, dialog apply, new kind and its undo, converter escaping). Lab and live.
- **New doc:** [The Pathforge Style Cascade](style-cascade.md): why nodes are built from blocks, comparison with Notion, Docs, WordPress, Webflow and Obsidian, the full layer model (including account, style kits and reader preferences), interface customisation, and what works without an account versus what needs one.
- **Directions recorded (end of session):** the node builder block by block; maths versus music notation; Markdown/Excel import and Markdown/JSON export (free basic export recommended, paid fidelity); the full cascade with a simulated logged-in user; Ai at every level (own session next); pathfinding off the homepage; a user dashboard (created/followed modes). Written into the handoff, roadmap, AI integration strategy, taxonomy and discovery, product entry points, AI and free features, and the style cascade doc.
- **Direction added:** node types as structure (templates or allowed blocks, layout and styling per type, learner tracking and gating, changing type, Ai per type). In the handoff and the Path Builder spec (Node Types).
- **Direction added:** versioning for creators and followers (drafts versus published, impact-based version numbers, pinning and required updates, never rewinding progress, catch-up requirements, progress overlaid by stable node ids). In the handoff and Data and ML Strategy (Versioning and Progress).
- **Tag shape:** the tag dialog adds Corners (Round or Sharp) and Border (Solid, Dashed, Dotted, Double); borders are required on tags. Stored on the tag, written by the converter and Preview. Tested. Lab and live.
