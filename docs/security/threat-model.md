# Threat Model

## Scope

This document covers early risks for online communication, purchases, saves, and rankings. Phase 0 does not implement these systems yet.

## Assets to Protect

- Match results
- Ranking submissions
- Purchase receipts
- Player identifiers
- Save data integrity
- Server credentials
- Store secrets

## Threats

| Area | Threat | Mitigation |
| --- | --- | --- |
| Online match | Client fabricates dice or asset state | Server-authoritative event processing |
| Ranking | Local save uploads fake score | Accept only server-verified online results for competitive rankings |
| Purchases | Client marks paid content as owned | Validate receipts server-side before permanent entitlement |
| Save data | Local save tampering | Versioned save, validation, do not treat local save as authority for paid or ranked state |
| Secrets | API keys committed to repo | Use GitHub Secrets and platform secret stores |
| Logs | Personal information in production logs | Redact identifiers and avoid sensitive fields |
| Network | Invalid payload changes game state | Schema validation and command authorization |

## Phase 0 Controls

- `.env` files are ignored.
- Documentation forbids committing credentials.
- Runtime secrets are not required.

## Open Questions

- Which backend will be used for Phase 8?
- Which store receipt validation service will be used?
- Which player identity model is needed before public testing?
