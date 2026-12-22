# Product Entry Points

## The Three Doors

There are three ways a user enters Pathforge, each serving a different need and requiring a different level of platform maturity.

### 1. Build Your Journey `AI Required`

A learner arrives with a topic they want to learn. AI helps surface the best resources, and the learner makes every judgment call — what to include, what order, what depth. The path doesn't need to be fully laid out upfront. It builds as the learner progresses, adapting to real experience rather than projecting from a fixed starting point.

This is the primary entry point because:

- It's valuable on day one with an empty platform — no experts, no existing paths required
- It's immediately self-serve and personally useful
- It lowers the barrier to starting: "figure out your first few steps" rather than "commit to a whole plan"
- It introduces the platform's value through direct experience before asking the user to understand the broader vision

**Call to action:** What do you want to learn?

**Goals up front, check-ins along the way (Ray, 2026-12-15).** Because a journey isn't laid out in advance, it needs more to go on at the start, and a way to keep course-correcting:
- **Up-front goals:** a short intake about what the learner wants and why (the outcome they're after, what they already know, how much time they have). The goals, not a fixed plan, decide where the journey heads next. This is also where the prior-knowledge question lives (see [Taxonomy and Discovery](taxonomy-and-discovery.md), Prior Knowledge).
- **Periodic check-ins:** from time to time, light questions about how it's going: are you learning, are you enjoying it, is the pace right, have your goals shifted? Answers adjust the path ahead.
- **Adjustments follow the usual rule:** Ai proposes changes to the upcoming steps; the learner accepts them (see [AI Integration Strategy](ai-integration-strategy.md)).
- To design: keeping the intake short (conversational, not a form); when check-ins happen (after finishing a step, at a section boundary, or after a gap) and keeping them to a tap or two; and treating enjoyment as a real signal alongside learning, since people who stop enjoying a journey stop following it. Check-in answers are the learner's own data (see [Learning Layer](learning-layer.md)).
- **Ai manages expectations, kindly (Ray, 2026-12-15).** Goals arrive as wishes ("I want a well-paid job doing X"). Ai's job is to be honest about what that takes while making clear it's there to guide them through it. It never promises outcomes such as a job or an income.
- **Time is relative, so don't predict it.** With no path laid out in advance, a total time estimate is guesswork, and an underestimate is worse than none: people who fall behind a promised schedule tend to quit. Instead: talk in effort and milestones (the next section, the next skill), use ranges, base any estimate on the learner's own pace so far, and revise it as that pace becomes clear. Once Pathforge has outcome data, ranges can come from what people on similar journeys actually took.
- **The emphasis: fun, exciting and highly rewarding (Ray, 2026-12-15).** Building a journey as you go should feel like an adventure, not admin. The reward comes from real progress made visible, not from points or streak guilt (see [Learning Layer](learning-layer.md)). Ideas to explore: the trail drawn behind you as it grows (the landing page's network, lit up by your own route); a choice between two next steps, so the learner steers; milestones that say what you can now *do*; discoveries (a great resource you didn't know to look for); and things you made along the way collecting into your vitae.
- **A compass, not a map: honest up front, discovered as you go (Ray, 2026-12-15).** Fun mustn't mean flying by the seat of your pants and finding out months later that this was the wrong path. So the journey starts with an honest conversation that sketches the territory: the destination, the major areas they'll have to cross, and what each one asks of them. It gives no fixed steps and no promised timeline. The details are then discovered step by step. Early on, the journey includes short tastes of the major areas, so a mismatch shows up in the first weeks, not the fifth month.
- **The learning counsellor: scripted, not freeform (Ray, 2026-12-15).** In this goal-setting and expectation phase, Ai acts like a learning counsellor, but the conversation is scripted like a good customer-service bot: the script fixes the flow and what each step must find out, while Ai phrases the questions for this person and interprets their answers. It's not open-ended chat that burns tokens on banter. It has fixed stages (what you want and why, what you already know, time and constraints, how you like to learn, then the honest picture of the territory), and it asks follow-ups only to fill what's still missing. Answers are mostly quick-reply choices plus a short line of free text, the number of turns is capped, and it ends with a concrete result the learner accepts: a **journey brief** (destination, the areas to cross, the early tastes, the first steps). The tone stays warm; it's the shape that's disciplined. This is one of AI's scoped conversations (see [AI Integration Strategy](ai-integration-strategy.md)).
- **Every step must lead somewhere (Ray, 2026-12-15).** A journey built as you go is not a random walk through the network of topics. Like the route through the landing page's network, it has a destination, and each step has to move the learner toward it: a goal, a capability, sometimes a job. In practice: the destination is defined as concrete outcomes (what you'll be able to do, what you'll have made, what a role actually asks for); every proposed step says which of those it advances, and the learner can see that "why"; a step that advances nothing doesn't get proposed; detours are allowed but labelled as asides; and check-ins measure progress toward the outcomes, not just activity. This is "outcomes judge the path" applied to journeys.
- **Diagnostic sliders (Ray, 2026-12-15).** Part of the scripted intake can be a set of semantic-differential sliders, one per criterion that matters for the goal (for example enjoyment of maths, from "not at all" to "extremely"; visual design; working with people vs. alone; detail vs. big picture). Together they form a profile, which Ai weighs against the goal to tailor the journey, and sometimes to suggest a better-fitting destination: not "software engineer" but "front-end developer". Notes: the criteria differ by goal, so Ai picks the relevant 5 to 8 (generated once per kind of goal and stored, not per person); sliders cost no tokens to answer, and they're quick, even fun; a suggested destination is an offer, never a verdict ("you might enjoy front-end: want to look?"); and self-ratings aren't limits, since people often underrate themselves (maths especially), so a low rating changes how something is taught, not whether it's open to them.
- **Worked example: "I want to be a full-stack developer."** In the age of Ai, a job title means less than the foundations under it: how good someone is at directing Ai depends on what they already understand. Without databases (modelling, normalisation), performance (Big O, optimisation), DevOps and some maths, Ai still builds, but it builds an inferior product. So the honest conversation decomposes the goal into those foundations and frames them as what makes the learner valuable, not as hurdles. The journey then lets fundamentals arrive when they're needed: build real things with Ai early, and branch into indexing and Big O when the app gets slow, normalisation when the data gets messy, deployment when it has to go live. Learning something right after hitting the problem it solves is both motivating and memorable.
- **Not the Path Builder (Ray, 2026-12-15).** A self-directed learner gets a different experience from a path creator's outline builder: guided, a few steps at a time, with the journey's shape emerging as they go rather than being laid out in an outline. The full builder stays the creator's tool. To design: what the journey view looks like, and whether a learner can open their journey as an outline (or turn it into a shareable path) once it has grown.

### 2. Follow a Path `AI Optional`

A learner joins a community on a journey built by someone who's already navigated the terrain. The path is opinionated, sequential, and curated from best-of-breed external resources. The creator's narrative contextualizes every resource — why it matters here, what to pay attention to, how it connects to what came before.

This becomes available as the library of credible paths grows. Users who've built their own AI-assisted paths will feel the quality difference immediately.

**Call to action:** Browse paths

### 3. Share Your Expertise `AI Recommended`

A creator names their path, brings the structure and the why, and builds a community of learners. AI helps with resource discovery and logistics. Credibility is earned through learner outcomes. Monetization is unlocked through demonstrated, domain-specific credibility.

**Call to action:** Name your path

### A Fourth Category: Enterprise

Enterprises are a fourth category of consumer, separate from the three doors. They are not covered by the public landing page and will need their own entry point.

**The most likely use case is training and learning, on the same premise as the rest of Pathforge.** Organizations spend heavily building internal courseware on large, general topics such as data literacy, leadership or a programming language, when the best resources already exist outside the company. Pathforge lets them sequence those external resources into paths for their people, with their own narrative explaining why each step matters to their context, instead of rebuilding what's already out there.

Open questions:
- Who inside an organization builds paths (L&D teams, managers, subject experts), and who follows them?
- How do internal resources, such as company docs and recorded talks, sit alongside external ones in the same path?
- How do private, organization-only paths fit with "no walled gardens" and public discovery?
- What progress and outcome reporting do organizations need, and how does that square with learner privacy?
- How does pricing work, and how does it relate to the subscription and bring-your-own-key tiers?
- How does domain-specific credibility apply to people building paths inside an organization?

## Discovery Sequence

The landing page doesn't explain the full platform to a cold visitor. It lets them self-select immediately. The platform reveals itself as they use it:

1. User builds their own AI-assisted path, finds immediate value
2. User discovers other people are building paths on similar topics
3. Peer connections form — people navigating the same terrain find each other
4. User discovers expert-curated paths and feels the quality difference firsthand
5. Some users naturally evolve into mentors and eventually earn path creation status

## Community Emergence

AI-assisted path building creates organic community without requiring critical mass:

- The system connects learners navigating the same domain at roughly the same time
- This is peer-based community (shared curiosity), not curriculum-based community (shared instructor)
- Learners a few steps ahead naturally mentor those behind them — the journeyman role emerges without assignment
- When independent learners converge on the same resources, the platform learns what the seminal material actually is

## Shared Journeys

Learners can share their paths with others. A shared journey isn't a polished course — it's an honest record of how one person navigated a complex topic. What they chose, what order they went in, where they lingered, what resources they found most valuable.

This creates a spectrum of engagement:

- **Casual sharing**: Make a path public and move on
- **Annotated sharing**: Add personal notes about the experience at each step
- **Active sharing**: Help others who are following a similar path
- **Organic path creation**: A shared journey that attracts followers is a path creator emerging naturally

Every shared journey is also a data point that makes AI-assisted path building better for the next person.

## Accountability Partners

When a learner begins a journey, the system can suggest other people to join with as accountability partners. The match is intentional and intimate — not a forum or cohort, but one or two people navigating the same terrain at roughly the same time and experience level.

Both partners' paths are visible to each other, creating natural material for conversation even when the paths aren't identical. Two people taking different routes through the same territory is more interesting than two people on the same track.

This solves the biggest problem in self-directed learning — not knowing what to learn next, but actually showing up. The accountability is human, not algorithmic. No manufactured deadlines, streaks, or gamification. The motivation comes from not wanting to let your partner down.

Accountability partners are free. Matching runs on embeddings (platform infrastructure), not on per-user generative AI.

## No Signup Required

Users can build paths, follow paths, and browse the platform without creating an account. All progress is stored in local storage.

### What Works Without an Account

- Building an AI-assisted path (AI Required tier still applies — managed subscription or BYOK)
- Following free public paths
- Browsing the path library and community activity
- Reading each step's narrative and resource links

### The Banner

A dismissible banner informs users that their data is stored locally and could be lost if browser storage is cleared. The banner is not a nag — it's an honest statement about data fragility. Once dismissed, it stays gone until the user has accumulated enough progress that losing it would materially hurt (e.g., multiple steps built, paths followed, progress tracked). Then it returns once with updated context.

The banner highlights the benefits of creating an account:

- Data persistence across devices and browsers
- Community features: accountability partners, path discussions, shared journeys
- Progress syncing — pick up where you left off on any device
- Access to monetized paths (when available)

### Conversion Moment

Signup is the gate to persistence, not the gate to value. The natural limitation of local storage creates the conversion moment — switching devices, clearing a browser, or accumulating enough progress that fragility becomes real. When the user signs up, everything in local storage syncs to their account seamlessly. No re-entry, no lost work.

### What Requires an Account

- Saving progress to the cloud
- Community interaction (accountability partners, discussions, following other learners)
- Publishing paths for others to follow
- Accessing monetized paths
- Creator progression and credibility tracking

## Monetization Alignment

Each entry point maps cleanly to a monetization tier:

- **Free**: Follow free paths, participate in community, share journeys, accountability partners, and building and publishing paths by hand (creators)
- **Subscription (managed AI)**: AI-assisted path building (Build Your Journey), smart recommendations, on-the-fly practice, progress insights — framed as features, not AI usage
- **BYOK**: Bring your own API key and every AI-powered feature is available with no subscription, plus advanced controls
- **Expert paths**: Premium content from credible path creators

Nothing that works without AI goes behind a paywall. See [AI and Free Features](ai-and-free-features.md).

## User Dashboard (to design, Ray 2026-12-22)

A logged-in home: a big-picture view of every path you've **created** and every path you **follow**, as two modes. In created mode, creators manage their paths' followers, read what people are saying (comments, check-ins, feedback) and see ratings and outcomes; in followed mode, learners see progress, what's next and what's changed. Built against a simulated logged-in user first, together with the account layer of the style cascade.

