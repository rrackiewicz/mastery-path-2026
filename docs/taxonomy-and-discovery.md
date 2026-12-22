# Taxonomy and Discovery

## Core Principle

There is no manual tagging system. No predefined hierarchy. No dropdown of 300 topics. AI reads path content and infers what each path is about. The taxonomy is emergent and gets smarter as the platform grows.

## Why No Manual Taxonomy

Predefined taxonomies are a quagmire:

- Someone always disagrees about where a topic belongs (is machine learning under computer science or statistics?)
- Rigid hierarchies don't reflect how knowledge actually connects across domains
- Manual tagging is friction for creators — it interrupts the creative flow to ask "what category does this fit in?"
- Tags go stale as paths evolve
- Users have to know the taxonomy's vocabulary to search effectively

## How AI-Inferred Taxonomy Works

When a creator publishes a path, AI reads the full data structure — the narrative at each step, resource titles and descriptions, the overall sequence — and infers:

- **Keywords**: The core topics and concepts the path covers
- **Domain**: The broad area of knowledge (inferred, not selected from a list)
- **Related paths**: Other paths on the platform that share concepts, resources, or domain overlap
- **Difficulty signals**: Based on the complexity of resources and the assumed prerequisite knowledge
- **Depth signals**: Whether this is a weekend overview or a long-term deep dive

This inference runs automatically. The creator never sees a tagging interface.

## Cross-Domain Connections

Because taxonomy is inferred from content rather than assigned from a hierarchy, the system can surface connections that no predefined structure would capture:

- A path on urban gardening and a path on soil chemistry share concepts
- A path on negotiation skills and a path on game theory overlap in unexpected ways
- A short path on data visualization appears inside data science, journalism, and UX design paths

These connections emerge naturally and strengthen as more paths are created across domains.

## Search

Search works in natural language. A learner describes what they want to learn in their own words, and AI matches that against what it knows about every path's actual content. No need to know the right category or use the right keywords.

Search results surface:

- Paths that match the learner's intent
- Creators with demonstrated credibility in the relevant domain
- Related paths the learner might not have thought to look for

## Prior Knowledge, Without a Level Taxonomy

*(Ray, 2026-12-15.)* Every door into Pathforge has to establish what a learner already knows, but Pathforge will not define what "beginner", "intermediate", "advanced" or "professional" JavaScript mean. That would turn into a relational-database problem: a taxonomy of knowledge to maintain forever. Ai solves it instead, in the same spirit as the rest of this doc.

**One idea, three phrasings:**

| Door | What's asked | Who it's about | What it's for |
|---|---|---|---|
| Build Your Journey | "What do you already know about this?" | The learner | Ai pitches both the topics and their depth to this person |
| Follow a Path | The same question, or reuse of an earlier answer | The learner | Filter and rank paths so nobody is thrown in the deep end |
| Share Your Expertise (build a path) | "Who is this for, and what should they already know?" | The path's audience | Describes the path's starting point, so it can be matched |

**How it works without a taxonomy:** both sides are plain sentences: the learner's description of what they know, and the builder's description of the audience (plus any prerequisite paths). Ai compares them by meaning, not by looking anything up, and any level label shown is derived from those sentences, never a fixed category.

**Follows the free vs. Ai line** (see [AI and Free Features](ai-and-free-features.md)): matching learners to paths is infrastructure (search and filtering everyone uses), so it's free; using the answer to generate a personal journey is generative Ai for one person, so it's part of Build Your Journey's paid tier.

**Open questions:**
- Is a learner's answer remembered per topic on their account, so they aren't asked again for every path?
- How is it filtered in the search view: a "matches what I know" toggle, or a ranking signal?
- Privacy: a description of what someone doesn't know is personal; it should stay with the learner.

## Convergence Signal

When many independent learners building their own AI-assisted paths converge on the same resources for the same topic, that's a powerful signal. The platform learns what the seminal material actually is — not because an expert declared it, but because the crowd independently discovered it.

This convergence data improves:

- AI-assisted path building for future learners
- Resource recommendations for creators
- Understanding of which resources are truly best-of-breed in each domain

## Future Capability: Maps for Discovery, Paths for Learning

Tools like roadmap.sh present a field as a branching map of everything you could learn and leave the learner to work out a route. Pathforge's position is that the *territory* of a field is a web, but the *experience* of learning it is a line: at any moment you're doing one thing and need to know what comes next.

A map of learning spaces could still be useful, as a discovery layer, if:

- **Every endpoint on the map is a specific path,** never a bare topic. The map helps you find where to start, and a path takes you through it.
- **The map is inferred, not drawn.** It shows the AI-inferred taxonomy and the clusters of related paths described above, and grows as people build. There are no hand-made categories.
- **Topic communities could look after regions** of the map (see [Vision](vision.md), Topic Communities).

Users never draw these maps. AI builds them organically from what people create in the product.

Separately, a 3D visualization (working name "PathBrain"; a final name should come from Pathforge's trail-and-forge vocabulary) could show what the platform's machine learning has gleaned from everything people have created: the topics, clusters and connections it has inferred. It is **not a discovery tool**. It's a window into the platform's collective structure that people can wander through, and a way to make what the AI has learned visible rather than hidden. Practical discovery stays with search and a simple 2D map.

This is a possible capability for later, not part of the current plan.

## Open Questions

- How often should taxonomy inference re-run as paths are updated?
- Should creators be able to see and optionally adjust the inferred keywords?
- How do we handle paths that span multiple domains equally?
- What's the right balance between algorithmic discovery and browsable categories for users who prefer to explore?

## Pathfinding (to design, Ray 2026-12-22)

A branch off the homepage for browsing and finding paths, for both builders (what exists, what's been done well, what to build on) and followers (paths that meet their learning needs). To explore: search (including by what a path *teaches*, from its key-term tags, not just by mentions), browsing by goal rather than by a taxonomy of levels, filters (length, prerequisites, ratings, how recently it was updated), previews of a path's outline before following, and "paths like this". Ties into this document's discovery model and the planned path search.

