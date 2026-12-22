# AI Integration Strategy

## Core Principle

Pathforge is the middleware between the user and AI. Users never write prompts. They interact with features, and Pathforge translates those actions into engineered prompts behind the scenes. AI is invisible infrastructure, not a user-facing chatbot.

## Where AI Sits in the Product

This is how the tenet "Humans structure learning. AI supports it." works in practice.

- **On demand, in context, never showing off.** AI appears where the user needs it, such as a subtle AI button in the corner of a text field (for example, the executive summary) that fills it in when clicked. It's never pushed or showcased.
- **AI suggests; a person accepts.** Nothing AI produces enters a path until a person accepts it. AI-suggested nodes appear as suggestions with Accept and Dismiss. AI never overwrites what a person wrote: on a field that already has text it proposes edits, shown as a diff (removed words red and struck through, added words green and underlined) to accept or reject. An empty field can simply be filled.
- **AI sees the whole path.** Every suggestion is made with the full context: path name, Path Details (summary, tags and later fields), the outline as a tree (sequence and hierarchy), the exact slot being filled, and what was already turned down and why. Details in [Path Builder](path-builder.md), Ai Suggestions.
- **Structure is always a human decision.** AI can help with any single field when asked (summary, narrative, assessment), but never decides a path's outline or order. "What worked elsewhere" is a second opinion; AI never reorders a path itself. A future Ai path analysis may *propose* a restructured path, but each change still needs a person's approval.
- **Outcomes judge the path.** Beyond that line, Pathforge is indifferent to how a path was written and ruthless about whether it works (see [Credibility and Monetization](credibility-and-monetization.md)).
- **Feedback on suggestions.** Users can say why a suggestion did or didn't work, with optional one-tap reasons ("wrong topic", "already covered", "wrong place in the path", "too advanced", "too basic", or for accepted ones "the right next step", "filled a gap", "good wording") and a Skip. Reasons are never required. They improve the next suggestions (picking a reason fetches the next suggestion straight away), and in aggregate they feed the [Data and ML Strategy](data-and-ml-strategy.md).
- **Honest about expectations.** When a learner sets goals, AI is candid about what they take, never promises outcomes (jobs, income), and doesn't predict how long an unplanned journey will take; it speaks in milestones and ranges grounded in the learner's own pace (see [Product Entry Points](product-entry-points.md), Build Your Journey).
- **Scripted, not chatty.** Where AI talks with someone at length, as in Build Your Journey's goal-setting, it follows a script (the flow and what each step must learn are fixed; AI phrases and interprets within it) with fixed stages, quick replies, a turn cap and a concrete result to accept, like a well-designed support bot rather than an open chat. It's warm in tone, disciplined in shape, and predictable in cost.
- **Real waits look like real work.** AI calls take seconds. The wait is shown with the forge's heating dot, so the one animation that suggests work is used where work actually happens.
- **Scoped conversations (amends "no chat window").** After AI fills a field, a user may open an interactive session to refine it further. That session is scoped to that one field or node, runs through Pathforge's engineered prompts, and can't become a general-purpose chatbot, which also keeps costs and abuse in check.

## Two-Tier Model

### Managed Experience (Paid Subscription)

- User pays a subscription fee for a better experience — not for AI usage directly
- AI features are framed as outcomes, not quotas: personalized recommendations, smart resource suggestions, on-the-fly practice, progress analysis
- No counters, no "80% used" warnings, no walls
- All prompts are engineered and controlled by Pathforge
- Backend routes requests through OpenRouter to select the appropriate model per task:
  - Simple tasks (resource suggestions, basic matching) → fast, cheap models
  - Complex tasks (progress analysis, path building assistance) → more capable models
- If per-user costs rise, graceful degradation: shift to lighter models silently rather than cutting off access
- Subscription priced to cover average user AI consumption with margin

### Power User Experience (BYOK)

- Users who bring their own API key get access to advanced controls
- Can specify model preferences, adjust parameters, customize prompt templates
- Clearly a "you're driving now" experience — opt-in, self-funded
- No subscription needed: bringing your own key unlocks every AI-powered feature without paying Pathforge
- Usage patterns from power users can reveal prompt patterns and use cases worth pulling into the managed tier

## Why This Architecture

### Quality Control
Prompts are engineered and tested. Quality of AI output is in Pathforge's hands, not dependent on user prompting skill. Prompts improve over time as the team learns what produces the best results for learners.

### Security
Users can't prompt-inject, extract system prompts, or use the AI tier as a general-purpose chatbot. Every request passes through Pathforge's prompt templates.

### Cost Predictability
Every prompt template has a known token footprint. Combined with intelligent model routing via OpenRouter, per-user costs are modelable and manageable.

### Product Integrity
AI serves the path. It doesn't become the path. The user is always using Pathforge, never sitting in a chat window with a model.

## OpenRouter Integration

OpenRouter provides:
- Single API, 400+ models, 70+ providers, unified billing
- Model selection per request based on task complexity
- Fallback routing if a provider is down
- Cost management through model tiering

Pathforge's backend determines which model handles each request type. The user never knows or cares which model ran. They see the result.

## Subscription Framing

The paid tier is never framed as "AI access." It's framed as enhanced features:
- Personalized path recommendations
- AI-assisted path building (step by step, guided judgment at every stage)
- Smart resource discovery and evaluation
- On-the-fly practice and assessments
- Progress insights and next-step suggestions

The fact that these features are AI-powered is an implementation detail, not a selling point. The user pays for a better learning experience.

Accountability partners are not part of the paid tier. Nothing that works without AI goes behind a paywall. [AI and Free Features](ai-and-free-features.md) is the source of truth for what's free and what's paid.

## Pricing Direction (Not Final)

**Priority:** designing onboarding for the AI subscription is the number one priority. The idea wasn't part of the original Mastery Path vision; it came out of the design discussions in this repository.

**Learn from others:** every AI-powered product faces this pricing problem, so there's no need to reinvent it. Study what works, favouring independent and bootstrapped tools (own-key, prepaid credits, capped usage) over heavily funded products whose flat-rate plans can run at a loss.

The AI tier is the biggest departure from the original Mastery Path vision, and the details aren't settled. The current leaning:

- **Pay for what you use, up to a maximum cap.** No surprise bills. Light users pay little.
- **No subsidizing heavy use.** Pathforge takes a reasonable margin on AI costs but doesn't absorb egregious usage.
- **Onboarding must be seamless.** Getting from "I want to build a path" to AI-assisted building should take as little friction as possible.
- **Options are possible,** such as usage-based pricing alongside a simple plan.

This conflicts with the "no counters, no quotas" principle above. Usage pricing only works if users can see what they spend. If adopted, show spend in plain money ("$1.40 of your $5 cap this month"), never tokens or model names.

## Open Questions

- Usage-based with a cap, or a small flat fee? A visible meter can make people hesitate to use AI while they explore.
- Prepaid credits (top up and spend down, with optional auto top-up up to a ceiling) or post-paid billing? Prepaid is simplest for a solo developer and rules out surprise bills by design.
- What happens at the cap: AI pauses, the user raises the cap, they're offered BYOK, or it falls back to cheaper models?
- Should new users get a small free allowance, enough to rough out one path, so the first click isn't a payment form? It's a bounded subsidy, not an open-ended one.
- What price covers average AI consumption with a reasonable margin?
- How do we monitor per-user AI costs and spot outliers?

## Ai at Every Level (to design, Ray 2026-12-22)

Ai has so far been designed only at the path level (suggested nodes, the summary and tags), and only cursorily. It's the main difference between the new Pathforge and Mastery Path, so it gets its own design session. The levels to cover:
- **Path:** structure suggestions, path analysis with an approval flow, the summary and tags, finding gaps and repeats.
- **Node:** drafting a node from its name and its place in the path, suggesting resources, prerequisites and assessment ideas.
- **Block:** the Ai button on every block (rewrite, simplify, expand, translate, turn into a list or table); Ai per bullet ("suggest a bullet").
- **Text:** acting on a selection (explain, define as a key-term tag with its tooltip, find a source for a link).
- **Style:** suggesting a style kit or tag kinds for a path.

Each level needs: what context the model sees, how suggestions are shown and approved (never silent edits), cost per action under pay-per-use with a cap, and how outcomes feed back.

