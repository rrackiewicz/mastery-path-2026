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

### 2. Follow a Path `AI Optional`

A learner joins a community on a journey built by someone who's already navigated the terrain. The path is opinionated, sequential, and curated from best-of-breed external resources. The creator's narrative contextualizes every resource — why it matters here, what to pay attention to, how it connects to what came before.

This becomes available as the library of credible paths grows. Users who've built their own AI-assisted paths will feel the quality difference immediately.

**Call to action:** Browse paths

### 3. Share Your Expertise `AI Recommended`

A creator names their path, brings the structure and the why, and builds a community of learners. AI helps with resource discovery and logistics. Credibility is earned through learner outcomes. Monetization is unlocked through demonstrated, domain-specific credibility.

**Call to action:** Name your path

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
- **Annotated sharing**: Add personal notes about the experience at each node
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
- Reading node narratives and resource links

### The Banner

A dismissible banner informs users that their data is stored locally and could be lost if browser storage is cleared. The banner is not a nag — it's an honest statement about data fragility. Once dismissed, it stays gone until the user has accumulated enough progress that losing it would materially hurt (e.g., multiple nodes built, paths followed, progress tracked). Then it returns once with updated context.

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
- Publishing paths or threads for others to follow
- Accessing monetized paths
- Creator progression and credibility tracking

## Monetization Alignment

Each entry point maps cleanly to a monetization tier:

- **Free**: Follow free paths, participate in community, share journeys, accountability partners, and building and publishing paths by hand (creators)
- **Subscription (managed AI)**: AI-assisted path building (Build Your Journey), smart recommendations, on-the-fly practice, progress insights — framed as features, not AI usage
- **BYOK**: Bring your own API key and every AI-powered feature is available with no subscription, plus advanced controls
- **Expert paths**: Premium content from credible path creators

Nothing that works without AI goes behind a paywall. See [AI and Free Features](ai-and-free-features.md).
