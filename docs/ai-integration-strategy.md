# AI Integration Strategy

## Core Principle

Pathforge is the middleware between the user and AI. Users never write prompts. They interact with features, and Pathforge translates those actions into engineered prompts behind the scenes. AI is invisible infrastructure, not a user-facing chatbot.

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

## Open Questions

- What subscription price point covers average AI consumption with healthy margin?
- What does graceful degradation look like in practice — which features degrade first?
- How do we monitor per-user AI costs and identify outliers?
- Should there be multiple paid tiers or one flat subscription?
