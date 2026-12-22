# Path Builder

How paths are structured and built in the Path Builder UI. This doc is being written from Ray's walkthrough. Once the structure is settled, a Path Builder design artifact will be built from it, and the landing page's path miniature will be cut down from that design.

**Prototype:** private Claude Design artifact, https://claude.ai/artifact/TfWv8n2EU1effQgCMy5j5X. It covers Mode 1 (the outline) in full and Mode 2's sidebar; the node editor's form is a placeholder.

### Prototype Decisions (for review)

- **Numbering:** semantic, 1, 1.1, 1.1.1, recalculated on every change.
- **Visual style:** two variants, switched in the canvas's Tweaks panel: *dotted rules* (default; rows separated by dotted lines, a soft background on hover and selection, after Tufte's "1 + 1 = 3" principle) and *cards*. Text is 13px, matching the landing page's small text, with the same colours and themes.
- **Adding (redundancy is intended):**
  - **Inline:** a hovered or selected node shows two circle icons, a green plus (Add node) and an amber sparkle (Add node with Ai). Both add directly after that node and its children, at the same indentation.
  - **Header pills:** the green Add node pill and the amber Add node with Ai pill sit in the fixed header (they used to sit below the outline) and are contextual. On an empty path they create the first node. With nothing selected they add at the bottom. With a node selected they add right after it at its level, exactly like the inline icons.
  - **Numbered labels:** the pills name the number the new node will get: "Add node 5" with nothing selected, "Add node 3.3" when 3.2 is selected, and "Add node 3.3 with Ai".
  - **Placement:** an Ai suggestion appears in place in the outline, at the position and indentation where it would be inserted, with the number it will get in front of its name (for example, "6  Debug with Claude Code"). A newly accepted node scrolls into view.
  - **One suggestion at a time:** while a suggestion is waiting to be accepted, dismissed or explained, all add buttons (inline and bottom) are disabled, along with Enter-to-add.
- **Add node with Ai:** an amber pill with a sparkles icon sits next to Add node. It shows "Thinking…" briefly, then shows a suggested next node as a faded amber suggestion with **Accept** and **Dismiss**; nothing enters the path until it's accepted. Dismiss asks "Why doesn't it fit?" with one-tap reasons and Skip, and that idea isn't suggested again. Accept adds the node and briefly offers "Why did this work?" with one-tap reasons, which fades if ignored. (See [AI Integration Strategy](ai-integration-strategy.md), Where AI Sits in the Product.) Every Ai action button uses this same amber pill and sparkles icon (see Visual Language). The icon is Lucide's sparkles.
- **Keyboard:** when a node (the row itself, not its name field) is selected, Up and Down move between nodes and Shift+Up and Shift+Down jump between sections (top-level nodes), in both modes. Inside a name field, all arrow keys work normally for editing text. Escape in a name field returns focus to its row, ready for arrow navigation, and Escape on a selected row deselects it. Escape in an *empty* name field of a node with no children discards that node and puts the cursor at the end of the node above (for an accidental Enter); it's quiet, with no toast, since nothing is lost, and it's listed in the shortcuts. Escape is also the Design canvas's key for leaving play mode, so these handlers stop the keypress from reaching the canvas; whether that fully prevents dropping into the canvas view is untested. Arrow keys never reorder or indent; those stay on the controls. With a node selected, **+** adds a node below it (no need to be in the name field), and **Delete** (or Backspace) asks to delete it with the inline "Confirm?" pill; pressing Delete again confirms. A node with children opens the press-and-hold modal instead. After a delete, the neighbouring node is selected, so keyboard work can continue. Enter in a name field adds a sibling below, and Enter on a selected row puts the cursor in its name. Tab indents and Shift+Tab unindents (under discussion).
- **Fixed header:** the path name, the Path details button and both add pills stay fixed at the top while only the path scrolls. They share one title row: the path name starts at a fixed width and grows as you type, and the buttons (back to top, the two add pills, Path details) sit to its right, all 40px tall. When the name gets long, the buttons wrap below it.
- **Inputs:** every text field has 12px of padding before the text, so padding is consistent on all sides.
- **Type sizes:** the path name is about 20px (two-thirds of the original). Header button text matches node text at 13px.
- **Undo and redo:** every structural action is recorded: moves, indents, adds, deletes, accepted Ai suggestions, and type and gate changes. Renaming isn't recorded, because the name field has its own text undo. A toast at the top names the action (for example, Moved "Install Claude Code" up) with an Undo button. After undoing it reads "Undid: …" and offers Redo. The affected node flashes so it's clear what changed. Cmd+Z and Cmd+Shift+Z (Ctrl+Z, Ctrl+Shift+Z or Ctrl+Y on Windows) work anywhere in the builder except inside a text field, where they keep their normal text-undo meaning. The builder takes keyboard focus on load and whenever its background is clicked, so the shortcuts work without a node selected. The toast hides after about six seconds, but the history remains. Once the page is scrolled, the header gains a subtle bottom border and a "back to top" button appears to the left of Path details.
- **Navigation rail:** a floating rail on the right edge (along the bottom on phones) with First node, Previous section, Previous node, the current node's number, Next node, Next section and Last node. It moves the selection, or the node being edited in edit mode. Buttons that would do nothing (First, Previous section and Previous node on the first node; the reverse on the last) are hidden but keep their space, so the rail never shifts. Below a divider at the bottom of the rail, a blue keyboard icon opens a **Keyboard shortcuts** modal, grouped into Moving around, Building, History and Help. Pressing **?** anywhere outside a text field opens it too.
- **Feedback on suggestions:** both reason lists ("Why doesn't it fit?" and "Why did this work?") include "Other…", which opens a short text field with Send. The acknowledgement after accepting appears inline, directly under the new node. It fades after a few seconds only if left untouched; once "Other…" is chosen, it stays until sent or skipped. Thank-you messages appear as a small toast at the bottom of the screen.
- **Edit:** always a blue "Edit" button with a pencil icon, as the node's main call to action.
- **Stable controls:** the controls never change width or position when a node is selected. The Add icon keeps its space and only becomes visible on the selected node, so the first click on a row's control lands where you aimed.
- **Moving:** up and down swap a node with its neighbouring sibling, and its children move with it. Up is hidden on the first sibling and down on the last.
- **Indenting:** possible only when there's a sibling above; the node becomes that sibling's last child. Unindenting keeps reading order: the node moves up a level in place, and the siblings that followed it become its children (as in Workflowy and Google Docs outlines). Fixed 2026-12-15: it used to jump the node to after its former parent's last child.
- **Deleting:** a node without children gets the inline "Confirm?" pill. Since nodes have no content yet, a node with children stands in for "has content" and opens a modal with press-and-hold confirmation (1.2 seconds).
- **Type and gate:** each is an icon with a small chevron that opens a native dropdown. The type icon sits left of the name. The type's name appears only in the dropdown and tooltip.
- **Node word:** "Node" for now.
- **Icons:** Lucide stand-ins until Ray's SVGs arrive.
- **Editing mode:** the outline itself slides left and compresses into the sidebar; it isn't redrawn as a separate list. It keeps only each node's number and title, with indentation halved and row height unchanged, and drops icons, dropdowns and controls. Clicking a row opens that node, and the editor slides in from the right. "Back to outline" expands it again.
- **Indentation:** each row's left edge moves in with its depth, so the dotted rule, hover background and selection background all start at the indent. Exception (2026-12-16): the rule under a section's last row runs the full width, because it marks the boundary between sections; only the rules between steps inside a section are indented.
- **Name field:** sized to its text (it grows as you type, with a minimum width), so clicking elsewhere on a row selects the node instead of landing in the name.
- **Controls:** shown only on hover or when the node is selected.
- **Keyboard hints:** removed from the UI for now; the Tab behaviour is under discussion (see open questions).
- **Arriving from the landing page:** the builder is mounted inside the landing page artifact as a second artboard and receives the typed name directly, starting with that name and an empty outline. The Pathforge logo goes back to the landing page. The forge ceremony plays on the landing page's button, not in the builder (see the landing page doc). The standalone builder artifact is now an archive copy.
- **Root-level nodes are bold** (1, 2, 3, …), both name and number, in every view, for a stronger visual hierarchy between sections and their children.

### Path Details

A **Path details** button on the right of the path name opens a modal. Shortly after the page loads, the button pulses three times to draw attention to it, then stops. It doesn't pulse again once the builder has opened it. The modal has:

- **Path name:** editable, kept in sync with the title.
- **Tags (Ai-generated):** update continuously as the path is built and decide how people find the path when they search. In the prototype they're derived from node names.
- **Executive summary:** written by the builder, or generated with Ai (a "Generate with Ai" button, which becomes "Regenerate with Ai").

**To design: prerequisites and level (Ray, 2026-12-15).** (How this works across all three doors, with no level taxonomy, is in [Taxonomy and Discovery](taxonomy-and-discovery.md), Prior Knowledge.) A path must establish up front what a learner needs to know before starting, and roughly what level it is (beginner, intermediate, advanced). It matters to learners deciding whether to start, to discovery, and to Ai, which needs it to judge whether a suggestion is "too basic" or "too advanced". The challenge is a novel, light way to capture it without making builders fill in a big form before they can begin. Directions to explore:
- **Prerequisites as links, not prose:** point to other paths (or nodes) the learner should have done first, using composability, plus a free-text line for anything that isn't a path.
- **Ai infers, the builder confirms:** from the name and outline, Ai proposes a level and likely prerequisites as suggestions in Path Details, the same way tags are proposed; the builder accepts or edits. No form to fill in.
- **Path Details opens first (Ray's original intent; the prototype skips it for now to jump straight into building):** a new path starts with the Path Details modal open, and it stays reachable through the Path details button. To keep it light: everything optional, the name already filled in, one plain question (such as "Who is this for, and what should they know first?") that Ai can turn into a level and prerequisites, and "Start building" as the obvious way out. Only on a brand-new path, never again after.
- **Asked later, not first:** building starts with just a name; prerequisites are asked for when the path is about to be shared, when they matter to someone else.
- **Level is relative:** "beginner" means different things in different fields; concrete prerequisites carry more information than a level label, so the label may be derived from them.
- **On the learner's side:** an optional "Before you start" check at the top of the path (a few "Can you…?" questions) that points to a prerequisite path if the answer is no.

### Visual Language

Colour carries meaning consistently across Pathforge:

| Colour | Meaning | Examples |
|---|---|---|
| Green | Add or create | Add node pill, + icons on value-add lists |
| Blue (accent) | Selection, links, navigation | Selected node, Edit, links |
| Amber | Ai | "Ai-generated" and "Ai Required" tags, Ai feature toggles, and every Ai action button (an amber pill with the sparkles icon: Add node with Ai, Generate with Ai) |
| Red | Destructive | Delete confirmation, press-and-hold delete |

Controls carry meaning by shape (settled on the landing page, 2026-12-15, and meant for the whole product):

| Control | Use for | Look |
|---|---|---|
| Toggle button | One thing, on or off (background on/off) | Pressed = blue tint, blue icon, soft blue border; unpressed = plain grey |
| Segmented control | Choosing one of several modes (light/dark) | Sunken track; the active option is a raised tab with a soft shadow that slides, its icon blue |
| Panel button | Opens a panel (background settings) | Plain grey; looks active only while its panel is open |
| Disabled button | An action with nothing to do (Reset when already at the defaults) | Faded, no hover |

## History

### Original Mastery Path vision: horizontal timeline

The first concept was a horizontally scrolling timeline:

- **Horizontal axis:** the learner's progress through the path.
- **Strata (horizontal rows):** one per category of resource, such as video, audio, blog and book. Each resource sits in the stratum for its type, at its point along the timeline.

This is the origin of the strata idea described in [Path Visualization](path-visualization.md).

### 2018 React mock-up: vertical scroll

The React mock-up built in 2018 took a different approach and used vertical scrolling instead of the horizontal timeline.

## How Building Works

*Scope:* the Path Builder is the creator's tool (Share Your Expertise). Learners building their own journey get a different, guided experience; see [Product Entry Points](product-entry-points.md), Build Your Journey.

Building happens in two modes:

1. **Architecting the structure.** The builder lays out the path as an outline of named nodes: what the steps are, how they group into subtopics, what type each is and how it gates progress.
2. **Filling out nodes.** The builder opens each node in the node editor and writes its content.

The UI is a cross between Notion (an outline of blocks you can indent and rearrange) and Google Forms (a structured editor for each item).

## Mode 1: The Outline

A path is a vertical stack of nodes. Nodes can be indented to show subtopics.

### Indentation

- **Each node has a name and an indentation level.**
- **A node can only be indented one level deeper than the node above it,** and it becomes that node's child.
- **Order stays serial.** The outline reads top to bottom, so a learner still meets one node after another. Indentation groups nodes under a subtopic; it doesn't create branches.

### The Node Row

Each node is a long horizontal card. From left to right:

1. **Type icon,** to the left of the name. Choosing a type from the dropdown sets this icon; the row shows the icon, not the type's name.
2. **Name field.**
3. **Node type dropdown.**
4. **Gate dropdown.**
5. **Controls,** on the far right, shown on hover.

Types and gates each have an icon so the outline stays scannable.

### Node Types

Not all nodes are created equal. A node's type says what role it plays:

| Type | Purpose |
|---|---|
| Default *(name TBD)* | A standard step on the path |
| Resources | Things the learner needs to support their learning |
| Reference | Bibliographic references |
| Assessment | Checks what the learner has learned |
| Aside | An optional detour with supplementary material |

The list isn't final.

**Held for later (Ray, 2026-12-15): a Section Header type.** Every unindented (top-level) node would be a section header by default. Sections are built differently because they mark a segue into another part of the path, not just the next step. This bears on the open question of whether a parent node has content of its own or is a heading for its children, and it fits the bold top-level names already in the prototype. Not acted on yet.

**Fixed skeleton, free content (Ray, 2026-12-15).** Like Notion, Pathforge shouldn't lock people into a template. A few structural roles are fixed (a top-level node is a section), but inside them, and in how each node is built out, there's wide freedom, visual customization of sections included. Hierarchy is never required: a path can be nothing but sections, with no indented steps at all, and people will find indentation when they need it through the indent controls. One consequence: since a flat path is all sections, a section must be able to hold content of its own, which answers the parent-node open question for sections.

**To explore: node types as structure (Ray, 2026-12-22).** Today a node's type changes only its label and icon; every type opens the same block editor. The direction is for each type to differ in what it presents. Starting ideas, none decided: **Default**, a narrative step with free blocks; **Resources**, resource cards (title, source, time needed, why it's here) with Ai suggesting and checking links; **Reference**, glossary and cheat-sheet blocks, perhaps built from key-term tags; **Assessment**, question blocks with pass rules tied to the gate, and feedback; **Aside**, optional and skippable, lighter styling, not counted in progress. Questions: does a type give a template (starting blocks), restrict the blocks allowed, or carry its own layout and styling (a node-type layer in the [style cascade](style-cascade.md))? How does it change what learners see, how progress is tracked, and how the gate works? What happens when a node with content changes type? What does Ai offer per type?

### Gates

A gate says how a node affects the learner's progress:

- **Required:** the learner must complete it.
- **Optional:** the learner can skip it.
- **Assessment gate:** the learner must pass an assessment to continue.

### Node Controls

Ray will supply the icons (SVGs) for these.

| Control | Icon | Behaviour |
|---|---|---|
| Move up | Up arrow | Moves the node up. Not shown on the topmost node *(see open questions)*. |
| Move down | Down arrow | Moves the node down. Not shown on the bottommost node. |
| Indent | Right arrow | Moves the node one level deeper. Its children move with it. |
| Unindent | Left arrow | The opposite of indent: moves the node one level shallower, with its children; the siblings below it become its children, so nothing changes position. |
| Add | — | Adds a new node at the same indentation level, directly below this node and its children. Shown on the selected node. |
| Delete | — | Inline confirmation (below). |
| Edit | — | Opens the node editor (Mode 2). |

### Selecting a Node

- Clicking a node selects it. Other nodes are **not** dimmed.
- On the selected node, **Edit is emphasized,** with its label and icon, so editing stands out. All the other controls stay available.

### Deleting a Node

- **Inline confirmation.** Clicking delete expands it into a small "Confirm?" pill. Clicking the pill deletes the node.
- **Nodes with content get a modal instead,** with a dead-man verification step, so filled-out work can't be deleted by accident.

### Adding Nodes

The current proposal has an **Add node** button at the top of the outline, on the far right, in line with the path name. What it does depends on the selection:

| Selection | Result |
|---|---|
| Nothing selected | Adds a node at the bottom of the path |
| A top-level node | Adds a node directly below it and its children |
| A parent node | Adds a new child at the bottom of its children |

Whether this button is needed alongside the Add control on each node is an open question.

### Animation

Structural changes, such as adding, moving, indenting, unindenting and deleting, need animation so the builder can see where a node went and what moved with it.

## Mode 2: The Node Editor

Clicking Edit switches modes:

- The path moves into a **left sidebar** that keeps its full structure and indentation. The sidebar is for navigating between nodes only: none of the outline's node controls appear there. It may get a few controls of its own later, but they're not defined yet.
- The rest of the screen becomes a **Google Forms-style editor** for the selected node.

**Switching views (Ray, 2026-12-16, in the lab):** a **Path / Node** segmented control in the top row, right of the Add buttons and just left of Path details (moved there so it no longer slides around as the Add buttons' labels change with the selection), switches between the outline and the node editor (the selected node, or the first if none is selected). It replaces the "Back to outline" button. After switching (by the toggle or a row's Edit button), keyboard focus goes back to the selected node's row, so the arrow keys keep working without a click. It's a mode choice, so it uses the segmented style (sunken track, raised sliding tab, blue active label), with list-tree and file-text icons. **Compact scale (lab, 2026-12-16):** text down from 13px to 10px everywhere in the builder (node names and top row alike); rows from 46px to 30px tall with less top and bottom padding; row controls from 32–34px to 24px; top-row buttons from 40px to 28px, with 13px icons. The Add buttons are expected to go later, freeing room. **Typeface (lab, 2026-12-16): Inter**, loaded from Google Fonts (the variable version with optical sizes, so small text gets a version drawn for small sizes), falling back to the system font. Everything else in Pathforge still uses the system font stack; whether Inter becomes the product typeface is a style-guide decision.

**What kind of editor it is (Ray, 2026-12-15):** not a WYSIWYG editor. A node is composed from a series of components (blocks), the way Notion stitches a page together and Google Forms stacks questions. Alongside the composing view is a rendered mode that shows the node as finished HTML, the way Obsidian switches between editing and reading views. WYSIWYG was considered and rejected as the wrong pattern.

**Markdown import and export (Ray, 2026-12-15):** a node, and a whole path, can be exported as Markdown and imported from it. To work out: a documented convention for typed blocks that plain Markdown can't express (for example fenced blocks with a small YAML body), so a round trip doesn't lose data; how a whole path maps to files (one file with headings for hierarchy, or a folder of notes with an index, like an Obsidian vault); and how forgiving import is with arbitrary Markdown.

**Spreadsheet import (Ray, 2026-12-15):** a builder could lay a path out in Excel or Google Sheets and import it (CSV, or XLSX directly). A spreadsheet suits the outline, not node content: one row per node, with columns for number (`1`, `1.1`, `2.3.1`, the builder's own numbering, which carries the hierarchy), name, type and gate, and perhaps a short description or link. It's especially natural for teachers and enterprise training teams, who already plan curricula in spreadsheets. Markdown carries content; a spreadsheet carries structure.

**The general principle: many ways in, one model (Ray, 2026-12-15).** A path is one internal model (the outline tree plus each node's blocks), and each import format is an adapter onto it. Export works the same way in reverse. Candidates:

- **Structured formats, free** (no Ai needed; parsing is deterministic): Markdown, CSV and XLSX, OPML (the standard outline format many outliners export), and Pathforge's own JSON.
- **Unstructured sources, Ai-powered** (Ai reads and proposes an outline for a person to accept): a syllabus PDF, a course or documentation page, a YouTube playlist, a reading list. This follows the free vs. Ai line in [AI and Free Features](ai-and-free-features.md): anything that works without Ai stays free.
- **Plugins** could add importers and exporters, as they add block types (see [Plugin Architecture](plugin-architecture.md)).

**Selection and the between-cursor (Ray, 2026-12-16).** Like the outline, the node editor is built around selection, leaning towards no unselected state. A keyboard power feature, value-add and never required: besides moving *on* blocks with the arrow keys, a modifier with Up and Down moves *between* them, showing an insertion line where Enter or "/" inserts, for precise positioning. In the outline, the same insertion line could also take a depth (modifier with Left and Right shifts its indent), so one action can place a first child or a new section, which may close the add-button hole (see Open Questions). Shift+Up/Down already jumps sections in the outline, so the modifier is to be decided (Option/Alt is the usual candidate); either way it should be one scheme across the outline and the node editor. Since it's optional, every placement must also be reachable by mouse.

### Prototype so far (lab, 2026-12-16)

*Everything marked "lab" below was ported to the live builder (inside the landing page artifact) at the end of 2026-12-16.*

- **No container:** the node editor area has no border, background or padding of its own.
- **Toolbar:** a strip the height of a sidebar row, with no border and no background. Tools are square (24 × 24px) and styled like the Path/Node switch's selected tab (its tab colour, soft shadow and faint blue ring; white in light mode, mid-grey in dark), with the icon turning blue on hover. The first tool is **Heading** (Lucide's H icon). Clicking a tool does nothing yet.
- **Blocks start a little below the toolbar** (8px), with no padding around them.
- **Empty node:** one line in a box drawn like the path builder's rows (sharp corners, dotted border, no fill), only as tall as its content: "Select a block above to insert into the node. Tip: begin with a heading" plus the H tool icon, so people can match it to the toolbar.

- **Heading tool (lab):** clicking H slides down a small drawer of five levels (Lucide heading-1 to heading-5). Picking one inserts a heading block below the selected block (or at the end) and puts the cursor in it. Click outside or Esc closes the drawer.
- **Heading block (lab):** a row with dotted top and bottom borders (like the outline), no visible type label (the heading's size speaks for itself: H1 20px down to H5 11px, bold). Left: a persistent grip with a small up arrow above and down arrow below (the first block has no up arrow, the last no down arrow; the arrows move it; dragging the grip works the same way as in the outline: the block dims in place, a blue insertion line shows where it will land, and dropping moves it there, flat for now, with dragging into wrappers to come). Middle: the text field, vertically centred, only as wide as its text (or the "Heading" placeholder when empty), growing as you type up to the width of its column, so it never reaches the side toolbar. Pressing Enter in it leaves the text field but keeps the block selected (its toolbars stay visible). Under it, always shown for headings, a bottom bar: a **level picker** showing the current level's icon (never a bare H) with a menu to switch levels; then the selection tools, greyed until text is selected (italic, underline, strikethrough, link, highlight, footnote, tag; bold is left out because headings are already bold); then the insert tools, always on (emoji or symbol, equation). The formatting buttons don't act yet. Right, after an 8px gap: a vertical toolbar that sets the block's height: **Suggest with Ai** (amber sparkles, top), Border (dashed square), Background (paint bucket), Save as a custom block (component), Settings (gear), and **Delete** (trash, red on hover, bottom). Only Delete works so far.
- **Paragraph block (lab, 2026-12-16):** the toolbar's second tool, a pilcrow (¶, Lucide's paragraph icon). It inserts a text area that starts one line tall and full width (never into the side toolbar), wraps as you type, and takes new lines with Enter, growing to fit. No level switch. Bottom bar: bold, italic, underline, strikethrough, link, highlight, footnote, tag (need selected text), then emoji or symbol and equation (insertions). Paragraph text uses the reading scale (see [Style Guide](style-guide.md)).
- **Heading bar, trimmed (2026-12-16):** the full set of formatting tools was meant for paragraphs. A heading keeps: level picker, **colour**, italic, link, and emoji or symbol. Removed from headings: underline, strikethrough, highlight, footnote, tag, equation.
- **Reading scale (2026-12-16):** headings and paragraphs use one fluid reading scale in both the editor and Preview (Notion's values: paragraph 16px, H1 30, H2 24, H3 20px, headings semibold); the base UI text stays 10px; only node content is large. The scale and its rules live in [Style Guide](style-guide.md).
- **Node options menu (lab, 2026-12-16):** a meatball (⋯) just left of Add with Ai in the block toolbar, so the toolbar's Ai button sits at the right edge in line with the cards' Ai buttons. It holds node-level options: Border, Background, Settings, then a divider and **Save as a template…** and **Apply a template…**. None act yet.
- **Block vs. template (Ray, 2026-12-16):** a **block** is a unit of content *inside* a node (inserted inline; a future toolbar tool will insert saved variants). A **template** is a whole node's structure and styling (block order, heading colours, overrides) saved as the baseline for building another node. Templates belong on the node menu, not in the block toolbar; Ray considers them critical.
- **Two levels of box styling, not redundant (Ray, 2026-12-16):** the node menu's Border and Background style the **node as a whole**, like a div around everything. Each block (heading, paragraph, table and so on) has its **own** border, background, padding and margins. Block styling sits inside the node's container.
- **Style panel (decided and mocked in the lab, 2026-12-16):** both menus now open one **Style…** panel (Lucide palette icon). It's a 310px third column on the right, separated from the editor by the same 24px gap as the outline on the left, that **compresses the editor, never covering it**, and opening it **collapses the outline** to its numbers-only column (closing restores whatever it was). No dividing line between the panel and the editor. Its title sits in a 38px header band (the same tinted band as the block toolbar and the preview note, with dotted rules above and below), lined up with the toolbar; the close button is the same 24px button as the toolbar's ⋯ menu and lines up with it. Titles read "Paragraph styling", "Heading 2 styling" or "Node styling". **Styles never show in the editor itself (Ray, 2026-12-16):** the editor's own components (field borders, focus rings, card rules, selection tint) would clash with a block's border, background and padding, so the editor stays a neutral authoring surface. Instead, a **Live preview** toggle sits at the top of the Style panel, above the tabs (it applies to every tab): off by default; when on, a **floating Live preview window** opens (non-modal: it never blocks the builder) showing the selected block, or the whole node for node styling, rendered with its styles and updating as values change. When it opens, its text column is set to exactly the width of the block's text area in the editor, so lines wrap at the same words (wrapping is preserved); its **height fits the content** (a single heading gets a short window), up to a maximum of 70% of the screen, after which the content scrolls; it opens scrolled to the top. A size the user sets by dragging the corner is remembered and survives moving the window; reopening the preview fits the height to the content again. To revisit later: fine-tune the height maths per block type, and whether the window should re-measure when the editor's width changes. It can be dragged anywhere by its title bar (it stays on screen and remembers where you left it) and resized from its bottom-right corner; its title bar repeats the green live dot and names what's being previewed; its X, or turning the toggle off, closes it. (An inline preview inside the 260px panel was tried first and was too narrow.) The button states its mode: the label, an Off / On word, and a status dot on the right that is grey when off and green with a pulsing ring when live (the same green and pulse as the landing page's "right now" dot). The tabs' visual style is being reconsidered (Ray wants tabs to look different from a two- or three-option switch). Tabs, in order (Ray, 2026-12-17): **Background** (fill swatches, opacity), **Border** (sides, width, style, colour, corner radius; then, below an edge-to-edge rule, padding and margin, four sides each: border, padding and margin are seen together as one box model), **Typography** (leading, tracking, weight, with the readable-limits note), **Other** (empty for now; it shows only the Live preview toggle and the tabs). The Spacing tab was folded into Border. **Panel controls (lab, 2026-12-16):** the panel follows the spacing system in the [Style Guide](style-guide.md) (groups 20px apart, labels 8px above their controls, one all-caps label style, 10px panel text); every slider has a read-only value on its left (no border, flush with the label, reserving its widest value) and the slider is the only way to change it; padding and margin are typed number fields that size to their value; all panel buttons are full-width and 28px. Corner radius was tried with an icon instead of its label and went back to the label, since a lone icon among labelled fields looks out of place. Each tab ends with **Reset to default** (Ray, 2026-12-16), which resets only that tab's settings to the default for this kind of block (the path's or the account's default, whichever applies); it is disabled until something in the tab differs from the default. Footer: "Use as the default for H2s" (or paragraphs, or every node) and, for blocks, **Save as a variant…**. The panel follows the selected block. Controls are mock-ups for now (nothing applies yet). Card menu: Style…, Settings, Delete. Node menu: Style…, Settings, then the template actions. Original proposal: Replace Border and Background in both menus with a single **Style…** that opens one panel with tabs: **Background**, **Border**, **Spacing** (padding and margins), **Typography** (leading, tracking and the like), and room for more. Each tab keeps its "use as default", and "Save as a variant…" sits at the foot of the panel, since a variant is the sum of those tabs. Claude's suggestions: make it a panel beside the card rather than a blocking modal, so changes show live on the content as you adjust; blocks inherit the node's typography unless overridden; typography controls work within readable limits (no body text below 16px, sensible ranges for leading and tracking), the same "brand within limits" rule as colour.
- **Defaults live where styling is chosen (2026-12-16):** a card's menu no longer has a "save" item (it would only duplicate the panels). Each styling panel (Border, Background, and later text colour) offers "use this as the default" for that kind of block (for example all H2s). Card menu: Border, Background, Settings, then Delete.
- **Variants (Ray, 2026-12-16):** a named, saved styling of a base block, such as **Pull quote** (a paragraph with a left border, a background tint and italic text) or **Callout**. Not a new kind of block: a custom implementation of an existing one, built from the Border, Background and text settings. Card menu: **Save as a variant…** (name it; this path or global). Variants appear wherever that block is inserted or changed ("Paragraph · Pull quote · Callout"). **Linked, not copied:** every pull quote uses the variant, so changing it updates them all; in the HTML a variant is a class (`pf-v-pull-quote`) with its rules in the stylesheet. Tweaking one instance makes a local override on that block, which can be reset to the variant. Three levels in all: **default** (how every H2 looks), **variant** (a named alternative), **template** (a whole node).
- **Sharing style kits (Ray, 2026-12-16):** creators can share their templates, variants and defaults (in effect, their own style guide) with others, free and whether or not they monetize: share a code or link, and the recipient imports it. Precedent: Notion's template gallery and marketplace, Figma Community, Canva. To design: imported kits arrive as the recipient's own copy (with an optional "follow updates from the author"); credit to the original creator; kits are data only (JSON and style tokens, never code), so importing is safe; imported styling still passes the theme-aware colour and contrast rules; selling kits follows the monetization rules in [Credibility and Monetization](credibility-and-monetization.md).
- **Share codes (Ray, 2026-12-16):** a creator can export their styles (defaults, variants, templates) as a kit and get a **short unique code** (for example `PF-7Q4K-M2XD`) to paste into Reddit, Discord or anywhere; pasting the code into Pathforge imports the kit. Recommendation: the code is a short reference to a kit stored on Pathforge (short enough to paste anywhere, revocable, versioned, and it can show the author and a preview before importing), rather than the whole kit packed into a long string. A downloadable file (the kit's JSON) covers backups and offline sharing.
- **Style management in account settings (Ray, 2026-12-16):** an account-level style library: every default, variant and template (global and per path) and every imported kit, with rename, edit, delete, duplicate, export (share code or file), import (paste a code or upload a file), revoke a shared code, and choose which kit a path uses.
- **Two save levels (Ray, 2026-12-16):** templates and defaults can be saved **local to this path** or **global**, to the account for every path. The save modal asks which. Same model as settings: account-wide, with a path-level override.
- **Add with Ai (lab, placeholder, 2026-12-16):** an Ai pill (goldenrod sparkles) at the right end of the block toolbar. It will suggest the next logical content after the current selection (or at the end), never inserting by itself: it opens the standard modal titled "Add with Ai", saying where the suggestion would go ("after block 2", "at the end of this node"), with three placeholder choice cards (shimmering skeletons) and Cancel / Insert (Insert disabled for now). Real suggestions come with the Ai wiring.
- **Text colour (lab, 2026-12-16):** Lucide's baseline icon (an A over a line), with the line drawn in the current colour, opens swatches: **Default** (follows the theme's text colour) and six theme-aware colours (blue, green, amber, red, purple, grey), each with a light and a dark value so they stay readable in both modes; plus **Custom**, the browser's native colour picker, which stores a fixed colour that doesn't adapt (later: nudge custom colours that lack contrast in the other mode). On both headings and paragraphs (whole-block colour; colouring selected words comes with the formatting engine). It sits a little apart from the heading level picker.
- **Insertion and deletion (lab, 2026-12-16):** the toolbar always inserts directly after the selected block, or at the bottom when nothing is selected, and the new block becomes the selection, so a run of inserts builds downward. After a delete, the block **above** becomes selected, so the next insert lands where the deleted one was; deleting the first selects the new first; deleting the only one leaves nothing selected and the empty-node message returns.
- **Arrow keys follow focus (lab, 2026-12-16):** in node view, Up and Down act on whichever area you last clicked. In the editor they move between the node's blocks and never change nodes (Enter on a selected block goes into its text; Enter in a heading's text comes back out). In the sidebar they move between nodes, and the editor follows. The area you're working in shows its selection at full strength and the other area's selection softer, so the two levels of selection are easy to tell apart. Changing nodes therefore starts with a deliberate click in the sidebar (or the rail, or the go-to-number field). Tab moves between the areas: the selected row and the selected block are each a single Tab stop, so keyboard-only users can do everything without a mouse.
- **Compact side toolbar (lab, 2026-12-16):** to keep cards short (cards are now as tall as their content: the text, then the bottom bar; the extra space that once centred the text in the six-button toolbar is gone), the vertical toolbar now has two buttons: **Suggest with Ai** (sparkles in goldenrod) and a **menu** (meatball: three horizontal dots, Lucide ellipsis). The menu opens a vertical list with each option's icon and name: Border, Background, Save as a custom block, Settings, then a divider and Delete (in red, and working).
- Blocks are kept per node in the browser for now (not in undo yet). **The lab remembers its session (2026-12-16):** the outline, path name, view (path or node), the node being edited, selection, sidebar collapsed or not, Preview, the blocks and the summary are saved in this browser's local storage as you work, and restored when the page loads, so a new version of the lab reopens where you were. Prototype convenience only; real saving is the database design in [Data and ML Strategy](data-and-ml-strategy.md).
- **Go to a node by number (lab, 2026-12-16):** the navigation rail's current-node number is a button; clicking it swaps in a small input in the same place, centred and growing with what's typed (so 3.6.1 fits). Enter jumps to that node (selecting it in path view, opening it in node view); an unknown number shakes red and stays open; Esc or clicking away cancels and the number returns. A real button and input rather than an editable div, for accessibility (it's announced as "Current node 1.2. Go to a node by number").
- **Brand line (lab, 2026-12-16):** the logo and "Pathforge", then "· PATH BUILDER" in 10px caps. A breadcrumb trail with the current node (Pathforge › Path builder › 1.2 / Name) was tried and rejected: it was inconsistent between views and not needed, since the outline already shows where you are.
- **App controls in the builder (2026-12-16):** the builder's top bar carries the same controls as the homepage: the light/dark switch and Log in · Sign up, right of the brand line. The theme is one app-wide choice saved under the same name as the homepage's, so switching in the builder or on the homepage changes both.
- **Preview theme (2026-12-16):** the Live preview window has its own small light/dark switch, left of its X. It starts matching the app theme and changes only what's inside the window, so a creator working in dark mode can check how learners in light mode will see a block (and the reverse). Implemented by giving the window its own theme class, so its colour tokens re-resolve without touching the builder. Full Preview mode may get the same switch in its note band (placement to decide).
- **Collapsible outline (lab, 2026-12-16):** in node view, a small toggle on the right edge of node 1 collapses the sidebar to a narrow column of numbers only (1, 1.1, 1.2, 2…), with no indentation and no names (every rule the same width), giving the editor more room; the same toggle expands it again. Icons: Lucide chevrons-right-left (pointing inward) to collapse, chevrons-left-right (pointing outward) to expand. The alternative is Lucide's panel-left-close / panel-left-open, the common sidebar convention.
- **Preview (lab, 2026-12-16):** the Preview toggle in node view switches the editor to a read-only rendering of the node: the toolbar, cards, grips and bars disappear, and the blocks are drawn as real HTML (h1 to h5, p) in a dotted box with sharp corners, 24px padding and no background (background still to decide). Sizes match the editor so switching isn't jarring; colours apply; line breaks in paragraphs are kept; formatting will show once it exists. An empty node shows "Nothing to preview yet. Add a block in edit mode." The sidebar stays (not auto-collapsed) and clicking another node previews that node. Nothing inside the preview takes focus. Untick Preview to go back to editing. Turning Preview on closes the Style panel (and its Live preview window) and restores the outline; the panel can't be open in Preview, since there are no blocks to style there. Above the preview, where the toolbar was, a dismissible note reads "This is a working preview of how this node will appear to users.": joined to the preview box as one dotted outline (the note on top, the preview below, a dotted rule between them), a faint neutral tint (5% of the text colour, so it can't be confused with the blue selection), normal-weight text in the main text colour, the same height as the block toolbar plus the gap under it (38px), so preview content starts exactly where the blocks do, a blue info icon on the left and an X on the right (a striped yellow version was tried first); once closed it stays closed (remembered with the session).
- **Node JSON and the converter (lab, 2026-12-16):** `nodeDocument()` turns the editor's blocks into the stored shape (`{ format: 1, blocks: [...] }`, text as runs with marks; see [Data and ML Strategy](data-and-ml-strategy.md)). `nodeToHTML()` converts that JSON to an HTML string: every element gets a class (`pf-h pf-h2`, `pf-p`, theme colours as `pf-c-blue` and so on, custom colours inline), and one shared stylesheet holds the rules for those classes. It escapes all text, turns line breaks into `<br>`, and only allows http(s) links. The canvas preview renders the same classes through its template (the canvas doesn't allow injecting HTML strings), so the preview shows what the converter produces. The translation phase builds the real app on this contract.
- **Refinements (lab, 2026-12-16):** the Add node buttons stay in the path view but don't appear in the node view; a block's bottom bar and side toolbar appear only while that block is selected (unselected blocks show just the grip, arrows and text; the side toolbar's width stays reserved, so text never reflows when selection changes); the heading menus (the toolbar drawer and the level picker) list the five levels stacked vertically.

**Rich text in paragraphs (test, 2026-12-21):** the paragraph block is a live rich-text box (`contenteditable`), not a textarea. Select text and press B (or ⌘B) to bold it, again to unbold; italic (⌘I), underline (⌘U), strikethrough (⌘⇧X) and text colour work the same way (2026-12-21). Marks combine (a run carries a set: bold, italic, underline, strike, colour, always in that order). **The toolbar formats the selection; the Style panel styles the whole block (Ray, 2026-12-21):** whole-block text colour (and later typeface, size and the like) lives in the Style panel's Typography tab, so it can become a default or a variant; selection-based typeface may come later as a mark, limited to the same curated list. Content is stored as text runs with marks, the shape decided below; the editor reads the box into runs on every keystroke and redraws it from runs only when the content changes from outside (switching nodes, moving blocks, restoring a session) or a mark is toggled, keeping the selection. Paste is plain text for now. In the React build this job goes to an editor library (Tiptap/ProseMirror or Lexical) with a transformer to our runs.

**Paragraph toolbar plan (Ray, 2026-12-21):** groups are colour, highlight | B I U S | superscript, subscript | link, footnote, tag | insert at the cursor (emoji, maths, music).
- **Superscript and subscript** are formatting marks with their own section, applied like bold (with a selection they toggle at once; with only a cursor they switch on for what's typed next, once "stored marks" exist), mutually exclusive. Icons: Lucide's `superscript` (x²) and `subscript` (x₂) (Ray, 2026-12-21). **Built 2026-12-21:** ⌘. and ⌘, as in Google Docs; the cursor-only "next characters" behaviour waits for stored marks.
- **Footnotes are references, not superscript:** an auto-numbered marker that points to a note or a source, tied to a future per-path bibliography (sources stored once per path; numbers computed from order, never stored). Icon: custom, T with a raised 1 over a short rule (the classic footnote separator), so it doesn't read as superscript. Long-term; the footnote placeholder is hidden until this icon exists (its old icon is now superscript's).
- **Insert at the cursor:** emoji, maths (Σ) and music (Lucide eighth note, `music-2`) sit together because they insert something where the cursor is rather than styling a selection. Maths and music are placeholders for now (2026-12-21). Both can be inline (a formula or a few notes inside a sentence, e.g. instructions) and will also come as blocks in the top toolbar. Each stores its notation as text and renders it: LaTeX with KaTeX; music likely ABC notation with abcjs (VexFlow or MusicXML if full engraving is needed), using the Bravura (SMuFL) music font. A notation block shows its own second toolbar (maths palette; durations, rests, accidentals) while selected. **Music block (Ray, 2026-12-21):** in the top toolbar, a Music block is a real score editor (staves, clefs, key and time signatures, measures, notes placed on the staff, playback), distinct from inline music in a sentence; both store the same notation, so a snippet could later be expanded into a block. Icon idea: Lucide `music` (beamed notes) for the block, `music-2` (single note) for inline, or a custom stave icon. **Equation block (Ray, 2026-12-21):** display maths as content, unlike inline Σ: centred, full-size notation, multi-line derivations with aligned equals signs, numbered equations with self-renumbering references, step-by-step solutions revealed a line at a time, and possibly graphs (plot y = x², parameter sliders) later. **Placeholders added (2026-12-21):** the top toolbar now reads Heading, Paragraph, Bulleted list (built), Horizontal rule (built; styled only in the Style panel) | Equation block (Lucide square-sigma), Music block (Lucide music), separated by a divider; both do nothing yet and say "coming later" on hover.
- **Emoji and symbol picker: deferred, built on a library** (for example Frimousse, emoji-mart or emoji-picker-element) plus a curated Unicode symbol set searchable by name or code point (U+2192), with an "Insert as normal / superscript / subscript" choice. One Insert picker with Emoji and Symbols tabs.

**Undo and redo in the node editor (Ray, 2026-12-21; built):** one history for the whole builder: outline changes and node content share it, so ⌘Z (Ctrl+Z) and ⌘⇧Z (Ctrl+Y) walk back through both in the order they happened, including from inside a paragraph, bullet or heading (the browser's own text undo is replaced there, because it can't follow the editor's redraws).
- **Recorded as steps:** adding, deleting and moving blocks (arrows or drag); typing (one step per burst in one text area, split by a 1.2s pause); Enter, paste, bold/italic/underline/strike/sup/sub, colour, highlight, links, Reset styles; heading level and colour; every list action (new bullet, join, end list, add, move, delete bullet); Style panel changes that apply (text colour, rule settings, list settings and their resets; a slider drag is one step).
- **Toast:** structural steps (add, delete, move, reset) show the Undo toast; typing and formatting don't, to avoid noise. Undoing shows "Undid: …" with Redo.
- **Cursor:** undo and redo put the cursor back where it was in the text.
- **Across nodes:** undoing a change made in another node opens that node, so the change is visible.
- **How:** every change to a node's blocks goes through one function, which snapshots the blocks before the change (blocks are replaced, never edited in place, so a snapshot costs nothing). Up to 200 steps, kept for the session only, as the data strategy decided.
- **Not covered yet:** the mock Style panel controls that don't change blocks yet (Background, Border, spacing and typography sliders), which are covered automatically once they're wired through the same function; the outline's node-name fields and Path details fields, which keep the browser's own field undo; the browser's Edit menu and right-click Undo inside a paragraph, which bypass our history.

**Tags and the style cascade (2026-12-22, built):** see [The Pathforge Style Cascade](style-cascade.md) for the layer model, tag kinds, and account versus local storage.

**Text areas: one editing engine for every block with text (Ray, 2026-12-21):** the rich-text engine (reading and drawing runs, marks, links, colours, highlight, shortcuts) and the bottom bar work on a *text area*, not a block. A paragraph is one text area (its id is the block id); a bulleted list has one per bullet (`<block>#<item>`). The bottom bar acts on the block's active text area (the bullet last focused). Outlines, table cells and later rich headings plug in the same way: give each piece of text an id and store it through the one function, and every tool works. In React: one `RichText` component per text area and one shared `TextToolbar`.

**Bulleted list block (Ray, 2026-12-21; built):** top toolbar button after Paragraph (Lucide `list`). Starts with one bullet showing dimmed "List item". Only bulleted text inside.
- **Keys:** Enter splits the bullet at the cursor (the rest becomes the next bullet, keeping its formatting); Enter on an empty bullet ends the list and starts a paragraph in its place (bullets after it continue as a second list); Shift+Enter is a line break inside a bullet; Backspace at the start of a bullet joins it to the one above; ↑ on a bullet's first line and ↓ on its last move between bullets; Esc leaves the text. Pasted line breaks become spaces.
- **Bottom bar:** exactly the paragraph's (colour, highlight, B I U S, superscript/subscript, link, insert, Reset styles), acting on the focused bullet.
- **Bullet controls (Ray, 2026-12-21):** each bullet's line ends with the outline rows' own controls, in the same order and style: move up, move down, a green + (add an empty bullet below), the amber Ai + (suggest a bullet below; placeholder, coming later), and delete (trash; red on hover). They appear on hover or while the cursor is in that bullet, with their space always kept (the up arrow on the first bullet and the down arrow on the last are invisible, not removed), so text never shifts. Moving keeps the cursor where it was; adding puts the cursor in the new bullet; deleting moves it to the neighbour, and deleting the only bullet deletes the list. Kept out of the bottom bar on purpose: that bar formats text.
- **Style panel:** a **List** tab first (bullet: disc, circle, square, dash, arrow, check; bullet size; bullet colour, which can differ from the text; indent 0–64px; bullet gap 4–24px; item spacing 0–16px; Reset to default), then the shared tabs.
- **Bullets are drawn,** not the browser's list markers (whose size, colour and spacing support is patchy), so they look the same everywhere; export is still a semantic `<ul>`/`<li>`.
- **Data:** `{ type: 'list', style: { bullet, bulletSize, bulletColor, indent, gap, spacing }, items: [{ id, level: 0, text: [runs] }] }`, defaults omitted. `level` is always 0 for now; nesting (Tab to indent a bullet) is the step towards outlines and comes later.

**Horizontal rule block (Ray, 2026-12-21):** a section break. It has no text, so it has **no bottom bar**: everything about it is whole-block styling and lives in the Style panel (⋯ → Style…), and the rule stays centred in its block whether selected or not. It fills the block's width by default.
- **Style panel for a rule:** a single **Line** tab: Style, Colour (swatch circles), Thickness (Size for ornaments: Small, Medium, Large), Width (full, two thirds, one third), Alignment (centre, left, right), and a working Reset to default. Changes show at once in the editor, Preview and the Live preview window.
- **Styles:** lines (solid, dashed, dotted, double, thick and thin (Oxford/Scotch rule), swelled (the French rule: thick in the middle, tapering to points), fade) and ornaments (dinkus ∗ ∗ ∗, asterism ⁂, fleuron ❦). Ornaments default to a stronger tint (55% of the text colour) than lines (28%).
- **Later:** a rule with a centred ornament (——— ❦ ———) and a labelled divider (—— Part 2 ——), which needs its own text.
- **Data and output:** stored as `{ type: 'rule', style: { color, line, thickness, width, align } }`, defaults omitted; the converter writes a semantic `<hr>` with classes (`pf-hr pf-hr-swelled pf-hr-medium pf-c-blue`), and one stylesheet draws it in the editor, Preview and exported HTML (ornaments via `::after`, so they stay a real `<hr>` for screen readers). Unknown values never become classes.
- **The Style panel's tabs depend on the block:** one panel shell for every block, showing only tabs that apply (a rule shows Line; text blocks show their text tabs).

### Blocks (Ray, 2026-12-16)

*Naming (2026-12-16): these were first called "widgets"; the agreed word is **block**, as in Notion and WordPress's block editor. A node is a stack of blocks; a wrapper is a block that holds blocks.*

A node is built from **blocks**, rendered as stacked cards and inserted at the cursor.

- **Top toolbar:** icons and icon drawers showing, in context, what can be inserted at the cursor. It also holds page-level settings (the page's border and background) and the import of data-driven or custom content: Markdown, LaTeX, SVG, Excel and so on.
- **Cards:** a grip on the left edge, with up and down arrows, for drag and drop and moving. Unlike the path builder (grip only on the selected node), the node editor's grip is **always visible** on every card (Ray, 2026-12-16). Cards indent on the left when they sit inside a wrapper.
- **Moving:** unlike the path builder, where moving a parent node takes its children with it, a block moves alone. Only a wrapper carries its contents. Dragging or the move arrows can take a block into or out of a wrapper (a grouping block): moving down past a wrapper's edge enters it, and moving past the last item leaves it.
- **Wrapper blocks** hold other blocks: tab groups, accordions, grids, plain divs, and more to be found.
- **Text block:** starts as a one-line text box and becomes a text area as soon as you press Enter. Below it, a formatting bar that works only on selected text: bold, italic, underline, strikethrough, link, highlight, tag, symbol or emoji, equations and footnotes. No toggled formatting at the caret (no "turn bold on, then type"): this is deliberately not a full text editor. Built from scratch, with DOM scripting for the selection work.
- **"Suggest with Ai"** sits at the block's upper corner, possibly just outside it.
- **Settings sidebar:** to the right of the block, separated by a gap, for everything that isn't text formatting. Example: borders, on or off per side, with colour, thickness and line style. A style can be saved so it always applies to this block.
- **Custom blocks:** superseded by **variants** (see below): a styled block saved under a name for reuse.
- **Templates:** a whole node page can be saved as a template. A new node can start blank, from a **template** (structure and content), or from a **style template** (the look only). With custom blocks and saved styles, that gives unlimited styling without starting from scratch each time.
- **Insertable blocks:** text, header, horizontal rule, list, visualization, table, graph, block insertion, wrapper, code block, footnote/footer, table of contents, confetti.

**Data (decided, Ray, 2026-12-16):** node content is a JSONB document, not normalized tables (no table per block type, no row per block) (Ray's long-standing choice: it makes the hard problem easier to see and reason about). Blocks are nested, with wrappers holding their children; each text block's content is a flat list of text runs with marks (agreed after Ray first leaned towards nested tags). The reasoning: nest the *blocks*, but store each text block's content as a flat list of text runs, each carrying its set of marks (for example `[{"text": "Hello "}, {"text": "world", "marks": ["bold", "italic"]}]`, with a link as a mark that has an `href`). That's the model ProseMirror, Lexical and Portable Text use. It avoids the main trap of nested inline tags (overlapping formatting, like bold that starts inside an italic phrase, has several valid nestings and needs constant normalising), and it's simpler to apply selection-only formatting to and to export as Markdown.

*(Held questions asked at the end of Ray's description: storage model, learning cards in the toolbar, where saved styles live, what "block insertion blocks" are, visualization vs. graph blocks, when confetti fires.)*

## Settings (for future reference, Ray, 2026-12-15)

- **A settings icon at the far right of the builder's title bar** opens settings for this path: how it renders and how it behaves, for example turning off certain hotkeys or features.
- **Node pickers open a modal by default** (type and gate): room to explain each option. A switch at the bottom of the modal changes it to a compact dropdown instead.
- **Three levels, most specific wins:** account-wide settings (how you like to work, everywhere), path settings (this path), and in-context switches like the one in the modal. Similar to editors with user and workspace settings.
- **To decide:** which level an in-context switch writes to. Proposal: personal working preferences (modal vs. dropdown, hotkeys) belong to the person, i.e. account-wide, with a path-level override; path settings are mainly about how the path renders for learners. Otherwise, when paths have several editors, one person's preference would change the builder for everyone else.

## Ai Suggestions: Expectations (agreed 2026-12-15, being wired up for real)

- **Add node with Ai fills the slot being added to.** It generates the best node for that exact position; it does not move the slot.
- **Context sent with every suggestion:** the path name; Path Details (summary, tags, and later fields as they arrive); the whole outline as a tree (numbers, names, types, gates, indentation), because hierarchy matters as much as sequence; the slot being filled (for example "new node 3.3, a child of 3, after 3.2"); and suggestions already turned down, with their reasons. At step one, the name (and summary, if written) is all there is.
- **Asking for another (proposed):** picking a dismissal reason fetches the next suggestion straight away, using that reason; a "Try another" button beside Accept and Dismiss asks for another without a reason; dismissing without a reason ends it.
- **Generate summary (Path Details):** the Ai button writes the executive summary from the same kind of context: the path name and the whole outline as a tree (sequence and hierarchy), plus any other Path Details fields. It works at any stage; a near-empty outline gives a summary built mostly from the name.
- **Summary already written → suggested edits, shown as an inline diff.** While a suggestion is pending, the summary field is swapped for a read-only preview of the same size: removed words in red with strikethrough on a faint red tint, added words in green with an underline on a faint green tint (strikethrough and underline so it doesn't rely on colour alone). Buttons: Accept (writes the new text), Reject (restores the original), Try another. A word-level diff, rendered as a list of unchanged/removed/added pieces, not styling inside the text box. Accept or reject the whole set first; accepting each change on its own is the same problem as the path analysis approval, so solve it once for both. An empty summary just fills in.
- **Tags follow the summary:** auto-generated tags draw on the name, summary and outline. When the outline or summary changes they can go stale, so eventually they should regenerate (exactly when is still open).

### Later: Ai Path Analysis

One button at the top of the builder, usable at any point, that analyses the whole path and reports how it recommends structuring it. It replaces the idea of per-node "analyse this node" icons, which would crowd every row. Deferred because of the approval problem: it may propose a re-sorted path, and the builder then needs a way to approve changes. Options: approve line by line, approve the deltas (a diff view, like a code review), or accept all with undo.

## Open Questions

- **Drag and drop in the outline (done 2026-12-16):** the path builder was meant to have drag and drop and it was missed. Put it back on the list; the node editor's cards will have it too (a grip on the left edge). **In progress (2026-12-16)** in a separate lab artifact, "Path builder: drag and drop" (https://claude.ai/artifact/TfWv8n2EU1effQgCMy5j5X): a Lucide grip-vertical icon (unrotated) at the left edge of the *selected* node only; it slides open on selection, pushing that row's number right, and other rows don't move; while the node's name field has focus the grip stays hidden (so the row doesn't look indented as you type) and it reappears when the field loses focus; the HTML Drag and Drop API; a node always moves with its children; the cursor carries a box (blue outline, soft shadow) holding the node and its children, up to eight rows then "+ N more"; the subtree dims in place; a blue insertion line with a dot shows where it will land, starting exactly at the left edge of the row it will line up with (no sliding animation, which made the dot appear at the margin or past the rule); the drop level defaults to the level of the row just below the line (insert before it, as its sibling), and pulling right nests deeper, one level per 40px, so small wobbles never change the level; dropping is undoable. **Solved and ported to the live builder 2026-12-16** (Ray: "looks good, and it feels good"). The lab artifact stays open for further builder experiments.

- **Sleeping on it (Ray, 2026-12-15): remove the header Add buttons?** They're tempting to remove, but they do two jobs: their labels ("Add node 3.3") explain what the smaller row buttons will do, and with nothing selected they add a section at the end. There's also a hole to patch first: with a top-level node selected, adding always creates a new top-level node after it, so there's no direct way to add a *first child*. Ray's idea for a bare path: the Add buttons sit below the horizontal rule as the empty state. Candidate patch (Claude): follow reading order, as the unindent fix does: a new node appears directly beneath the current row, so on a node whose children are showing, it becomes the first child (the usual outliner convention, as in Workflowy). The row buttons' tooltips could carry the "Add node 3.3" wording so the lesson isn't lost. Ray's clarification: removing the header buttons removes the only reason to deselect. The hole is that a first child takes two actions (add below the first child, then move it up). Combined proposal (Claude): reading order makes a first child one action; a permanent "+ Add section" row at the bottom of the outline (which is also the bare path's empty state below the rule) makes a new section one action, so no case needs two. Related: remove Esc-to-deselect and give "Add section" its own action (proposed; Esc on a row would still be caught so it can't exit the canvas's play mode).

- ~~What to call a single point on a path.~~ Decided 2026-12-16: **node**, in the docs and the UI ("node" is retired).
- How should Tab and Shift+Tab work? In a name field they currently indent and unindent only when that's possible, and otherwise move focus as usual, which feels inconsistent.
- The gate dropdown sits right after the name, so it lands at a different place on each row. It should line up in a column (deferred).
- Are move up and move down limited to a node's siblings, or can they move a node across parents? Is the first child the "top" that hides the up arrow?
- When a parent is deleted, are its children deleted with it, or moved up a level?
- Does a parent node have content of its own, or is it a section heading for its children?
- Can an aside node have children, so that the detour is a short path of its own?
- What is the default node type called?
- How do type and gate interact? For example, is an Assessment node always an assessment gate, and can an Aside ever be required?
