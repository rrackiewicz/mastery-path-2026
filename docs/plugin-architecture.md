# Plugin Architecture

## Core Principle

Pathforge owns the rendering surface. Plugins describe intent through structured data. The plugin developer never touches the DOM, never writes React components, and never makes network requests. Pathforge is the only thing that turns data into pixels.

## How It Works

A plugin is a function that receives context and returns a JSON structure describing what it wants rendered. Pathforge validates that structure against a schema and renders it using its own internal component library.

### Plugin Structure

A plugin exports a config (declaring dependencies) and a default function (returning a layout):

```js
export const config = {
  dataSources: [
    { key: 'vocab', url: 'https://api.example.com/vocab/set/42' }
  ]
};

export default function flashcard({ dataSources, node }) {
  const words = dataSources.vocab;
  return {
    type: 'interaction',
    layout: [
      { component: 'prompt', content: words[0].term },
      { component: 'reveal', content: words[0].definition },
      { component: 'score', scale: 5 }
    ]
  };
}
```

### What Pathforge Does With It

1. Reads the plugin's `config` to identify data dependencies
2. Fetches external data server-side, validates it, and passes it into the function
3. Calls the plugin function with context (data sources, info about the node it sits on, learner state)
4. Validates the returned JSON against the component schema
5. Renders the layout using Pathforge's own React components

### The Renderer

Pathforge's renderer maps each declared component to an internal React component:

```jsx
function NodeRenderer({ layout }) {
  return layout.map(block => {
    switch (block.component) {
      case 'prompt': return <PFPrompt {...block} />;
      case 'reveal': return <PFReveal {...block} />;
      case 'score':  return <PFScore {...block} />;
      default:       return null;
    }
  });
}
```

## Security Boundaries

- **No DOM access.** The plugin function runs server-side. It has no access to the browser, React, or any rendering layer.
- **No network access.** Plugins declare data sources in config. Pathforge fetches on their behalf. External endpoints go through a registration/approval process.
- **No raw HTML.** Content fields are plain text. If formatting is allowed, it's a defined subset that Pathforge parses. Everything else renders as literal text.
- **Schema validation.** If a plugin returns a component that doesn't exist or passes properties a component doesn't accept, the schema rejects it before it reaches the frontend.

## Why This Model

- **Consistent learner experience.** Every plugin looks and feels like Pathforge regardless of who built it.
- **Airtight security.** Plugins can't inject scripts, break layouts, or exfiltrate data.
- **Domain flexibility.** Plugin developers build whatever pedagogical interaction their domain needs within Pathforge's component vocabulary.
- **Small surface area.** Pathforge stores only authored text and structure. No media files, no user-uploaded assets. Plugins follow the same constraint — they reference external resources, they don't store them.

## Building Plugins with AI

Because a plugin is a pure function that returns schema-validated JSON, AI can write one from a description. A developer describes the interaction, for example "a flashcard drill that shows the term, reveals the definition and asks for a 1–5 confidence score," and AI generates the config and function against the component schema. The developer tests it, refines it and submits it for review.

The same safeguards apply to AI-written plugins as to hand-written ones: schema validation, no DOM or network access, and only registered data sources. The component vocabulary is a small, well-defined target, which makes it easy for AI to write correct plugins and easy for Pathforge to reject incorrect ones.

This is the same mechanism behind creators' AI-built practice exercises (see [AI and Free Features](ai-and-free-features.md)). A creator's activity is a one-off for their own path. A developer's plugin is reusable across every path.

## Open Questions

- How expressive does the component vocabulary need to be to avoid boxing developers in?
- How are new components proposed and added to the vocabulary over time?
- What does the plugin registration and review process look like?
- How does the plugin declare what learner state it needs access to and what state it writes back?
