# Monetization Plan

## MVP Policy

Do not enable production purchases in early MVP. Build an abstraction so Apple App Store, Google Play, and Steam purchases can be integrated later.

## Allowed Product Types

- Character skins
- Dice appearance
- Dice animation
- Piece appearance
- Card backs
- Emotes
- Stamps
- Additional maps
- Ad removal
- Season pass
- Paid base game

## Prohibited Direction

Avoid direct Pay to Win. Paid dice may offer appearance or different tactical identity, but not a strict upgrade over free dice.

## Future Interfaces

- `PurchaseCatalog`
- `PurchaseService`
- `ReceiptValidationService`
- `EntitlementStore`

## Security

Local purchase flags are cache only. Permanent ownership and competitive eligibility must be confirmed by store receipt validation, ideally server-side.
