# Testing Strategy

## Phase 0

Current tests are repository and data validation checks.

```powershell
npm run ci
```

Included:

- Required file existence
- Godot main scene reference
- 1280x720 viewport setting
- Dice probability total
- Dice face values
- Localization keys
- Map space duplicate checks

## Phase 1

Planned:

- Dice roll deterministic tests
- RNG seed tests
- Player state tests
- Turn order tests
- Asset total tests
- Save and load tests
- Event processing tests

## Phase 2

Planned:

- 100+ unique map space validation
- Movement and stop/pass trigger tests
- Camera and board scene smoke tests

## Later Phases

Planned:

- Full CPU match simulation
- 100+ auto-match balance runs
- Reconnect and CPU takeover integration tests
- Ranking and purchase mock tests
- Platform export checks

## CI Direction

Phase 0 uses Node.js only. Godot headless validation will be added when the project contains enough engine-side logic to justify the runtime dependency.
