# Pathforge — Vision

> **Forge your path to anything worth learning.**

## What Is Pathforge

Pathforge is a platform where anyone can build or follow guided learning journeys made from the best resources that already exist across the open web. It is not a course platform, not a content host, and not an AI tutor. It is the connective tissue between scattered, best-of-breed learning resources — structured into deliberate, sequential paths by people who know the terrain.

The codename is Pathforge. The domain pathforge.ai is available.

## The Problem

Learning is either locked behind platforms that sell you one person's way, or scattered across the open web with no path through it. AI has made this worse, not better — content is now infinite and cheap, but curation is scarcer than ever. The question isn't "where do I find resources?" It's "what do I learn, in what order, and who do I trust?"

## The Solution

Pathforge lets anyone build or follow a guided learning journey made from the best resources that already exist — no walled gardens, no single point of view. Expert-curated paths sequence external resources into deliberate journeys. AI-assisted tools help learners forge their own paths. The platform stores the structure and the expert's narrative — content lives where it lives.

## Core Tenets

1. **The best resources already exist.** Pathforge sequences what's already out there. It doesn't create content or lock it behind walls.
2. **Paths are serial, never branching.** One thread, one opinion about what comes next. The hard call about sequence is the value.
3. **Humans structure learning. AI supports it.** AI finds resources, adapts pacing, answers questions. Humans decide the order and the why. AI is good at curation but bad at structuring learning — that's a deeply human endeavor.
4. **Credibility is earned, not bestowed.** Everyone starts as a learner. The platform recognizes what you've demonstrated, not what you've claimed.
5. **Outcomes are the measure.** Path quality is determined by whether followers actually got where they were going — not by ratings or polish.
6. **No walled gardens.** Content lives where it lives. Pathforge is the path through it, not a container around it.
7. **Free at its core.** Following, sharing, and building paths by hand cost nothing, and nothing that works without AI is ever behind a paywall. Pathforge makes money by making the experience better, never by making the free experience worse.
8. **Learning doesn't require mastery as the goal.** A weekend deep dive and a ten-year pursuit are equally valid. The path serves the learner's intent, whatever that is.
9. **Deliberation is required.** No one-click generation. Every path is the product of step-by-step human judgment.
10. **Community is emergent.** No recruitment, no manufactured cohorts. People find each other through shared paths and shared curiosity.

## Three Entry Points

### Build Your Journey `AI Required`
A learner specifies what they want to learn. AI helps surface the best resources. The learner makes every judgment call — what to include, what order, what depth. The path builds as they go, adapting to real progress rather than projecting from a fixed starting point. Learners can go solo or be matched with accountability partners. The community is always there.

### Follow a Path `AI Optional`
A learner joins a community on a journey built by someone who's already navigated the terrain. The path is opinionated, sequential, and curated from best-of-breed external resources. The creator's narrative contextualizes every resource — why it matters here, what to pay attention to, how it connects.

### Share Your Expertise `AI Recommended`
A creator names their path, brings the structure and the why, and builds a community of learners around it. AI helps with resource discovery and logistics. Credibility is earned through learner outcomes. Monetization is unlocked through demonstrated, domain-specific credibility.

## Path Structure

### Paths and Threads

A **path** is a complete learning journey — serial, opinionated, one clear next step at every point. A **thread** is a focused, self-contained learning unit. Paths are woven from threads. Creators can build monolithic paths or compose them from smaller threads stitched together.

Threads can be reused across multiple paths with the creator's permission. A thread on data visualization might appear in a data science path, a journalism path, and a UX design path. This enables cross-boundary discovery, shared maintenance, distributed expertise, and free gateway threads that lead into larger paid journeys.

Learners can be on multiple paths simultaneously — Bayesian statistics, conversational Spanish, watercolor painting. Each path is its own serial thread. Switching between paths is natural. Branching within a path is not.

### Nodes

Each node on a path contains the creator's authored narrative — the contextual text that explains why this resource matters at this point, what to pay attention to, and how it connects to what came before. All external content (video, images, audio, courses) is linked, never hosted. Pathforge stores text and structure only.

### Shared Journeys

Learners can share their paths with others. A shared journey is an honest record of how one person navigated a topic. Shared journeys create a spectrum from casual sharing to organic path creation — when a shared journey attracts followers, a creator is emerging naturally.

## AI's Role

AI is invisible infrastructure, not a product feature. Pathforge is the middleware between the user and AI. Users never write prompts. They interact with features, and Pathforge translates those actions into engineered prompts.

**What AI does:** Resource discovery and evaluation, adaptive path building, accountability partner matching, progress analysis, keyword and taxonomy inference from path content.

**What AI doesn't do:** Structure learning paths. That's the human's job — whether the human is an expert creator or a learner making deliberate choices with AI assistance.

**What Pathforge stores about AI:** All prompts are engineered and controlled by Pathforge. The backend routes requests through an LLM gateway (OpenRouter) to select the appropriate model per task — cheap models for simple lookups, capable models for complex analysis. Users on the managed tier never see a quota, a counter, or a model name. Users who bring their own API key get every AI-powered feature with no subscription, plus advanced controls.

Build Your Journey is AI Required: a learner building their own path relies on AI to surface resources. Following someone else's path is the free way in.

See: [AI Integration Strategy](ai-integration-strategy.md), [AI and Free Features](ai-and-free-features.md)

## Community

Community is emergent, not manufactured. It forms around shared paths and shared curiosity.

- **Peer connections:** Learners navigating the same domain at the same time can find each other and learn together.
- **Accountability partners:** Intimate, intentional pairing — not forums or cohorts. One or two people on the same terrain, keeping each other honest.
- **Path communities:** Followers of an expert's path form a community guided by the creator's structure. Mentorship emerges naturally as advanced learners help newer ones.
- **Creator communities:** Pathforge University — paths about how to build paths, maintained by the platform and by experienced creators. The product teaches itself using itself.

## Credibility and Monetization

Credibility is domain-specific. Earning standing in data science doesn't grant standing in woodworking. Monetization thresholds are visible and gamified — creators can see their progress toward unlocking monetization for a specific domain. Monetization can be revoked if quality drops.

The progression: learner → contributor → mentor → path creator → monetized creator. Each step is earned through demonstrated outcomes, not applications or credentials.

See: [Credibility and Monetization](credibility-and-monetization.md)

## Taxonomy and Discovery

There is no manual tagging system. No Library of Congress hierarchy. AI reads path content and infers keywords, relationships, and connections between paths. Search works in natural language. The taxonomy is emergent and gets smarter as more paths are created.

See: [Taxonomy and Discovery](taxonomy-and-discovery.md)

## Plugin Architecture

Pathforge is opinionated about path structure but unopinionated about how learning happens within a domain. Plugins extend node interactions — flashcards, simulations, assessments, case studies. Plugins describe intent through structured data (JSON). Pathforge's renderer turns that data into UI. Plugin developers never touch the DOM. Because plugins are small, schema-validated functions, AI can write them from a description, for developers building reusable plugins and for creators building one-off practice activities.

See: [Plugin Architecture](plugin-architecture.md)

## Technical Direction

Web-first, with mobile as a priority. Expo/React Native for cross-platform from a shared codebase. Monorepo architecture with shared business logic. Mobile is critical for presence in the learner's daily life — notifications, spaced reminders, accountability nudges, and the natural app-switching model that reduces the solitude problem.

See: [Cross-Platform Research](cross-platform-research.md)

## Content Philosophy

- Pathforge stores authored text and structure. No images, audio, or video.
- All external content opens in a separate window. No iframes, no content capture.
- Pathforge will never give the impression it owns any content that forms the basis of its paths.
- Paths should never be blocked by paywalls. Where paid resources are recommended, free alternatives must be available.
- AI infers taxonomy from content. Creators never manually tag or categorize.
- Admin-level JSON ingestion allows seeding paths outside the step-by-step UI.

## Related Documents

- [Landing Page](landing-page.md) — Hero, problem/solution, entry points, marketing copy
- [Product Entry Points](product-entry-points.md) — Detailed breakdown of the three doors
- [AI Integration Strategy](ai-integration-strategy.md) — OpenRouter, managed vs. BYOK, prompt engineering
- [AI and Free Features](ai-and-free-features.md) — What's free, what's AI-powered and paid, and where the line falls
- [Data and ML Strategy](data-and-ml-strategy.md) — Postgres + JSONB, pgvector embeddings, ML training phases
- [Path Visualization](path-visualization.md) — Vertical flow as primary view, horizontal weave as map
- [Candidate Names](candidate-names.md) — Mastery Path, Pathforge, KnowWeave
- [Plugin Architecture](plugin-architecture.md) — How plugins work, security model, renderer
- [Composability](composability.md) — Threads, weaving, permission model, reuse patterns
- [Credibility and Monetization](credibility-and-monetization.md) — Earned progression, domain-bound standing, visible thresholds
- [Taxonomy and Discovery](taxonomy-and-discovery.md) — AI-inferred keywords, emergent relationships, natural-language search
- [Cross-Platform Research](cross-platform-research.md) — Expo/React Native recommendation, monorepo architecture
