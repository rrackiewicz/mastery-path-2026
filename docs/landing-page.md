# Pathforge Landing Page

Copy and structure for the landing page, matching the working mock-up (a private Design artifact: https://claude.ai/artifact/Fx2s3LYXicRjWPuBwmYubj). Homepage copy writes "Ai" with a lowercase i.

**Out of scope:** enterprise, the fourth category of user (see [Product Entry Points](product-entry-points.md)), isn't covered by this page.

## Network Background, Navigator and Playground

- **Background:** the learning-network visualization (see Ideas for Later for its design) sits behind the hero and Choose Your Path, drawn on a 2D canvas, with a calm area that dims it behind the headline. Every node's label is shown by default, at every width. Other defaults change with width:
  - **Desktop:** 25% opacity, close camera, lines 100%.
  - **Tablet:** 22% opacity, lines 90%.
  - **Phone:** 18% opacity, middle camera, lines 70%, slower orbit, smaller labels.
  
  It pauses when off-screen or the tab is hidden, and shows a still frame for reduced motion.
- **Navigator:**
  - **Wide screens (1200px and up):** a rail on the right edge with previous and next section arrows and one dot per section (Start, Choose your path, Learners and creators, Anatomy of a path, Composability, Discovery, Core tenets). The current section's dot lights up green as you scroll (green, not the link blue, so link colour isn't overloaded; the "right now" live dot is green too), and clicking a dot scrolls there. Below the arrows, after a divider, is the background toggle (Lucide wallpaper icon; pressed with a blue tint while the network shows, the default). After a second divider is the settings button (sliders), which looks active only while its panel is open. The two have deliberately different affordances: one is a lasting on/off state, the other opens a panel.
  - **Narrower screens:** a single round button in the bottom-right corner opens a sheet with the section list and the playground.
- **Playground:** the settings button on the rail opens a panel, titled "Background" with a small graph icon, to play with the background: opacity, camera distance, tilt, orbit speed, network lines, spark pace, labels, trail colour, drift and sway, calm area, and "Peek: hide the page". Its header has three icon buttons: Reset (back to the defaults for the current width; disabled until a setting differs from the defaults), Pause/Play (the icon swaps; pausing freezes the camera orbit, drift and the spark, and sliders still redraw the still frame), and Show/Hide background (the same wallpaper icon, a pressed toggle styled like the rail's wallpaper toggle and sharing its state), then a divider and Close. Hiding fades the network and calm area out and stops the animation. A visitor's tweaks and their hide choice are remembered in their browser.
- **Delight, not a feature:** the playground is kept on the real site as a discoverable extra (a Kano "delighter"). It stays findable but unannounced, and it should never cost the page anything.
- **Theme control:** left of Log in, a two-part segmented control (sun / moon) on a slightly sunken track; the active side is a raised tab with a soft drop shadow that slides across with a springy overshoot, and its icon turns accent blue. The icons animate too: the sun spins into place, the moon rocks upright. In dark mode the tab is a lighter grey than the track so it stays visible (`--segtr`, `--segth` tokens). It is a mode choice, so it looks different from the on/off toggles. It follows the system setting until the visitor picks the other side; that choice is remembered. Picking the side that matches the system clears the saved choice and goes back to following the system, so there is no separate "System" option.

## Header

The Pathforge wordmark sits on the left, with an anvil icon in true blue before it (a stand-in for a real logo). "Log in · Sign up" are small, quiet text links in the top right, and this is the only place they appear. Signing up unlocks persistence, not access (see [Product Entry Points](product-entry-points.md)).

The header is **sticky** (the 2026 norm for long product pages, and it matches the builder's fixed header): slim (about 56px), translucent (the page background at 80% with a backdrop blur, so content and the network show faintly through), and borderless at the top of the page, gaining a hairline border and soft shadow once you scroll. On phones (under 768px) it hides while you scroll down and returns as soon as you scroll up. Section headings keep an 84px scroll margin so the header never covers them when the navigator jumps. (The page root uses `overflow-x: clip` rather than `hidden`, which would stop sticky from working.) If the blur over the animated network proves distracting, the fallback is an opaque background once scrolled.

## Hero

**Eyebrow:** POWERED BY Ai (display capitals with a lowercase i)

**Headline:** Forge your path to anything worth learning.

**Value proposition:** **Build** or **follow** a guided path through the best of what's already online — not locked into one platform's way, not left guessing what comes next.
### Start Box

The question reads "What do you want to **learn**?" The word "learn" is clickable: it has the accent colour, a dotted underline and a swap icon, and it rolls to "share". Shortly after the page loads, it rolls to "share" and back once to show it can change. This is skipped when the visitor has turned off motion in their system settings.

| | Learn mode | Share mode |
|---|---|---|
| Question | What do you want to learn? | What do you want to share? |
| Placeholder (random each load) | e.g. full stack development, sewing, sculling… | e.g. sourdough baking, data visualization… |
| Button | Build Your Journey | Name Your Path |

- The button stays disabled until something is typed.
- **In share mode, Name Your Path opens the Path Builder** (it's for path builders, not learners), with the typed name as the path name and an empty outline. On click (or Enter in the field), the button plays the forge ceremony: "Firing up the forge" with animated ellipses, beside a pulsing dot that steps up one blacksmith heat colour per pulse (1.1s each): cold iron `#3A3D44`, faint red `#5B1A12`, blood red `#8B1E14`, cherry `#B3261E`, bright cherry `#D9381E`, orange `#EA580C`, yellow `#FCD34D`. Yellow is mild steel's working heat, so it means the forge is ready: the dot flares and the page swaps to the builder (about 7.7 seconds in all, lengthened from 5.7 so there's time to appreciate it). Clicking the button while it heats skips straight to the builder; the cursor stays a normal pointer (no spinning progress cursor, which would be redundant with the dot and would hide that clicking skips). Reduced motion: a glowing yellow dot for about a second. It's a ceremony, not a real wait (the "labor illusion" family); in the real product it would be a normal same-tab page change, so this timing is a taste call. **How it's built:** the builder lives in the same artifact as a second artboard (`Builder.dc.html`), mounted by the landing page, so nothing opens in a new tab and the name is handed over directly. The Pathforge logo in the builder swaps back to the landing page, where it was left (scroll position, theme, background settings). The builder stays loaded: naming the same path again resumes its outline; a new name starts a fresh one. Each page keeps its own state and keyboard shortcuts (the builder only listens for keys inside its own outline). The browser's Back button doesn't go back, because it's one page. (History: the first version opened the builder artifact in a new tab after the animation, which browsers and the artifact sandbox block; a plain link worked, but the name never arrived.) Learn mode's Build Your Journey (the learner's AI-built journey) isn't linked yet.
- A clear (×) button appears inside the field once there's text, and typing never runs underneath it.
- The note under the field, with an info icon, is the same in both modes: "No account needed — your progress is stored in this browser."

### Right Now

A tag cloud beside the start box on wide screens and below it on narrow ones. It follows the learn/share mode.

- **Learn mode:** "People are learning right now" shows topics, newest first. Each tag links to search results for that topic.
- **Share mode:** "People are building right now" shows the names of paths being built. These aren't links, since the paths aren't live yet.

The cloud is a snapshot taken when the page loads, held to the start box's height on wide screens. It stays hidden until the real numbers look healthy, and it only draws on published or shared paths or totals, never on what an individual is privately learning.

## Choose Your Path

Three cards with equal weight and equal height. Each card has a high-level line, a call to action and a "Learn more" that expands only that card. When it expands, a line draws across the card and the new text arrives in stages.

### Build Your Journey `Ai Required`

Tell us what you want to learn. Ai helps you find the best resources, and you decide the path forward. Learn solo or with an accountability partner — the community is always there when you need it.

**Call to action:** Select topic →

**Learn more:** Start with a topic, not a full plan. Pathforge surfaces resources from across the web — videos, books, articles, communities — and you decide what goes in, in what order, and how deep.
- Nothing joins your path without your say.
- Your path grows as you go, shaped by what you've actually learned.
- Pair with an accountability partner on the same terrain, or go solo.

### Follow a Path `Ai Optional`

Join a community of learners on a journey built by someone who's walked it before. Learn together, ask questions, and progress alongside others.

**Call to action:** Browse paths →

**Learn more:** A path is one person's considered opinion about what to learn and in what order. Each step links out to a resource wherever it lives, with the creator's note on why it matters here and what to watch for.
- Learn alongside others on the same path; people a few steps ahead help those behind.
- Paths never sit behind a paywall. Where a paid resource is recommended, a free alternative is offered too.
- Follow several paths at once and switch when you need a change.

### Share Your Expertise `Ai Recommended`

Name your path. You bring the structure and the why. Build a community of learners, earn credibility, and eventually [monetize what you've built](#monetizing-modal).

**Call to action:** Name your path → (switches the start box to share mode)

**Learn more:** You don't record or upload anything. You forge a path through the best of what's already out there — your own videos, posts and projects, or anyone else's — and write the why that holds it together.

Example path · Sourdough from scratch:

| Step | Source |
|---|---|
| Feeding your first starter | Video on YouTube ↗ |
| The microbiology of a rise | Free university lecture ↗ |
| Your first loaf, step by step | Your own blog post ↗ |
| Reading the crumb | Chapter 4 of a bread book |
| Troubleshooting dense loaves | Community forum post ↗ |

Credibility comes from how your learners do, not from credentials.

## For Learners

The second item in both For Learners and For Creators is a range item. Both use the same short-and-long pair, picked at random on each load from six:

| Short (a weekend, several resources) | Long (years) |
|---|---|
| Rebuilding Honda lawn mower carburetors | Mastering the piano |
| Brewing your first batch of beer | Becoming fluent in Japanese |
| Baking your first sourdough loaf | A career in data science |
| Setting up a home media server | Building furniture by hand |
| Learning to solder | Mastering classical guitar |
| Building your first website with Ai | Sailing open water |

Short examples must still be worth a path: too much for a single video, or several videos joined in a deliberate order. A single-video topic like fixing a leaky faucet doesn't qualify.

**Learn from the best, wherever it lives.** The best books, videos, courses, and communities already exist. Pathforge connects them into a journey — not a walled garden.

**Learn for your reasons.** Anything from *rebuilding Honda lawn mower carburetors* over a weekend to *mastering the piano* over years. There's no wrong depth. (The examples change on each load.)

**Follow or forge.** Follow a path someone has already walked `Ai Optional`, or forge your own from scratch `Ai Required`. (Inline pills, matching the Follow a Path and Build Your Journey cards.)

**One step at a time.** No branching, no overwhelm. Every path is a single line of nodes — one clear next step, always.

**Free to follow.** Following paths costs nothing, and nothing essential sits behind a paywall. Add Ai to supercharge how you learn `Ai Optional`.

**You're not alone.** Find others on the same journey, pair up with an accountability partner, or learn alongside a community. Or go solo — it's your call.
### What Ai Adds (expandable, amber)

Each item has a green + icon. The items sit in a stacked list with dividers between them.

- **Resources found for you.** Say where you're stuck or what's next, and it surfaces videos, articles, books and forum posts from across the web, each with a short note on why it fits this step. Nothing joins your path until you add it.
- **Pacing that adapts.** Your path adjusts to how you're actually progressing, not to a plan made on day one. Moving fast? It suggests going deeper. Struggling? It finds a gentler way in.
- **Answers in context.** Ask about any step and get answers that know where you are, what you've already covered and what comes next, instead of starting from a blank chat.
- **Practice made for you.** Ask for a quiz, a few flashcards or a practice problem on the step you just finished, generated on the spot for where you are, so you know whether to move on or circle back.
- **Progress insights.** A clear read on how far you've come, where you've slowed down and what's worth tackling next, so momentum doesn't quietly slip away.

A boxed note with an info icon reads: "Have your **own API key**? Bring it and every Ai feature is yours with no subscription, plus model choice and advanced controls."

**Button (soft amber):** See Ai-powered learner features and pricing →

## For Creators

**Your knowledge, your sequence.** You've seen what works. Pathforge lets you turn that into a guided journey others can follow — built from the best resources you've found, held together by your voice.

**No topic too small.** Share anything from *how you rebuild Honda carburetors* to *a lifetime at the piano*. (It uses the same pair as For Learners, phrased for sharing.)

**Earn your standing.** Credibility comes from results, not credentials. When your learners succeed, the platform recognizes it.

**Free to share.** Building and publishing paths costs nothing, and nothing essential sits behind a paywall. Add Ai to supercharge how you create `Ai Recommended`.

**Build a following that matters.** A community forms around your path — learners helping each other, guided by your structure. That's something no blog post or YouTube video can sustain.

**Your path, your livelihood.** Build credibility, grow a community, and when the time is right, [monetize what you've built](#monetizing-modal). Earned, not bought.

### What Ai Adds (expandable, amber)

- **Resource scouting.** Describe the step you're writing and get candidate resources from anywhere on the web, with notes on depth, format and whether they're free. You choose what makes the cut.
- **Gap spotting.** Flags places where a learner might be missing a concept before the next step, so the jump from one resource to the next doesn't lose people.
- **Assessments.** Draft quizzes, projects and checkpoints for any step. You edit and approve them, and everyone on your path gets the same ones.
- **Memory aids.** Flashcards and recall prompts drawn from a step's material, for the parts genuinely worth committing to memory.
- **Practice exercises and tracking.** Describe an activity and Ai builds it: a coding sandbox, a scale drill, a vocabulary game, or a log for hours at the piano and loaves baked.
- **Advanced analytics.** Plain-language reads on who's following your path, how far they get, how they do afterwards and how your path compares with similar ones, instead of a wall of charts.
- **Where learners stall.** See which steps people slow down on or abandon, so you can add context or swap a resource before the next learners hit the same wall.
- **What worked elsewhere.** See how paths in your subject that got people to their goal were ordered. Treat it as a second opinion. The order is still yours.

The same boxed API-key note appears here.

**Button (soft amber):** See Ai-powered creator features and pricing →

## Monetizing Modal

Opened by either "monetize what you've built" link. Both links are styled like the learn/share word.

**How monetizing works**

Everything on Pathforge starts free. The right to charge is earned, one subject at a time, by how well the people following your paths actually do.

Learner → Contributor → Mentor → Path creator → **Monetized creator**

- **Earned, not applied for.** No applications, credentials or badges. You can watch your progress toward the threshold as you go.
- **Specific to each subject.** Standing in woodworking doesn't carry over to data science. Each subject is earned on its own.
- **What moves you forward.** How your learners do and how satisfied they are, how many finish, community engagement, keeping your path fresh, and how often other creators build your paths into theirs.
- **What you can charge for.** Paths you actively mentor, premium paths whose curation is worth paying for, and longer paths built from free and paid ones. Free short paths can lead people into paid ones.
- **Kept, not just reached.** If outcomes slip or a path goes stale, monetizing can be paused. You see the same signals the platform does, so you can adjust before that happens.

## Anatomy of a Path

Sits above Composability. It explains what a path *is*, while Composability explains what paths can do together.

**New direction (Ray, 2026-12-15), replacing the node-line diagram described below:** the section becomes a watchable walkthrough, chosen by the learners/builders switch in its heading.
- **Builders:** an animated demo of building a path in the real builder, structure first. Keystrokes appear on screen as they're "pressed" (Enter for a new node, type its name, Tab to indent, Enter, Shift+Tab to come back out), so the anatomy (sections, steps, types, gates, included paths) is revealed while showing how fast building feels. Later chapter: clicking Edit, the outline collapsing into the side menu, and filling in a node's pieces. That chapter waits for the node editor.
- **Not smoke and mirrors:** it's the real builder doing real operations; the demo only adds a layer on top that shows what's happening, like screen-capture software: a ping (ripple) wherever a click lands, names typed out with a natural rhythm, and a small toast for each keystroke naming the key and the action ("Tab · Indent", "Shift+Tab · Back out a level", "Enter · New node").
- **Hotspots (Ray, 2026-12-15):** while it plays, small markers sit on key parts (a section, a gate, a type, an included path). Clicking one pauses the demo and opens a notes area below the demo box with more context on that part; resuming closes it. Markers must be visibly different from the demo's own UI, and fixed to their element so they don't move under the cursor. This may replace the "click in to take over" idea, since both use clicking on the demo.
- **Chapters (Ray, 2026-12-15):** not one long animation but short chapters people can move through, rewind and explore. A segmented progress bar (one segment per chapter, labelled) with play/pause, back and next; clicking a segment jumps there. Candidate chapters: Sections → Steps inside them → Node types → Gates → Including another path → (later) Editing a node. Each chapter plays, then holds on its final state so the hotspots can be explored. Rewinding is cheap: the demo's outline is data, so each chapter starts from a saved snapshot.
- **Learners (later):** the same idea from the follower's side: a journey through a path.
- Open points: pause/play control and a still, annotated version for reduced motion; start when scrolled into view; end with an invitation to try it; the keystrokes shown depend on settling the Tab behaviour (a builder open question).

**Heading:** "Anatomy of a path, for **learners**". The last word is a rolling switch, the same affordance as learn/share in the hero, which flips to **builders**. It starts in whichever mode the hero is in.

**Intro:** Every path is a line of nodes. Each node links to the best resource for that step, wherever it lives, and carries the creator's narrative: why it matters here and what to watch for. That narrative is what turns scattered links into a cohesive journey.

**Interactive path:** one line of seven nodes, each with a resource tag tilted 45° above it. The tags are generic formats, not tied to a topic: Video ↗, Book chapter, Article ↗, Quiz, Lecture ↗, Podcast ↗, Forum post ↗. A hint in the top left reads "Click any node for an explanation."
- Clicking a node or its tag selects it. The dot fills and grows, and the tag turns accent.
- A context panel below explains the selected node, with a pointer that slides to sit under it. The title and text change with the learner/builder lens.
- The matching part card below lights up: Nodes, Narrative, Resources, or Practice and asides.
- The Lecture node has an aside: a small dashed stub hints at it, and when that node is selected a short side path slides open, labelled "Aside".
- On narrow screens the path scrolls sideways rather than squashing the tags.

| Node | Highlights | Learner says | Builder says |
|---|---|---|---|
| Video ↗ | Resources | Opened where it lives | Link the best, anywhere |
| Book chapter | Narrative | Why this matters here | Write the why |
| Article ↗ | Nodes | One clear next step | Set the order |
| Quiz | Practice and asides | Practice along the way | Add practice |
| Lecture ↗ | Practice and asides (aside opens) | An optional aside | Point to an aside |
| Podcast ↗ | Resources | Any format, any source | Mix formats freely |
| Forum post ↗ | Narrative | The creator's voice throughout | Your voice ties it together |

**Part cards** (four, text changes with the lens):

| Part | Learners | Builders |
|---|---|---|
| Nodes | One step, one resource, one clear next move | Each node is a step you place; the order is your call, and it's the value |
| Narrative | The creator's voice at every node; what a playlist can't give you | Your voice at every node; turns scattered links into a cohesive journey |
| Resources | Opened where they live; nothing copied or locked away | Link the best anywhere, yours or others'; Pathforge stores narrative and order, never content |
| Practice and asides | Some nodes add a quiz or drill, or an optional aside | Add practice (with Ai if you like) or point to an aside |

**Sample path (stub):** an "Explore a sample path" button opens an accordion with a placeholder. The real thing will be an interactive path learners can step through, node by node. It will be a different path from the Share card's sourdough example, and its design is still to come. It could become a modal instead.

## Composability

Tag beside the heading, vertically centred: `For Path Builders`.

Paths can be joined together with other paths you or others have created. A short, focused path stands on its own, and any creator can join it — with permission — into a longer one. Build small and watch your path become part of journeys you never imagined.

Each benefit below has a small diagram above it, not a card. Paths are drawn as rows of nodes (dots on a line), with your path highlighted:
- **Reuse across paths:** your three nodes sit inside three longer paths (Data science, Journalism, UX design).
- **Free gateways:** a free short path leads into a longer, mentor-led one.
- **Shared maintenance:** the same node pulses in your path and in two longer paths at once.
- **Cross-boundary discovery:** your path branches out to three communities.
- **Distributed expertise:** one path made of three colour-coded parts, one each from you, a theory expert and a topic authority.
- **Asides:** a main path with one node dropping down, via a dashed line, to a short highlighted path labelled "Aside". Text: "Paths never branch, but a node can point to an aside: a short, optional path with supplementary material. Take it, then pick up right where you left off."

- **Reuse across paths.** A path on data visualization can live inside a data science journey, a journalism path, and a UX design path.
- **Free gateways.** Offer short paths for free. Learners get to know your voice, then follow you into longer, mentor-led ones.
- **Shared maintenance.** Update a path once, and every longer path that includes it benefits.
- **Cross-boundary discovery.** Your path reaches communities you'd never have found on your own.
- **Distributed expertise.** No one has to be an expert in everything. Build what you know, and join in paths from people who know the rest.

## Discovery, Not Taxonomy

No categories to browse. No dropdown of 300 topics. Tell Pathforge what you want to learn in your own words, and it finds the paths that match — powered by Ai that reads every path's actual content, not tags someone picked from a list.

## Core Tenets

1. **The best resources already exist.** Pathforge doesn't create content or lock it behind walls. It sequences what's already out there.
2. **Paths are serial, never branching.** One trail, one opinion about what comes next. The hard call about sequence is the value.
3. **Humans structure learning. Ai supports it.** Ai finds resources, adapts pacing, answers questions. Humans decide the order and the why.
4. **Credibility is earned, not bestowed.** Everyone starts as a learner. The platform recognizes what you've demonstrated, not what you've claimed.
5. **Outcomes are the measure.** Path quality is determined by whether followers actually got where they were going, not by ratings or polish.
6. **No walled gardens.** Content lives where it lives. Pathforge is the path through it, not a container around it.
7. **Free at its core.** Following, sharing, and building paths by hand cost nothing, and nothing that works without Ai is ever behind a paywall. Pathforge makes money by making the experience better, never by making the free experience worse.
8. **Learning doesn't require mastery as the goal.** A weekend deep dive and a ten-year pursuit are equally valid. The path serves the learner's intent, whatever that is.
9. **Deliberation is required.** No one-click generation. Every path — whether built by an expert or a learner with Ai — is the product of step-by-step human judgment.
10. **Community is emergent.** No recruitment, no manufactured cohorts. People find each other through shared paths and shared curiosity.

## Known Issues

- **"Paths never sit behind a paywall" (Follow a Path) conflicts with paid paths.** A suggested fix: "No step is ever blocked by a paywall."
- **The mock-up still shows the old wording of tenet 7.**

## Ideas for Later

- **Learning-network background** (built on the mock-up 2026-12-15; see Network Background, Navigator and Playground; its standalone style prototype was deleted 2026-12-15; the landing page and its playground are now the reference). A full-width, barely perceptible 3D node-and-spoke network behind the page, from below the header to the end of Choose Your Path. It loops non-interactively: a route lights up through it node by node, drawing lines, highlighting spheres and popping out camera-facing labels, then fades and starts a new route, while the camera slowly orbits or drifts through the cloud (nearer nodes larger). It's the "the web is big, here's one line through it" thesis in motion, and a prototype for PathBrain and constellation-to-path. Notes:
  - **Rendering:** a hand-written perspective projection on a 2D canvas rather than three.js. It's a few dozen nodes with tiny glowing spheres, so three.js adds nothing visible. Labels face the camera for free. Reconsider three.js only for lit, solid spheres or a large network (PathBrain).
  - **Readability:** about 10–15% opacity, dimmer behind the headline and value proposition. The first plan was to label only the lit route, so the labels wouldn't compete with the "right now" tag cloud. On the mock-up, Ray preferred every node labelled (2026-12-15), so that is now the default.
  - **Accessibility:** a pause control, since motion longer than 5 seconds should be pausable, and a still frame for reduced motion.
  - **Data:** for the mock-up, distil the front-end developer roadmap (roadmap.sh/frontend) into a 3D network. Before any public use, confirm roadmap.sh's content licence allows reuse, or build an equivalent network from common front-end topics. On the real page it's generated per topic.
  - **Performance:** pause when off-screen or the tab is hidden, and cap the frame rate.
  - **Topic on arrival:** pick a topic at random on load, and use the same topic for the hero's placeholder example (and possibly the range examples), so the background *is* the example.
  - **Regenerate as they type:** when the visitor types a topic it recognizes, cross-fade to that topic's network after a short pause in typing, never on every keystroke. Long-term the network comes from the AI-inferred taxonomy ([Data and ML Strategy](data-and-ml-strategy.md)). Until real paths exist, use hand-made maps for common topics, or AI-generated maps cached per topic (an AI call for anonymous visitors, so caching matters), and treat it as an illustration, not "what our data shows".

- **Constellation to path.** A 3D constellation of interconnected topics (from PathBrain; see [Taxonomy and Discovery](taxonomy-and-discovery.md)). One route lights up through it, then pulls out and straightens into a flat line of nodes, showing that the territory is a web but the journey is a line. It could end by becoming the interactive sample path in the Anatomy section. Caveats:
  - Until real data exists, it should be clearly an illustration or built from a small real seed set.
  - It needs a still fallback for phones and for people who've turned off motion.
  - A simpler 2D version could come before PathBrain exists.

- Show the builder's journey in For Creators: Build → Test → Launch → Grow a community → Monetize, drawn as a path of five nodes. Open points:
  - "Test" needs a real feature behind it, such as previewing as a learner.
  - Monetize should be understated, as an option rather than the destination.
  - It must stay distinct from the credibility ladder in the monetizing modal. The journey is what you *do* with a path; the ladder is the standing you *earn*.
  - Don't call it a funnel on the page.

- Show a sample path built from shorter paths in the Composability section, perhaps in a modal.
- Split the Core Tenets into those for learners and those for creators, using a toggle or two columns. Some tenets (1, 6, 7) apply to both.
