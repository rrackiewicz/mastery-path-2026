# Data and ML Strategy

## Overview

Pathforge's data strategy has three layers, each building on the last. Embeddings enable search and similarity. Accumulated outcome data enables analytics. Trained models enable automated intelligence. Each layer is introduced when the data to support it exists.

## Layer 1: Structured Data (Day One)

All path and user data is stored in Postgres using JSONB. This is the source of truth for everything — path structures, node narratives, resource links, learner progress, community activity.

```
path_nodes table
├── id
├── data (JSONB) ← narratives, resources, metadata
└── embedding (vector) ← added in Layer 2
```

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
- **Path and thread similarity**: Find related paths across domains without manual tagging. The AI-inferred taxonomy is built on this.
- **Accountability matching**: Match learners by the semantic similarity of their learning intent, not just keyword overlap.
- **Resource recommendations**: When a creator is building a node, find resources semantically aligned with their narrative so far.
- **Convergence detection**: When many independent paths cluster around the same resources and concepts, that cluster represents emergent consensus on seminal material.

### Indexing

pgvector supports indexing for fast nearest-neighbor queries:

```sql
CREATE INDEX ON path_nodes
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

**Recommendation model**: Given a learner's intent embedding and progress so far, which paths, threads, or resources should be suggested next? Trained on what similar learners found valuable.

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
