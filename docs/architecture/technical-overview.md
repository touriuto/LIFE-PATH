# Technical Overview

## Adopted Stack

- Engine: Godot Engine 4.7 Standard
- Language: GDScript
- Runtime data: JSON first
- Validation: Node.js scripts
- CI: GitHub Actions

## High-Level Architecture

```mermaid
flowchart LR
  Data["JSON data"] --> Validation["Data validation"]
  Data --> GameCore["Game core"]
  GameCore --> UI["Godot UI"]
  GameCore --> Save["Save interface"]
  GameCore --> Network["Network adapter"]
  Network --> Server["Authoritative server future"]
  UI --> Player["Touch / mouse player"]
```

## Core Principles

- Game state and presentation state are separated.
- Dice, map spaces, cards, jobs, assets, character data, localization, and monetization products are data-driven.
- Online game results are server-authoritative in multiplayer modes.
- Random seed and game log are recorded so matches can be reproduced.
- Content is original and replaceable; placeholder assets must not become hidden production dependencies.

## Phase 0 Scope

Included:

- Minimal Godot boot scene
- Repository and documentation structure
- Engine-selection ADR
- JSON validation scripts
- CI skeleton
- Issue and PR templates

Excluded:

- 100-space board
- Full turn engine
- Cards
- CPU AI
- Online multiplayer
- Store purchases
- Production art

## Future Modules

- `GameState`: match settings, turn index, players, board, market, RNG state
- `Rules`: dice rolls, movement, space triggers, asset valuation, ranking
- `DataRepository`: JSON loading, schema validation, localization lookup
- `SaveService`: local save with versioned migrations
- `NetworkClient`: lobby, room, reconnect, authoritative event stream
- `CpuDecisionService`: rule-based scoring with explainable logs
- `UiControllers`: board, cards, assets, result, settings

## Assumptions

- GDScript is sufficient for MVP logic and UI.
- Heavy server logic will not be embedded in clients for online modes.
- Phase 1 can use simple UI or CLI-like Godot screens while core rules mature.
