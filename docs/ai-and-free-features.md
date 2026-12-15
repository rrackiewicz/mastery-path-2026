# AI and Free Features

## The Promise

Pathforge is a fully functioning product without paying anything. Nothing essential to following paths or building them as a creator is behind a paywall, and no one is denied a feature they need to learn or to share what they know. AI makes things faster and richer.

AI applies to all three entry points, but only one requires it:

| Entry point | AI | Cost |
|---|---|---|
| Follow a Path | Optional | Free |
| Share Your Expertise | Recommended | Free; AI features need a subscription or the user's own key |
| Build Your Journey | Required | Needs a subscription or the user's own key |

Building a custom journey on your own requires AI because no one has curated it: AI has to surface the resources. That's the one place AI is the price of entry, and the page says so plainly.

## The Rule

Pathforge is free at its core. **No capability that works without AI goes behind a paywall.** The subscription (or the user's own API key) pays for one thing: AI doing work for a specific person.

**Bringing your own key replaces the subscription.** A user with their own API key gets every AI-powered feature without paying Pathforge, plus model choice and advanced controls.

## Where the Line Falls

There are two kinds of AI in Pathforge, and only one is paid.

- **Infrastructure AI is free.** It runs so the platform works for everyone: indexing paths, inferring topics, natural-language search, finding related paths, matching people by similar intent. It uses embeddings, which are cheap and computed once per piece of content. Its cost is part of running Pathforge.
- **Generative AI is paid.** It does work for one person, when they ask: suggesting resources for their next step, answering questions about a step, adapting their pacing, analysing their progress, reviewing a creator's path. Each use is a model call made for that person, at their request.

**The test:** does the feature generate something for one person? If yes, it can be paid. If it works without AI, or it's infrastructure that makes the platform work for everyone, it's free.

## Always Free

### Learners

- Browse and search paths in your own words
- Follow any free path and track your progress
- Follow several paths at once
- Share your journey
- Accountability partners
- Path communities, discussions and peer connections

### Creators

- Build and publish paths and threads by hand
- Weave threads into paths, and set weaving permissions
- Get discovered through inferred topics, with no tagging
- See your credibility progress and monetization thresholds
- Build a community around your path

## AI-Powered (Subscription or Own Key)

### Learners

**Build Your Journey is AI Required.** A learner building their own path isn't following someone else's curation, so AI has to surface the resources and help shape the path. That can't be done without AI. The free way in is following a path someone else built.

- **Resource suggestions:** resources from across the web for your next step, with a note on why each fits. Nothing joins the path until the learner adds it.
- **Adaptive pacing:** suggestions to go deeper or find another way in, based on actual progress.
- **Answers in context:** questions about a step, answered with knowledge of where the learner is on their path.
- **Progress insights:** an analysis of momentum, slow spots and what to tackle next.
- **Practice made for you:** quizzes, flashcards or practice problems generated on the fly for the step the learner just finished. These are personal and disposable, separate from the assessments a creator designs.

### Creators

- **Resource scouting:** candidate resources for the step being written, with notes on depth, format and cost.
- **Gap spotting:** places where a learner may be missing a concept before the next step.
- **Assessments:** draft quizzes, projects and checkpoints for any step. The creator edits and approves them, and every learner on the path gets the same ones.
- **Memory aids:** flashcards and recall prompts drawn from a step's material.
- **Practice exercises and tracking:** interactive activities built from a description (a coding sandbox, a scale drill, a vocabulary game) and trackers for hands-on practice. These would be generated as [plugin](plugin-architecture.md) JSON, so they render with Pathforge's own components.
- **Advanced analytics:** AI-generated, plain-language reads on who follows a path, how far they get, how they do afterwards and how the path compares with similar ones. Basic stats (followers, completions) are not AI and stay free.
- **Where learners stall:** analysis of the steps people slow down on or abandon.
- **What worked elsewhere:** how successful paths in the same subject were ordered, offered as a second opinion.

### Plugin Developers

- **AI-assisted plugin building:** describe an interaction and get a working [plugin](plugin-architecture.md) (config and function) generated against the component schema, ready to test and submit for review.

Tracking progress is free. Insights generated from that progress are paid.

## Creator-Priced Paths Are Separate

A monetized path is a creator's own price for their mentorship or premium curation, unlocked through credibility (see [Credibility and Monetization](credibility-and-monetization.md)). It's not a platform capability, so the rule above doesn't cover it. Individual steps still follow the content rule: a paid resource always comes with a free alternative.

## Conflicts This Resolves

- [AI Integration Strategy](ai-integration-strategy.md) and [Product Entry Points](product-entry-points.md) previously listed accountability partner matching as a paid feature (both now updated). Partners are free. Matching uses embeddings, so it's infrastructure.
- [Landing Page](landing-page.md) and the [Vision](vision.md) say building paths costs nothing. That holds for creators building by hand (Share Your Expertise). A learner's own journey (Build Your Journey) is AI Required, so it needs a subscription or the learner's own key.

## Open Questions

- **Do premium paths contradict "Paths should never be blocked by paywalls"** in the [Vision](vision.md)? The likely answer is that the rule applies to resources within a path, not to a creator charging for mentorship, but it should be stated explicitly.
