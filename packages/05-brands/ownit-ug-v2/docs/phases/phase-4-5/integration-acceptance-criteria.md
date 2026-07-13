# Integration Acceptance Criteria (OwnIt ↔ Creftys)

## Property Core

- [ ] OwnIt API can read property data from Property Core (not own database)
- [ ] Creating a listing publishes `PropertyCreated` event
- [ ] Property Core returns `verificationStatus`

## Identity Core

- [ ] Authentication uses Identity Core JWT
- [ ] User roles synced from Identity Core
- [ ] No own `users` table

## Verification Engine

- [ ] Listing verification request sends document to Verification Engine
- [ ] Verification Engine emits `PropertyVerified` event
- [ ] OwnIt API consumes event and updates UI

## Lead Routing

- [ ] Lead capture sends to Lead Routing Engine
- [ ] Routing engine assigns to best agent
- [ ] Agent receives notification
