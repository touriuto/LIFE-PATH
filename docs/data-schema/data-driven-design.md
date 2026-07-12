# Data-Driven Design

## Goal

Designers should be able to add or tune content without editing game logic. Phase 0 starts with JSON because it is reviewable, easy to validate, and friendly to Git diffs.

## Current Data

- `data/dice/balanced.json`
- `data/maps/prototype_map.json`
- `data/localization/ja.json`

## Planned Data Areas

- maps
- spaces
- events
- cards
- characters
- dice
- dice evolutions
- jobs
- stocks
- properties
- businesses
- parameter modifiers
- CPU evaluation weights
- sections
- localization
- monetization products

## Validation Rules

Current:

- Dice must have exactly faces 1 through 6.
- Dice probabilities must total 100.
- Map space IDs and numbers must be unique.
- Map trigger values must be from the allowed trigger set.
- Required UI localization keys must exist.

Planned:

- Missing localization keys
- Duplicate IDs across data categories
- Negative prices or invalid asset values
- Broken references
- Invalid card timing
- Invalid event reward and penalty shapes
- Probabilities outside expected ranges

## Versioning

Save data and gameplay data should carry version fields from Phase 1 onward. Migrations should be additive and test-covered.
