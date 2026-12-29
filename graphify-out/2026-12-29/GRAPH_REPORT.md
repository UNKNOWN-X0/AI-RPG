# Graph Report - AI-RPG  (2026-12-29)

## Corpus Check
- 15 files · ~4,747 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 3, .css 1)

## Summary
- 128 nodes · 135 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5d08fa0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AI RPG Interface
- DOM Bindings
- API and Functionality Tests
- checks.yml
- adventure.js
- setup.js
- Roadmap
- Character Stats
- api.js
- Game State
- Project instructions
- render.mjs
- deploy
- steps
- quick.sh

## God Nodes (most connected - your core abstractions)
1. `deploy` - 8 edges
2. `steps` - 6 edges
3. `steps` - 6 edges
4. `Roadmap` - 6 edges
5. `initGame()` - 5 edges
6. `AI RPG Adventure page` - 5 edges
7. `on` - 4 edges
8. `with` - 4 edges
9. `saveApiKey()` - 4 edges
10. `callClaudeAPI()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `initGame()` --indirect_call--> `sendPlayerAction()`  [INFERRED]
  js/setup.js → js/adventure.js
- `Anthropic API key entry` --references--> `API key stays in memory for the page session`  [EXTRACTED]
  index.html → README.md
- `Game stats panel` --references--> `Health, attack, defense, and gold stats`  [EXTRACTED]
  index.html → README.md
- `Story response panel` --references--> `Claude as dungeon master`  [EXTRACTED]
  index.html → README.md

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "AI RPG Interface"
Cohesion: 0.14
Nodes (13): AI RPG Adventure page, Anthropic API key entry, Game stats panel, Player action input, Quick action buttons, Story response panel, AI RPG Adventure README, Bracketed tags update player stats (+5 more)

### Community 1 - "DOM Bindings"
Cohesion: 0.14
Nodes (13): apiKeyInput, apiSetup, attackSpan, defenseSpan, gameArea, goldSpan, healthSpan, loading (+5 more)

### Community 2 - "API and Functionality Tests"
Cohesion: 0.16
Nodes (7): assert, el(), element(), fs, rpg(), { test }, vm

### Community 3 - "checks.yml"
Cohesion: 0.15
Nodes (12): runs-on, jobs, checks, name, on, pull_request, push, workflow_dispatch (+4 more)

### Community 4 - "adventure.js"
Cohesion: 0.83
Nodes (3): sendPlayerAction(), setAdventureBusy(), startAdventure()

### Community 5 - "setup.js"
Cohesion: 0.57
Nodes (6): fieldValue(), initGame(), saveApiKey(), setupProviderPicker(), showGameArea(), showProviderFields()

### Community 6 - "Roadmap"
Cohesion: 0.29
Nodes (6): Direction, Later, Next, Not planned, Now, Roadmap

### Community 9 - "api.js"
Cohesion: 0.53
Nodes (5): activeProvider(), callAnthropic(), callClaudeAPI(), callOpenAICompatible(), PROVIDERS

### Community 11 - "Project instructions"
Cohesion: 0.50
Nodes (3): Agents, Project data, Project instructions

### Community 12 - "render.mjs"
Cohesion: 0.25
Nodes (3): { chromium }, require, root

### Community 13 - "deploy"
Cohesion: 0.15
Nodes (13): cancel-in-progress, group, concurrency, environment, if, needs, permissions, runs-on (+5 more)

### Community 14 - "steps"
Cohesion: 0.24
Nodes (11): steps, steps, ACTIONLINT, env, id, name, run, uses (+3 more)

## Knowledge Gaps
- **5 isolated node(s):** `Player action input`, `Quick action buttons`, `Bracketed tags update player stats`, `Browser sends requests directly to Anthropic`, `Free-form player actions`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 70 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `deploy` connect `deploy` to `checks.yml`, `steps`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **What connects `Player action input`, `Quick action buttons`, `Bracketed tags update player stats` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AI RPG Interface` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `checks.yml` to `deploy`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Should `DOM Bindings` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `steps` connect `steps` to `deploy`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._