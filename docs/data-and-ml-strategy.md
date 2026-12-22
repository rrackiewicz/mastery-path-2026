# Data and ML Strategy

## Overview

Pathforge's data strategy has three layers, each building on the last. Embeddings enable search and similarity. Accumulated outcome data enables analytics. Trained models enable automated intelligence. Each layer is introduced when the data to support it exists.

## Layer 1: Structured Data (Day One)

All path and user data is stored in Postgres using JSONB. This is the source of truth for everything — path structures, node narratives, resource links, learner progress, community activity.

Paths and nodes live in **separate tables** (Ray, 2026-12-16). Each holds JSONB documents rather than normalized rows: a path's outline is one JSONB tree, and a node's content (its block tree, see [Path Builder](path-builder.md), Node Editor) is another.

```
paths table
├── id
├── outline (JSONB) ← the hierarchy: node ids in order, nested, plus included paths
├── details (JSONB) ← name, summary, tags, prerequisites, settings
└── embedding (vector) ← added in Layer 2

nodes table
├── id
├── path_id
├── data (JSONB) ← the node's block tree: narrative, resources, practice, metadata
└── embedding (vector) ← added in Layer 2
```

**Style kits (2026-12-16):** a `style_kits` table (id, owner, share code, name, kit JSONB with defaults, variants and templates, version, visibility, revoked flag). Variants and defaults the creator uses are stored once here and referenced by id from paths, never copied into each node. Share codes are short, random, unguessable references to a row; importing copies the kit into the recipient's library (or links it, if they choose to follow updates).

**Style layers and tags (2026-12-22):** the style cascade (see [The Pathforge Style Cascade](style-cascade.md)) is stored where each layer lives, as small JSONB objects holding only overrides: path styles (block defaults per type, tag kinds) in the path's `details`; node styles in the node's document; a block's own settings on the block; account defaults later in the creator's library (alongside `style_kits`). Rich text runs carry a `tag` mark `{ id, kind, color, tip }`; because kinds are named, a path's glossary ("Key term" tags with their tooltips) and tool list can be derived with JSONB queries, never stored twice. The stored node document carries resolved style values, so exports and other readers don't need the layers.

**No relational hierarchy (Ray, 2026-12-16):** the tree lives only in the JSONB outline, never in relational hierarchy patterns (parent-id adjacency lists, materialized paths, `ltree`, closure tables). Questions across paths, such as "which paths include this path" or "which path contains this node", are answered with JSONB containment queries on a GIN index.

**Is JSONB right? (reviewed 2026-12-16):** yes for path outlines and node content: both are tree-shaped documents with one owner, opened and saved whole. Performance holds because documents stay small: a node is one step, not a long document, so a save rewrites a few kilobytes (Postgres compresses larger values automatically), and autosave is debounced rather than run per keystroke. Designed in from the start:
- **A version number on each path and node,** so a stale save from a second editor is refused instead of silently overwriting (live co-editing would need more, later).
- **People's activity stays out of the documents:** progress, completions, follows, check-ins and outcomes go in normal tables that reference node ids, because they're read across paths for analytics and ML.
- **References are checked by the app,** since JSON has no foreign keys: no outline entry pointing at a deleted node or path.
- **Included paths can't form a loop** (A includes B includes A is refused on save).
- **Each document carries a format version,** so older nodes can be upgraded when read as block types evolve.

Why separate: the outline loads without every node's content; a node saves on its own without rewriting the path; and an included path is just a reference to another path's id. **Decided (Claude as database lead, 2026-12-16; Ray's priorities: performance, optimization, no repeated data):**
- **Block content lives inside the node's document,** not in separate content tables. A node is small, always read and written whole, and loads in one row read with no joins. Each piece of text exists exactly once, inside its block. (Considered: structure in JSONB with content in a block table, Notion-style. Rejected for now: more queries per load and orphan cleanup on every save, for benefits a small node doesn't need.)
- **The exception is heavy data:** a large imported dataset behind a table or chart goes in its own `datasets` row, and the block holds only its id. It's stored once and can be shared by reference.
- **A node's name is stored once,** as a column on `nodes` (indexed for search). The outline holds ids only; opening a path fetches `id, name` for its nodes in one indexed query.
- **Embeddings are per node,** from the text extracted out of its document, which is enough for search and similarity.
- **Undo, redo and saving are separate (2026-12-16).** Undo and redo work on the document in the browser's memory, instantly, and never touch the database. Saving is independent: after edits pause (debounce), the current document is written, whatever produced it, whether typing or an undo. So undoing is just another edit that gets saved. Typing is grouped into undo steps (a word or a pause, not every character). The undo history lasts for the editing session; it can be kept in the browser's local storage to survive a reload, but it's never stored server-side. Separately, the server keeps **version history**: a snapshot when an editing session ends or every so often (not on every save), with old snapshots thinned out, for "restore an earlier version". Each save carries the document's version number, so a save based on a stale copy is refused rather than overwriting someone else's work.
- **No save button: how autosave works (recommended 2026-12-21, for the path builder and node builder alike):**
  - The browser holds the working copy and every edit applies there instantly; the server is told afterwards.
  - The unit of saving is the **whole document** (a node's block document, or a path's outline), not individual operations: documents are small, and "send the latest version" is far simpler than an operation log. Operations (CRDTs such as Yjs) are only worth it for live co-editing, later.
  - **Debounce with a ceiling:** save about a second after edits pause, but at least every ~10 seconds during continuous typing; **flush immediately** when leaving a field, switching nodes, hiding the tab or closing the page (`fetch` with `keepalive`).
  - **Coalesce:** only the latest version of each document is sent; one save in flight per document; edits made during a save trigger one more save after it.
  - **Several dirty documents** (an outline plus a few nodes) go in one request; anything that must change together (creating a node writes its row and the outline) is one database transaction on the server.
  - **Ids are made in the browser** (UUIDs), so a new node exists immediately without waiting for the server.
  - **Failure:** retry with backoff; unsent changes are kept in browser storage so a reload or a dropped connection loses nothing; a small status shows Saving… / Saved / Offline, changes kept.
  - **Conflicts:** each save carries the document's version number and a stale one is refused (above).
  - **Not at the edge:** writes go browser → API → Postgres, with the API running next to the database. Edge functions add a hop for writes without benefit; the edge is for reads (cached published paths, search).
- **Denormalization only when measured:** any copy of data kept for speed (a cached count, say) must be justified by a real, measured slow query, and documented here.

## Versioning and Progress (to design, Ray 2026-12-22)

**The problem:** a follower is partway through a path, perhaps a paid one, and the creator changes it. For example, the creator adds a required gate upstream of where the follower already is.

**Initial direction (not yet decided):**
- **Drafts and published versions:** creators edit a draft; followers see only published versions. Publishing freezes the outline and node documents with a change note. Unchanged nodes are shared between versions, never copied.
- **Version numbers by impact on followers:**
  - **Major:** changes what's required (a new required gate, a step made mandatory, a step removed).
  - **Minor:** adds optional steps or improves content.
  - **Patch:** fixes.

  Pathforge works out the number from the diff, and the creator confirms it.
- **Updates:**
  - **Minor and patch** apply automatically.
  - **Major:** followers stay pinned to their version, are told what changed, and choose whether to move.
  - **Required:** a creator can flag a rare, explained required update; for paid paths, with notice and possibly a grace period.
- **Never rewind progress.** A new required step upstream of a follower becomes a **catch-up requirement**: shown as "New since you passed this point", it blocks only the follower's next gate. Completed work stays completed.
- **Progress is an overlay** in ordinary tables keyed to **stable node ids**, never positions:
  - **Enrolment:** follower, path, pinned version, start.
  - **Node progress:** follower, node id, status (done, skipped, passed, failed), when, node version seen, attempt data.

  "Where am I?" is the statuses laid over the current version's outline. A moved node keeps its status; a removed node's history is kept but hidden; content changed after completion shows "updated since you finished it", to review rather than redo.

**Open questions:**
- Changelogs visible to followers.
- Whether ratings and reviews belong to a version.
- Certificates and badges when requirements change.
- Forks and included paths following upstream versions.
- Pricing and refunds on major updates.

## Layer 2: Embeddings (Early Feature)

pgvector adds a `vector` column type to Postgres. Embeddings live alongside the JSONB data in the same table, same row. No separate vector database needed.

### What Embeddings Are

A numerical representation of text — an array of numbers (e.g., 1536 dimensions) that captures the meaning of a node's narrative, a resource description, or a learner's stated intent. Text that is semantically similar produces vectors that are mathematically close together.

### When Embeddings Are Generated

Event-driven, not scheduled. When content changes, an edge function:

1. Takes the narrative text from the written/updated row
2. Calls an embedding API (through OpenRouter or directly)
3. Writes the vector back to the same row

This runs asynchronously. The user never waits. A freshly saved node may lack its embedding for a few seconds — acceptable because no one searches for a node the instant it's created.

### What Embeddings Enable

- **Semantic search**: Learners describe what they want to learn in natural language. pgvector finds the closest matching paths by meaning, not keywords.
- **Path similarity**: Find related paths across domains without manual tagging. The AI-inferred taxonomy is built on this.
- **Accountability matching**: Match learners by the semantic similarity of their learning intent, not just keyword overlap.
- **Resource recommendations**: When a creator is building a node, find resources semantically aligned with their narrative so far.
- **Convergence detection**: When many independent paths cluster around the same resources and concepts, that cluster represents emergent consensus on seminal material.

### Indexing

pgvector supports indexing for fast nearest-neighbor queries:

```sql
CREATE INDEX ON nodes
USING ivfflat (embedding vector_cosine_ops);
```

This makes "find the 10 most similar nodes to this query" fast enough for real-time search.

### Model Lock-In Caveat

Vectors from different embedding models are not comparable. Changing models requires re-embedding all content. Choose a model and version your embeddings.

## Layer 3: ML Training (When Outcome Data Accumulates)

Embeddings enable search and similarity but don't learn patterns on their own. The actual intelligence — finding what works, predicting outcomes, improving recommendations — requires trained ML models.

### How Training Differs from Embedding Generation

| | Embeddings | ML Training |
|---|---|---|
| **When** | Real-time, on content change | Periodic batch jobs (nightly, weekly) |
| **Input** | Text content | Embeddings + outcome data + user behavior |
| **Output** | A vector stored on the same row | A trained model deployed for inference |
| **Learning** | None — deterministic transformation | Yes — discovers patterns in accumulated data |

### What Training Jobs Do

A periodic training job:

1. Pulls accumulated embeddings and their associated outcome data (completion rates, satisfaction scores, drop-off points, time per node, learner progress patterns)
2. Trains a model that learns which patterns correlate with desired outcomes
3. Outputs a trained model
4. That model serves predictions in production until replaced by the next training run

### Models to Build Over Time

**Recommendation model**: Given a learner's intent embedding and progress so far, which paths or resources should be suggested next? Trained on what similar learners found valuable.

**Outcome prediction**: Given a path's structure and content embeddings, what's the predicted completion rate? Where will learners likely drop off? Useful for creators to identify weak points before learners hit them.

**Sequence quality**: What node orderings produce the best outcomes for a given type of content? Learned from comparing structurally different paths in the same domain against their outcome data. This feeds directly into AI-assisted path building — suggesting sequences modeled on paths that have already worked.

**Clustering model**: What are the natural groupings of paths and learners? Produces the emergent taxonomy — not from manual tags but from how content and learners actually cluster in embedding space.

**Accountability matching model**: Beyond semantic similarity of intent, which pairings of learners actually produce better outcomes? Learned from partnership outcome data over time.

## Implementation Progression

### Phase 1: Postgres + JSONB
Store everything. No vectors, no ML. Standard relational queries and JSONB operators handle all product features.

### Phase 2: Add pgvector
Add embedding columns. Deploy edge functions for async embedding generation. Enable semantic search and similarity-based features (taxonomy inference, accountability matching, resource recommendations).

### Phase 3: Analytics
As outcome data accumulates, run analytical queries against embeddings + outcomes. This is exploratory — what patterns exist? What correlates with learner success? No trained models yet, just data analysis.

### Phase 4: ML Training Pipeline
When enough data exists to learn from (likely months after launch with real users), introduce periodic training jobs. Start with the recommendation model (most immediate user value) and add models as the data supports them.

### Phase 5: Feedback Loop
Trained models improve AI-assisted features. Better features produce better learner experiences. Better experiences produce richer outcome data. Richer data produces better models. The system gets smarter as it grows.

## Open Questions

- What embedding model to start with? (Cost, dimensionality, quality tradeoffs)
- What's the minimum viable outcome dataset for the first training job?
- Where do training jobs run? (Managed ML service vs. self-hosted)
- How do we evaluate model quality — what metrics matter?
- How do we handle the re-embedding problem if we need to change models?
