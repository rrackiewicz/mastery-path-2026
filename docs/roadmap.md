# Roadmap

The order in which Pathforge gets built. Pathforge is a solo-developer project, so the order matters as much as the ideas: everything in the other docs is worth building, but not all at once. Agreed with Ray on 2026-12-15.

## 1. Core

The smallest version that makes someone say "oh, that's cool":

- **The Path Builder:** the outline plus a working node editor for each node's narrative, resource and gate (see [Path Builder](path-builder.md)).
- **A shared path page:** anyone can follow a path from a link, with no account, saving progress in the browser (see [Product Entry Points](product-entry-points.md), No Signup Required).
- **Following basics:** mark steps done, open resources where they live, and one type of assessment gate.

**Status (2026-12-22):** the Path Builder exists as a working prototype (Claude artifact, see [Handoff](handoff.md)): outline with drag and drop, undo and Ai suggestion mock-ups; a node editor with heading, paragraph (rich text: bold, italic, underline, strike, sup/sub, colour, highlight, links, tags), bulleted list and horizontal rule blocks, placeholders for equation and music; a Style panel with a working cascade (path → node → block) for text colour, rule and list settings; one undo history; Preview and a Live preview window. Next in Ray's order: finish the node builder's capabilities, then **path search**.

**Directions agreed 2026-12-22** (detail in [Handoff](handoff.md), Where we're going): keep building the node builder block by block; maths and music notation; Markdown and Excel import, Markdown and JSON export; the full style cascade with a simulated logged-in user; Ai at every level (its own design session next); **pathfinding** (browsing and finding paths, off the homepage); and a **user dashboard** with created and followed modes.

## 2. Priority: AI-Powered Building

- **Build Your Journey with AI,** the single-player win: anyone can build their own learning path.
- **Ai in the builder:** a suggested node for the slot being added (with Try another, and reasons that shape the next one), and the Path Details summary and tags. Later: Ai path analysis of the whole outline, once there's a way to approve its changes.
- **Subscription onboarding and pricing** that make it seamless (see [AI Integration Strategy](ai-integration-strategy.md), Pricing Direction).

This sits on top of the core: people need a builder, and a path worth paying to build, before onboarding matters. Design the onboarding together with the first AI moment in Build Your Journey.

## 3. Later: Once There Are Real Users and Paths

- Submission points (see [Learning Layer](learning-layer.md))
- Practice tracking
- Accountability partners
- Community feedback on submitted work

## 4. Someday: When It Grows

Designed for from the start (the structure shouldn't rule them out), but built only when there are enough creators, learners and outcome data for them to mean something:

- Credibility tiers and monetization (see [Credibility and Monetization](credibility-and-monetization.md))
- Curated recommendations and affiliate revenue: tool lists and paid aside courses, non-obtrusive and clearly labelled
- Certifications and the vitae builder
- Topic communities
- Plugins (see [Plugin Architecture](plugin-architecture.md))
- Machine-learning models (see [Data and ML Strategy](data-and-ml-strategy.md))
- PathBrain and the learning-space map (see [Taxonomy and Discovery](taxonomy-and-discovery.md))
- Enterprise
- A native mobile app (the web version should work well on phones from the start)
- **Shared style kits:** creators share templates, variants and defaults as importable kits, free or (past the monetization threshold) paid, like Notion's template gallery.
