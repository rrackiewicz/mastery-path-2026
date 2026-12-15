# Pathforge Landing Page

Copy and structure for the landing page, matching the working mock-up (a private Design artifact: https://claude.ai/artifact/Fx2s3LYXicRjWPuBwmYubj). Homepage copy writes "Ai" with a lowercase i.

## Header

The Pathforge wordmark sits on the left. "Log in · Sign up" are small, quiet text links in the top right, and this is the only place they appear. Signing up unlocks persistence, not access (see [Product Entry Points](product-entry-points.md)).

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

**Learn more:** You don't record or upload anything. You stitch together the best of what's already out there — your own videos, posts and projects, or anyone else's — into one sequence, and write the why that holds it together.

Example path · Sourdough from scratch:

| Step | Source |
|---|---|
| Feeding your first starter | Video on YouTube ↗ |
| The microbiology of a rise | Free university lecture ↗ |
| Your first loaf, step by step | Your own blog post ↗ |
| Reading the crumb | Chapter 4 of a bread book |
| Troubleshooting dense loaves | Community forum thread ↗ |

Credibility comes from how your learners do, not from credentials.

## For Learners

**Learn from the best, wherever it lives.** The best books, videos, courses, and communities already exist. Pathforge connects them into a journey — not a walled garden.

**One step at a time.** No branching, no overwhelm. Every path is a single thread — one clear next step, always.

**Free to follow.** Following paths costs nothing, and nothing essential sits behind a paywall. Building your own journey from scratch runs on Ai, so it needs your own API key or a subscription.

**You're not alone.** Find others on the same journey, pair up with an accountability partner, or learn alongside a community. Or go solo — it's your call.

**Learn for your reasons.** Master a craft over ten years or pick up a skill this weekend. There's no wrong depth.

### What Ai Adds (expandable, amber)

Each item has a green + icon. The items sit in a stacked list with dividers between them.

- **Resources found for you.** Say where you're stuck or what's next, and it surfaces videos, articles, books and threads from across the web, each with a short note on why it fits this step. Nothing joins your path until you add it.
- **Pacing that adapts.** Your path adjusts to how you're actually progressing, not to a plan made on day one. Moving fast? It suggests going deeper. Struggling? It finds a gentler way in.
- **Answers in context.** Ask about any step and get answers that know where you are, what you've already covered and what comes next, instead of starting from a blank chat.
- **Practice made for you.** Ask for a quiz, a few flashcards or a practice problem on the step you just finished, generated on the spot for where you are, so you know whether to move on or circle back.
- **Progress insights.** A clear read on how far you've come, where you've slowed down and what's worth tackling next, so momentum doesn't quietly slip away.

A boxed note with an info icon reads: "Have your **own API key**? Bring it and every Ai feature is yours with no subscription, plus model choice and advanced controls."

**Button (soft amber):** See Ai-powered learner features and pricing →

## For Creators

**Your knowledge, your sequence.** You've seen what works. Pathforge lets you turn that into a guided journey others can follow — built from the best resources you've found, held together by your voice.

**Earn your standing.** Credibility comes from results, not credentials. When your learners succeed, the platform recognizes it.

**Build a following that matters.** A community forms around your path — learners helping each other, guided by your structure. That's something no blog post or YouTube video can sustain.

**Ai does the legwork.** Finding resources, surfacing suggestions, filling gaps. You make the decisions.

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
- **What moves you forward.** How your learners do and how satisfied they are, how many finish, community engagement, keeping your path fresh, and how often other creators weave your threads into theirs.
- **What you can charge for.** Paths you actively mentor, premium paths whose curation is worth paying for, and larger paths woven from free and paid threads. Free threads can lead people into paid ones.
- **Kept, not just reached.** If outcomes slip or a path goes stale, monetizing can be paused. You see the same signals the platform does, so you can adjust before that happens.

## Composability

Paths are woven from threads. A thread is a focused, self-contained learning unit that a creator publishes. Threads can be stitched together — with permission — into larger paths by any creator. Build small, focused threads and watch them become building blocks in journeys you never imagined.

- **Reuse across paths.** A thread on data visualization serves a data science journey, a journalism path, and a UX design path.
- **Free gateways.** Offer small threads for free as natural entry points to larger, master-led paths.
- **Shared maintenance.** Update a thread once, and every path that includes it benefits.
- **Cross-boundary discovery.** Your thread reaches communities you'd never have found on your own.
- **Distributed expertise.** No one has to be an expert in everything. Build what you know, weave in threads from people who know the rest.

## Discovery, Not Taxonomy

No categories to browse. No dropdown of 300 topics. Tell Pathforge what you want to learn in your own words, and it finds the paths and threads that match — powered by Ai that reads every path's actual content, not tags someone picked from a list.

## Core Tenets

1. **The best resources already exist.** Pathforge doesn't create content or lock it behind walls. It sequences what's already out there.
2. **Paths are serial, never branching.** One thread, one opinion about what comes next. The hard call about sequence is the value.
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

- Show a sample path woven from threads in the Composability section, perhaps in a modal.
- Split the Core Tenets into those for learners and those for creators, using a toggle or two columns. Some tenets (1, 6, 7) apply to both.
