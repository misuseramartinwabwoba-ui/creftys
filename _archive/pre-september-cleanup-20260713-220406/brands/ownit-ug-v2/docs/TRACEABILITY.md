# Traceability Matrix: Product → Design → Frontend → API → Creftys

| Product Requirement | Design Component | Frontend Screen | API Endpoint | Creftys Core |
|---------------------|------------------|-----------------|--------------|--------------|
| Property search with verification filter | SearchBar, PropertyCard, TrustBadge | Search, SearchResults | `GET /properties` | Property Core |
| Property detail with verification | PropertyDetail, TrustBadge, VerificationDetailLink | PropertyDetail | `GET /properties/:id` | Property Core, Verification Engine |
| Agent profile with trust badge | AgentCard, TrustBadge | AgentDetail | `GET /professionals/:id` | Professional Core |
| Lead capture (WhatsApp/Call) | Button (primary/secondary) | PropertyDetail (sticky bar) | `POST /leads` | Lead Routing Engine |
| Video tour request | RequestTourButton | PropertyDetail | `POST /tour-requests` | Media Core |
| Buyer requirement video | RequirementRecorder | RequirementForm (Phase 4+) | `POST /requirements` | Media Core, Matching Engine |

*This matrix will be expanded as each phase is implemented.*
