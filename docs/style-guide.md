# Style Guide

The visual and interaction decisions for Pathforge, gathered in one place as they accumulate. Each entry says what was decided, and where useful why. Mock-up specifics stay in [Landing Page](landing-page.md) and [Path Builder](path-builder.md); this document holds the rules those mock-ups follow. When the prototypes are translated into the real application, this is the source of truth for the stylesheet.

Values below are the prototypes' current values (placeholders until tuned, especially colours); the *rules* are the decisions.

## Foundations for the React build (Ray, 2026-12-16)

The prototypes are being fine-tuned control by control. That work must not be repeated when Pathforge is built in React: the fine-tuning is turned into **foundational principles** here, and the React build starts from them instead of rediscovering them. New principles will keep emerging; each one is added here (or in its section below) as it's decided.

**What carries over, and how:**

1. **Tokens, not values.** Every colour, size, radius, spacing step and duration is a named token (CSS custom properties now, the same names in React). Components use only tokens. Two type scales: interface (10px base) and reading (Notion-like, fluid).
2. **One component per kind of control.** Each pattern below becomes exactly one React component with props for its variations, never restyled per screen:
   - `Button` (full-width in panels, 28px), `ToggleButton` and `ModeToggle` (with status dot), `SegmentedControl`, `IconButton`, `Menu` (meatball trigger, icon + name items).
   - `TextField` (sizes to its text, ellipsis when out of room, placeholder always), `TextArea` (grows with its text), `NumberField` (`icon`, `unit`, `min`, `max`, `step`, `label`, `readOnly`), `Select` (own chevron), `Slider` (notched, paired with a read-only `NumberField`).
   - `Panel` (side column that pushes, 38px header band, close button), `Tabs`, `FieldGroup` (label + control), `Band` (the 38px tinted bar), `Note` (dismissible), `Modal` (the one dialog pattern), `FloatingWindow` (drag, resize, remembered size).
3. **Headless underneath, our styling on top.** Behaviour and accessibility come from headless parts (Base UI or React Aria: number fields, sliders, menus, dialogs, tabs); the look comes only from our tokens and these rules. shadcn's Input Group is the reference for the field-with-addons structure.
4. **The spacing system is built into the components, not added per screen:** Flexbox, no `gap`, collapse to zero, margin on the following sibling, the label owns its gap to the control. A container sets the spacing between its children; children never carry outer margins of their own.
5. **Fields are wrappers.** Anything with an icon, unit or other add-on is a wrapper that draws the field (border, fill, focus ring via `:focus-within`) with the parts inside as flex items, never an overlay positioned on top of an input.
6. **Content decides size.** Fields and toolbars size to their content and grow only into free space; what sits beside them never moves; a value beside a slider reserves its widest value so nothing jumps.
7. **One state language:** one focus ring everywhere, no fill change on focus, placeholders dimmed, colour carries meaning (green add/live, blue selection, amber Ai, red destructive).
8. **Labels are minimal:** icons replace labels only as a consistent set; otherwise one label style.
9. **Keyboard model is part of every component:** arrows follow focus, roving tab stops, Esc backs out a level.
10. **Text areas, not text blocks:** editing, formatting and the bottom bar belong to a text area; blocks with text (paragraph, list, later outline, table, rich heading) are made of text areas. In React: `RichText` and `TextToolbar` once, reused everywhere.

**Rule for future sessions:** when a fine-tuning decision is made in a prototype, ask what the general principle is and record that here, not only the pixel value.

## Typography

### Two scales: interface and reading

Pathforge uses two type scales, the way Notion does (Ray, 2026-12-16):

- **Base UI text: 10px (Ray, 2026-12-16).** Everything that is the tool rather than the content: navigation, the outline (path builder and node view), panels, menus, toolbars, tabs, buttons, notes and modals. Exceptions are deliberate and few: the Pathforge wordmark (15px), the path name title (16–20px), modal titles (12px) and all-caps micro-labels. (A 12px interface was tried and reverted: the point is that only content is large.)
- **Reading text** is content people write and learners read: headings and paragraphs inside a node, in the node editor and in Preview. It uses the **reading scale** below, so the editor shows content at the size it will really appear on the web page.

**The editor and Preview use the same reading scale.** What you type appears at the size learners will see it; switching to Preview removes the editing tools but doesn't change the look. Never give the editor a reduced version of the reading scale: it makes Preview jarring.

### The reading scale (fluid)

These are Notion's values (paragraph 16px; H1 30, H2 24, H3 20px; headings semibold). Body text stays at 16px on every screen and never drops below it on phones; the top three headings ease down slightly on phones using CSS `clamp()` (a rem part plus a small viewport part, so they still respond to browser zoom; WCAG requires text to survive 200% zoom). A first attempt with a larger, bolder scale (body up to 18px, H1 up to 40px, bold) felt too chunky.

| Element | Phone → large desktop | Weight | Line height |
|---|---|---|---|
| Paragraph | 16px | 400 | 1.5 |
| H1 | 26 → 30px | 600 | 1.3 |
| H2 | 22 → 24px | 600 | 1.3 |
| H3 | 19 → 20px | 600 | 1.3 |
| H4 | 18px | 600 | 1.3 |
| H5 | 16px | 600 | 1.3 |

- **Line length:** the comfortable range is 45–75 characters (about 66 ideal). Paragraph blocks are **not** capped in the editor or Preview: they fill the block up to the side toolbar (a cap left the text area short of the toolbar; Ray, 2026-12-16). If long lines become a problem for learners, limit the width of the node's content column in the learner view as a whole, rather than capping individual paragraphs.
- **Spacing:** headings have a small gap below (0.4em); paragraphs 0.75em; a heading after a paragraph gets extra space above.
- In code these are tokens: `--fs-p`, `--fs-h1` … `--fs-h5`, `--lh-p`, `--lh-h`, `--measure`.
- Basis: 16px is the browser default and the widely recommended floor for body text; 16–18px is the common range; ~1.5 line height and 45–75 character lines are long-standing readability guidance (sources in the session that set this: Smashing Magazine, Penn State accessibility, web.dev, Colorado and Shoptet design systems).

### Typeface

- **Builder (trial): Inter**, loaded from Google Fonts as the variable version with optical sizes (small text gets letter shapes drawn for small sizes), falling back to the system font.
- **Everywhere else, for now:** the system font stack (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`).
- Whether Inter becomes the product typeface is still to decide. Check 10px interface text on Windows before deciding.

### Casing and small text

- Homepage and marketing copy writes **"Ai"**, never "AI".
- Small labels such as the brand line's "· PATH BUILDER" are **10px, all caps, letter-spaced** (0.08em), semibold.
- **Top-level nodes are bold** (name and number) in every view.

## Colour

### Tokens, not hex values

Every colour is a named token with a light and a dark value; components use only tokens. Changing a value re-skins everything that uses it. Before the style guide is final, consider consolidating with CSS `light-dark()` so each token's two values sit on one line.

### What colour means

| Colour | Meaning | Examples |
|---|---|---|
| Green | Add or create; also "live" status | Add node, + icons, the "right now" pulse dot, the navigator's current-section dot |
| Blue (accent) | Selection, links, navigation, "on" | Selected node, links, pressed toggles, the active side of a segmented control |
| True blue (info) | Information | Info icons |
| Amber | Ai | Ai tags, Ai action pills with the sparkles icon |
| Goldenrod | Ai action in the block toolbar | Suggest with Ai (`--gold`) |
| Red | Destructive | Delete, confirm-delete |
| Yellow (warning) | Careful, something will be lost | Reset styles modal and button |
| Neutral tint (5% of the text colour) | A quiet band that mustn't be mistaken for selection | The Preview note |

- Don't overload the link blue: status and position indicators use green or neutral.
- The accent blue currently reads violet next to the true-blue info icons; revisit it in the style guide pass.

### Text colour for content

- Content colours are **theme-aware**: Default (follows the theme's text colour) plus blue, green, amber, red, purple and grey, each with a light and a dark value (`--c-blue` and so on), so a colour picked in one mode stays readable in the other.
- **Custom** colours use the browser's native picker and are stored as fixed hex values that don't adapt; later, nudge custom colours that lack contrast in the other mode.

### Contrast

Text meets 4.5:1 in both modes, including small grey labels. Check muted text (`--mu`) and amber Ai text first; they're the likeliest to fail.

## Controls

The shape of a control says what kind of choice it is:

| Control | Use for | Look |
|---|---|---|
| Toggle button | One thing, on or off | Pressed: blue tint, blue icon, soft blue border. Unpressed: plain grey |
| Segmented control | Choosing one of several modes (light/dark; Path/Node) | Sunken track; the active option is a raised tab with a soft shadow that slides with a springy snap; its icon or label turns blue |
| Panel or menu button | Opens a panel, menu or popover | Plain grey; while open, accent blue icon on a pale blue fill (the same as a pressed toggle), driven by `aria-expanded`, so every such button behaves alike |
| Disabled button | Nothing to do right now | Faded, no hover |
| Tool button (node editor toolbar) | Insert a block | Square, styled like a segmented control's selected tab |

- **Blocks without text have no bottom bar (Ray, 2026-12-21):** the bottom bar exists only for selection-based tools, so a block with no text (a horizontal rule, later images and the like) is styled entirely in the Style panel. Its height never changes on selection, so its content stays centred.
- **One Style panel, tabs by block type:** the same panel shell for every block; it shows only the tabs that apply (a rule has a single Line tab).
- **Section breaks follow print tradition:** plain, dashed, dotted, double, thick-and-thin, swelled and fading lines, plus ornaments (dinkus ∗ ∗ ∗, asterism ⁂, fleuron ❦), all in currentColor; lines default to a faint 28% tint of the text colour, ornaments to 55%.
- **Shared text tools (Ray, 2026-12-21):** every block with editable text gets the same bottom bar and the same keyboard formatting, because both work on text areas rather than blocks. A new text block never gets its own copy of a tool; it adds only what is truly its own (a list's Enter and Backspace behaviour, later a table's cell navigation).
- **Per-line controls sit on the line and match the outline (Ray, 2026-12-21):** actions on one part of a block (a bullet now; later an outline row or a table row) use the path outline's row controls, same order and styling: up, down, green add, amber Ai add, delete. They sit at the right end of that line, appear on hover or focus, and keep their space (edge arrows are hidden, not removed). Structural actions never go in the bottom bar, which is for formatting text.
- **Lists draw their own bullets:** sized relative to the text, coloured independently of it, with a set gap and spacing, identical in the editor, Preview and export.
- **Reset styles (Ray, 2026-12-21):** a block's bottom bar ends, right-aligned, with **Reset styles** (reset icon and words), disabled when there's nothing to reset. It always asks first, in a warning-tone modal. A paragraph loses every mark except links, and its block colour; a heading loses its colour. The text stays.
- **Toolbar versus Style panel (Ray, 2026-12-21):** a block's toolbar acts on the selected text (marks: bold, italic, underline, strikethrough, colour, link); the Style panel acts on the whole block (typeface, overall colour, size, spacing, border, background). Toolbar buttons are grouped by dividers: colour | B I U S | link, highlight, footnote, tag | insert (emoji, equation). A mark button shows pressed when the whole selection has it.
- **Tags are chips with a border, always (Ray, 2026-12-22):** a tinted fill, side padding, and a border that can't be removed; creators choose round or sharp corners and a solid, dashed, dotted or double border (double draws at 3px so both lines show).
- **Highlights are tints (Ray, 2026-12-21):** a highlight is a translucent tint (32%) of a theme colour, never a solid fill, so text stays readable and the highlight adapts to light and dark mode; custom highlight colours are tinted the same way. The highlight button mirrors text colour: an icon with a colour bar underneath showing the current choice, and the same swatch menu.
- **Remove only when there's something to remove (Ray, 2026-12-21):** the colour menu offers a swatch-sized remove button (red circle with a line through it) as the first item, only when the selected text or block already has a colour.
- **Text rendering:** antialiased font smoothing across the app (`-webkit-font-smoothing: antialiased`), so text isn't drawn heavier than its weight on macOS.
- **Menus:** "more options" uses the **meatball** (⋯, horizontal), never the vertical kebab, which would be confused with drag grips. Menu items show an icon **and** a name.
- **Menus and drawers close** on any click outside them or Esc; nothing invisible is laid over the page to catch clicks.
- **Modals are one pattern everywhere (Ray, 2026-12-16; restyled 2026-12-21):** the native `dialog` element, about 440px wide, **square corners**, 1px border, the surface colour, a deep soft shadow, a dimmed backdrop and the same short spring-in animation. At the top, a **38px header band** modelled on the Style panel's header: an icon and an all-caps 12px title on the left, room for more icons, and a 24px close (X) button on the right. The band is tinted by the modal's **tone** with a 3px stripe of that colour along the top. Then the body (a question in the main text colour, a muted explanation, the content) and actions right-aligned (secondary, then primary). Esc and the X both close it. In React this becomes one `Modal` component with a `tone` prop.
- **Tone vocabulary for modals and toasts (Ray, 2026-12-21):** five tones, so a glance says what kind of moment it is:

  | Tone | Colour | Use | Examples |
  |---|---|---|---|
  | Neutral | the 5% text tint, no coloured stripe | forms, settings, everyday tools, Ai features (their gold sparkles icon carries the Ai identity) | Path details, Link, Add with Ai, the undo toast |
  | Info | blue (`--info`) | help and reference | Keyboard shortcuts |
  | Success | green (`--grn`) | done, created, thanks | the feedback thank-you toast |
  | Warning | yellow (`--warn`: `#A16207` light, `#FACC15` dark) | careful: something will be lost | Reset styles |
  | Danger | red (`--red`) | destructive | Delete node |

  The primary button can take the tone (Reset styles is a yellow button). Ai keeps amber/gold for its icons and pills, never for a whole band, so it can't be mistaken for a warning.
- **Toasts share the tones:** square, the tinted surface with the 3px stripe on top, text in the main colour, actions as small subtle buttons.
- **Loading placeholders** inside modals or lists are shimmering skeleton bars (with a still version for reduced motion), in dotted boxes like the content they stand in for.
- **Vocabulary:** a *block* is a unit of content inside a node (a heading, a paragraph, later a table or a wrapper); a *default* is how every block of a kind looks; a *variant* is a named alternative look for a kind of block (Pull quote, Callout), linked so changing it updates every use; a *template* is a whole node's structure and styling saved as a starting point. All are saved either to this path or to the account (global), and creators can share them as style kits.
- **Brand within limits:** creator styling (defaults, variants, templates, imported kits) always goes through the theme-aware colours and contrast checks, so it stays readable in light and dark mode and on every screen.
- **The node editor's toolbar stays put (Ray, 2026-12-21):** it sticks directly under the builder header while the blocks scroll (CSS `position: sticky`). The header's height varies, so it is measured and shared as `--hdr-h`; the Style panel sticks at the same line, so its header band always lines up with the toolbar. A sticky band's translucent tint is laid over the page colour so content never shows through.
- **A sticky element's column must be full height:** sticky only works within its container, so a column holding a sticky toolbar stretches to the layout's full height (in Node view the editor column does), otherwise a short or empty node lets the toolbar scroll away.
- **The current node stays in view (Ray, 2026-12-21):** in Node view, the current node's row in the outline is sticky: pinned under the header, level with the editor toolbar, when scrolled past, and pinned to the bottom of the screen when it's further down the list. **Only while pinned** it grows to the toolbar's height (38px), growing over the row it covers so nothing else moves; in its place it's an ordinary 30px row.
- **No doubled lines under the header:** in Node view the header drops its scrolled border and shadow, because the toolbar band's own dotted rule already separates them.
- **Bars are one band (Ray, 2026-12-16):** the node editor's toolbar, the Style panel's header and the preview note are the same 38px band: a faint neutral tint (5% of the text colour), dotted rules above and below, contents vertically centred, padding on both sides. They line up across the screen, and content starts at the same line below them in every mode. The first block shares the band's bottom rule instead of stacking a second line.
- **One app theme, scoped preview themes:** the light/dark choice is app-wide and the same everywhere (homepage, builder), using the same segmented sun/moon switch. Previews may carry their own light/dark switch that affects only the preview, so creators can check both modes their learners will see.
- **Floating windows for live previews:** a non-modal window that floats above the builder, never blocks it, can be dragged by its title bar and resized from its corner, and closes with its X. Its title bar is the standard 38px tinted band. Use it when something needs room to show real output while you keep working (the Live preview); use a modal only when the user must finish something first.
- **Minimize labels; prefer an icon inside the field (Ray, 2026-12-16).** As in Figma, a field identifies itself with an icon on its left edge instead of a text label above it, wherever the icon is unambiguous and the field belongs to a set that can all take icons (see "Icons only as a set" below). The aim is vertical compactness: a label above a field costs about 20px. Group headings (PADDING, MARGIN) can stay; per-field labels within a set (Top, Right, Bottom, Left) are the first to go. Every numeric field is to be evaluated one at a time against this: icon if it's clear, a one- or two-letter glyph (W, H) if no icon is, a text label only as a last resort. An icon-only field still has an accessible name (`aria-label`) and a tooltip. Built as one field, not an overlay: a wrapper draws the border, fill and focus ring (`:focus-within`) and holds icon, borderless input and unit as flex items.
- **One label style in panels:** every label (section labels like SIDES, FILL, PADDING and field labels like OPACITY, WIDTH) is 10px, bold, all caps, letter-spaced (0.06em), in the muted colour, and sits 8px above its control. Option text beside a checkbox (Top, Right…) stays in sentence case.
- **Value controls are a read-only value plus a notched slider:** the slider is the only way to change the value. The value on its left (with its unit, e.g. 12px, 100%) is display text, not a field: no border, fill or side padding, so it lines up flush with the label above and nobody tries to click it. It reserves the width of its longest possible value, so the slider never shifts as the number changes. The slider takes the rest of the row; the slider snaps to sensible steps and shows tick marks. Current settings: border width 0–12px in 0.5px steps (ticks every 1px, default 0); opacity 0–100% in 5% steps; corner radius 0–24px in 1px steps; leading 1–2× in 0.05 steps; tracking −0.05 to 0.2em in 0.01 steps.
- **One number field component (for typed values without a slider, e.g. padding and margin):** options for a left icon and a right unit. The wrapper is the field (border, fill, 8px side padding, focus ring via `:focus-within`); icon, input and unit sit inside it as flex items 4px apart; the input itself is borderless. It's a text input with a decimal keypad, not a native number input (native ones can't size to their text and fight partial typing). Typing keeps what you typed until you leave the field: backspace and partial values like "1." work, the value updates live whenever it parses, and it snaps to the step on Enter or blur. Escape restores the last value, and Up/Down step by one (Shift for ten). The read-only value beside a slider takes the same left icon and unit options.
- **How the field component is built (first draft, 2026-12-16; to be tightened):**
  - Markup: `wrapper.nf` > `[icon svg.nf-ic]` + `span.nf-sz[data-v]` > `input.nf-in` + `[span.nf-unit]`. The read-only variant (`.nf-ro`) swaps the input for `span.nf-val` (value and unit together).
  - Wrapper: `inline-flex`, centred, 26px tall, 8px side padding, 1px `--ln` border, 6px radius, `--bg` fill; focus ring on the wrapper through `:focus-within` (2px `--ac`, 2px offset); the input has no border, fill or outline of its own.
  - Children spaced by a margin on the following sibling (4px), no `gap`. Icon 12px, muted colour; unit muted.
  - Content sizing: `.nf-sz` is a one-cell inline grid; its `::after` holds an invisible copy of the text (`data-v`) in the same cell, so the cell, and the input stretched over it, are as wide as the text. The editable field copies its current text (or placeholder); the read-only value copies its *longest possible* value plus unit, so a slider beside it never shifts.
  - Read-only variant: no border, fill or padding, so it sits flush with the label above.
  - Behaviour (editable): text input with decimal keypad, draft kept while typing, live commit when the text parses, clamp and snap on Enter or blur, Escape restores, Up/Down step (Shift ×10).
  - In the React build: one `NumberField` component with `icon`, `unit`, `min`, `max`, `step`, `label` (tooltip and accessible name) and `readOnly` props, on Base UI's NumberField parts.
- **Icons only as a set (Ray, 2026-12-16):** use icons in place of labels where a panel has many numeric fields that can all take one, so the icons read as a system (padding and margin sides, X/Y/W/H). A single icon among labelled fields looks out of place: an outlier keeps its text label. (Corner radius was tried with a quarter-circle icon, `M2 10.5V7a5 5 0 0 1 5-5h3.5` in a 12×12 box, and went back to its label for consistency.)
- **Dropdowns draw their own chevron** inside the box (the browser's arrow is hidden), so it never spills past the edge.
- **Label-and-control pairs breathe:** in panels, 8px between a label and its control (the label's bottom padding), 20px between one group and the next (a margin on the following group), 8px between fields in a row, so pairs never read as running into each other.
- **Buttons in a side panel are full width and all the same height (28px)**, with their icon and text centred (Reset to default, Save as a variant…, Live preview). Small controls (tabs, swatches, checkboxes, the close button) keep their own sizes.
- **Side panels push, never cover:** a panel such as Style opens as its own column and compresses the content beside it, so the thing being edited stays visible and changes show live. To make room, it can collapse other columns (opening Style collapses the outline, and closing restores it).
- **Mode toggles share one style (Preview, Live preview):** subtle surface fill, 1px border, 8px radius, grey text that darkens on hover; on = pale blue fill, blue text and border; a status dot on the right that appears only when on: green with a pulsing ring, popping in with a small spring; when off there is no dot. Icon and label are centred together, and the dot sits at the right edge outside that centring (on full-width toggles like Live preview); a toggle in a row of buttons (Preview) is only as wide as its content and grows by the dot when on (green means live, as with the landing page's "right now" dot). The dot, the fill and the screen-reader state say on or off, so no separate Off / On word.
- **Dismissible notes** (like the Preview note) are joined to what they describe, have an info icon on the left and an X on the right, and stay dismissed once closed.

## Icons

- **Lucide**, inline SVG, stroke icons; never emoji in the interface.
- **Composite icons keep the family's weight (Ray, 2026-12-21):** when an icon is scaled down to share its box with something else (the highlighter above its colour bar), its stroke is scaled up to match (stroke ÷ scale), so it draws at the same weight as every other icon, and its height matches its neighbours (the text-colour "A").
- Chosen so far: grip-vertical (drag; unrotated), ellipsis (more), pilcrow (paragraph), heading and heading-1 to heading-5, baseline (text colour, its underline drawn in the current colour), sparkles (Ai), wallpaper (background toggle), sliders (background settings), chevrons-right-left / chevrons-left-right (collapse / expand the outline), list-tree and file-text (Path / Node), eye (Preview), info, x.

## Layout and structure

### How spacing is built (Ray, 2026-12-16)

- **Flexbox by default.** Use Flexbox for layout unless there is a functional reason to use Grid (a true two-dimensional layout where rows and columns must line up). Don't use the `gap` property.
- **Fixed-size pieces never shrink:** in a column that can run out of height (a panel with a maximum height), its pieces don't shrink to fit (`flex-shrink: 0`); the column scrolls instead. Otherwise fixed bars like the 38px header get squeezed.
- **Collapse to zero, then add only what's needed.** Groups of elements start with no padding and no margin.
- **Group what belongs together.** A label and its control are one group (a wrapper element), with no padding or margin of its own.
- **Space between elements is margin, never padding.** Spacing between sibling groups is a margin on the following sibling (`> * + *`), set by the container's rules, so every pair is spaced identically. Padding is only for space *inside* an element.
- **Inside a group, the label owns the small gap** to its control as bottom padding (8px in panels).
- Current panel values: 20px between groups, 8px label to control, 8px between fields in a row.
- **Fields are padded evenly inside:** in dropdowns, text sits 10px from the left edge and the chevron 10px from the right; number fields use 8px on both sides around their icon, value and unit, so nothing crowds either side.
- **Rules divide sections within a tab, edge to edge (Ray, 2026-12-17):** when a tab holds more than one section (Border: the border settings, then padding and margin), a dotted rule (`--rule`) separates them, running to the panel's own edges, not its inset content edges, with the normal 20px group spacing above and below.
- **Side panels have 10px on both sides (Ray, 2026-12-17; trial):** the panel's header band and all its content share one 10px inset left and right, so header and body line up. A panel that scrolls on its own reserves its scroll bar's lane (`scrollbar-gutter: stable`), so the bar never draws over the controls and content never shifts when scrolling starts.
- **Sections of a panel breathe more than their parts:** 10px between the panel's own pieces (header, Live preview, tabs), 20px between the tabs and the first group.

- **Rules, not boxes:** outline rows and node-editor blocks are separated by dotted rules (`--rule`), with sharp corners and no fill. Rules inside a section are indented with their row; the rule under a section's last row runs the full width, marking the section boundary.
- **Boxes for rendered content:** Preview is a dotted box, sharp corners, 24px padding, no background.
- **Nothing reflows on selection:** space for things that appear on selection (a block's side toolbar) stays reserved, so text never rewraps when selection changes. The outline's grip is the one deliberate exception: it slides open on the selected row only.
- **Spacing between neighbours never depends on content length (Ray, 2026-12-19):** an element sizes to its content and the space after it is fixed, rather than giving the element a fixed minimum width (which makes the space shrink as the content grows). Outline node numbers size to their text and sit 16px from the node-type icon at every depth, whether the number is 1 or 3.4.1.
- **Icons set a toolbar's width; text only widens it when needed:** the side rail is as wide as its 34px icons, and its node number (or the go-to field) widens it only when the text is longer than fits.
- **Text fields fit their text:** the path name, node names, number fields and the heading field are as wide as what's typed in them, never a fixed width. A field grows only into free space: whatever sits to its right keeps its full size and never wraps or moves, and once the field runs out of room it stops growing and cuts its text off with an ellipsis. Only multi-line fields (paragraphs) fill the width. A bullet's text box is as wide as its text too (or its placeholder), wrapping only when it reaches the bullet's controls; clicking the empty rest of the line puts the cursor at the end of the text.
- **Every field that can be emptied has placeholder text,** and an empty field takes the width of its placeholder. Text fields name what goes in them ("Name this path", "Name this node", "Heading", "Write a paragraph…"); number fields show their default value; the go-to field shows "#".
- **Placeholders look like placeholders:** muted colour at 55% opacity, one rule for every field, so placeholder text is never confused with a typed value or with a label (labels use the same muted colour at full strength).
- **Compact interface scale (builder):** 10px text, rows 30px, controls 24px, top-row buttons 28px with 13px icons.
- **Content fields breathe more than interface rows:** the node editor's heading and paragraph fields have 8px and 12px of padding above and below the text, and each card has 8px above and below its content, with the same 8px between a field and its bottom toolbar, so a field's focus outline never crowds the card's rules or the next card, and the cards' side toolbar keeps 6px clear of the right edge (the block toolbar matches, so the Ai buttons line up).

## Motion

- Motion is short and purposeful: a springy snap for segmented controls, a quick fade when the node editor switches nodes (no movement), a brief drawer slide for menus.
- **Every animation has a reduced-motion version** (usually none).

## Keyboard and focus

- **Focus rings, not border changes:** a focused field (text input, text area, dropdown, and buttons too) keeps its natural border colour; focus is shown by one standard ring: a 2px outline in the full accent blue, offset 2px from the border so a small gap shows between them. Every field type uses this same ring (the path name included).
- **No fill change on focus (Ray, 2026-12-16):** clicking into any field, anywhere in Pathforge, never changes its background: it keeps whatever is beneath it (the page, a card, a selected row's tint). The focus ring and the text cursor are the only signals that you're inside it.

- **Arrow keys follow focus:** they act on the area you last clicked (the outline's nodes, or the editor's blocks), never jumping between areas.
- **Roving tab stops:** each list (outline, blocks) is one Tab stop, landing on its selected item.
- **One undo history (Ray, 2026-12-21):** ⌘Z and ⌘⇧Z/Ctrl+Y work everywhere in the builder, including inside text, over one shared history of outline and content changes. Structural steps announce themselves with the Undo toast; typing and formatting undo quietly. Any new feature that changes content must change it through the shared path so it's undoable automatically.
- **After switching views,** focus returns to the selected item, so the keyboard keeps working.
- **Esc** closes menus first, then backs out a level (a text field to its row, and so on).
- **Shortcuts live at two levels (Ray, 2026-12-21):** the keyboard modal holds navigation for the current view only (Path view and Node view each have their own list), opened with ? or ⌘/ (Ctrl+/), which works even while typing. A block's own shortcuts (formatting and the like, which differ by block type) are in a popover from a keyboard button in the selected block's side strip, above the ⋯ menu. Any new shortcut goes in whichever of the two it belongs to, and in the tooltip of the button it triggers. Shortcuts show ⌘ on Macs and Ctrl elsewhere.

## Related

[Path Builder](path-builder.md) · [Landing Page](landing-page.md) · [Landing Page Log](landing-page-log.md)
