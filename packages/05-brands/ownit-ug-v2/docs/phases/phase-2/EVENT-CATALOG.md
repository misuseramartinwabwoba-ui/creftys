# Event Catalog

## Purpose
List all domain events, their schemas, and publishers/subscribers.

## Core Events

| Event | Publisher | Subscriber | Schema |
|-------|-----------|------------|--------|
| `PropertyCreated` | OwnIt API | Search index, Analytics | `{ propertyId, agentId, timestamp }` |
| `PropertyVerified` | Verification Engine | OwnIt API, Trust Engine | `{ propertyId, verificationLevel, verifiedBy }` |
| `LeadGenerated` | OwnIt API | Lead Routing, Analytics | `{ leadId, propertyId, type, source }` |
| `ProfessionalVerified` | Verification Engine | Trust Engine, Search | `{ professionalId, verificationLevel }` |
| `UserTrustLevelChanged` | Trust Engine | Search ranking | `{ userId, oldLevel, newLevel }` |

## Future Events

- `TourRequested`, `VideoUploaded`, `RequirementPosted`

## Event Delivery

- All events are published to Creftys event bus (Kafka / RabbitMQ).
- Subscribers receive events asynchronously.