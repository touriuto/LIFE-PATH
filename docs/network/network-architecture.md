# Network Architecture

## MVP Principle

Online match results must be server-authoritative. The client must not be the final authority for dice rolls, card draws, market changes, player positions, turn order, CPU decisions, rankings, or purchases.

## Phase 0 Decision

No online runtime is implemented in Phase 0. The project records the design constraint and leaves the client code structured so Phase 8 can add a backend without rewriting core game state.

## Candidate Backends for Phase 8

- Nakama
- Colyseus
- Custom Node.js authoritative server
- Godot headless server

## Evaluation Criteria for Phase 8

- 2〜6人 room support
- Reconnect support
- Server-side deterministic RNG
- Match log persistence
- Guest player ID support
- Cost estimate
- Hosting simplicity
- Anti-cheat posture
- Steam, Apple, Google identity extensibility

## Required Server Responsibilities

- Room creation and room codes
- Random matching
- Ready checks
- Match start
- Turn validation
- Dice and card RNG
- CPU takeover for disconnects
- Match event log
- Final ranking calculation
- Invalid input rejection

## Local Client Responsibilities

- Rendering
- Input collection
- Animation
- Local prediction only where safe
- Displaying server-confirmed state

## Security Notes

Do not trust client-provided totals, dice results, card draws, asset changes, or rankings. Those may be displayed optimistically but must be replaced by server-confirmed events.
