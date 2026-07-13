# OwnIt UG – Domain Model (Phase 0 – Final)

## Core Principle

- **One User, multiple capabilities.** Do not duplicate identities.
- **Roles are stored in `user_roles`**, not as separate user tables.
- **Profiles** (Agent, Professional) are optional extensions of User.
- **Verification is historical** – not just a boolean flag.
- **Trust is measurable** – via `TrustScore` entity.

---

## Entity Definitions

### 1. User

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `phone` | string | Unique, OTP authentication |
| `email` | string? | Optional |
| `name` | string | |
| `avatar` | URL? | |
| `createdAt` | timestamp | |
| `updatedAt` | timestamp | |
| `lastLoginAt` | timestamp | |

**Relationships:**  
- Has many `UserRole` entries  
- Has zero or one `AgentProfile`  
- Has zero or one `ProfessionalProfile`  
- Has many `PropertyOwnership`  
- Has many `Lead` (as source)  
- Has many `SavedProperty`

---

### 2. UserRole

| Field | Type | Description |
|-------|------|-------------|
| `userId` | UUID | References User |
| `role` | enum | `VISITOR`, `BUYER`, `SELLER`, `OWNER`, `LANDLORD`, `TENANT`, `INVESTOR`, `PROPERTY_MANAGER`, `AGENT`, `PROFESSIONAL`, `AGENCY_ADMIN`, `ADMIN` |

**Note:** Roles are additive. A user can have multiple roles.

---

### 3. AgentProfile

Optional extension for users with `AGENT` role.

| Field | Type | Description |
|-------|------|-------------|
| `userId` | UUID | References User (primary key) |
| `licenseNumber` | string? | |
| `agencyId` | UUID? | References Agency |
| `experienceYears` | integer | |
| `bio` | text | |
| `verificationStatus` | enum | `pending`, `verified`, `rejected` |
| `totalLeads` | integer | |
| `responseRate` | decimal? | % |
| `avgResponseTime` | integer? | minutes |

**Relationships:**  
- Belongs to `Agency` (optional)  
- Has many `Listings`  
- Has many `Lead` (as assignee)

---

### 4. ProfessionalProfile

Optional extension for users with `PROFESSIONAL` role.

| Field | Type | Description |
|-------|------|-------------|
| `userId` | UUID | References User (primary key) |
| `profession` | enum | `lawyer`, `surveyor`, `valuer`, `architect`, `mortgage_advisor` |
| `licenseNumber` | string | |
| `verificationStatus` | enum | `pending`, `verified`, `rejected` |
| `services` | array of strings | e.g., "Title verification" |
| `areasServed` | array of Location references | |
| `bio` | text | |
| `introVideoUrl` | URL? | |
| `totalLeads` | integer | |

**Relationships:**  
- Has many `Lead` (as assignee)

---

### 5. Agency

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `name` | string | |
| `logo` | URL | |
| `locationId` | UUID? | References Location (head office) |
| `verificationStatus` | enum | `pending`, `verified`, `rejected` |
| `trustScore` | integer? | Future |
| `totalListings` | integer | |
| `totalLeads` | integer | |
| `adminUserId` | UUID | User with `AGENCY_ADMIN` role |

**Relationships:**  
- Has many `AgentProfile` members  
- Has many `Listings` (through agents)

---

### 6. Property (Permanent Asset)

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `locationId` | UUID | References Location |
| `propertyType` | enum | `house`, `apartment`, `land`, `commercial`, `industrial` |
| `bedrooms` | integer? | |
| `bathrooms` | integer? | |
| `landSize` | decimal? | acres or sqm |
| `ownershipType` | enum? | `freehold`, `leasehold`, `mailo`, `kibanja` |
| `coordinates` | object? | lat/lng |
| `createdAt` | timestamp | |

**Relationships:**  
- Has many `Listing`  
- Has many `PropertyOwnership`

---

### 7. Listing (Market Offer)

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `propertyId` | UUID | References Property |
| `title` | string | |
| `description` | text | |
| `purpose` | enum | `sale`, `rent` |
| `price` | decimal | UGX |
| `pricePeriod` | enum? | `month`, `one-time` |
| `images` | array of URLs | |
| `videoUrl` | URL? | |
| `agentId` | UUID | References AgentProfile.userId |
| `agencyId` | UUID? | References Agency |
| `featured` | boolean | |
| `status` | enum | `active`, `sold`, `rented`, `inactive`, `expired` |
| `viewCount` | integer | |
| `leadCount` | integer | |
| `publishedAt` | timestamp | |
| `expiresAt` | timestamp | |
| `createdAt` | timestamp | |

**Relationships:**  
- Has many `Lead`  
- Has many `SavedProperty`  
- Has one `PropertyVerification`

---

### 8. PropertyVerification

Historical record of listing verification.

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `listingId` | UUID | References Listing |
| `status` | enum | `pending`, `approved`, `rejected` |
| `verificationLevel` | enum | `basic`, `verified`, `premium` |
| `verifiedBy` | UUID | Admin user ID |
| `notes` | text | |
| `verifiedAt` | timestamp | |
| `expiresAt` | timestamp | |

---

### 9. ProfessionalVerification

Historical record of professional profile verification.

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Primary key |
| `professionalId` | UUID | References ProfessionalProfile.userId |
| `status` | enum | `pending`, `approved`, `rejected` |
| `verifiedBy` | UUID | Admin user ID |
| `notes` | text | |
| `verifiedAt` | timestamp | |
| `expiresAt` | timestamp | |

---

### 10. PropertyOwnership

Links a User (owner) to a Property, with verification.

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | |
| `propertyId` | UUID | |
| `userId` | UUID | Owner |
| `ownershipType` | enum | `freehold`, `leasehold`, `mailo`, `kibanja`, `joint`, `corporate`, `trust` |
| `percentage` | decimal? | For joint |
| `verified` | boolean | |
| `verificationId` | UUID? | References PropertyVerification (if ownership-specific) |
| `startDate` | date | |
| `endDate` | date? | |

---

### 11. Lead

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | |
| `listingId` | UUID? | |
| `professionalId` | UUID? | References ProfessionalProfile.userId |
| `agentId` | UUID | References AgentProfile.userId (receiver) |
| `userId` | UUID? | Source user (if logged in) |
| `userPhone` | string | |
| `type` | enum | `call`, `whatsapp`, `message`, `tour_request` |
| `source` | enum | `direct`, `tiktok`, `facebook`, `whatsapp`, `google`, `referral` |
| `status` | enum | `new`, `contacted`, `converted`, `lost` |
| `notes` | text? | |
| `createdAt` | timestamp | |
| `contactedAt` | timestamp? | |

---

### 12. SavedProperty

| Field | Type |
|-------|------|
| `userId` | UUID |
| `listingId` | UUID |
| `createdAt` | timestamp |

---

### 13. Location (Hierarchical)

| Field | Type |
|-------|------|
| `id` | UUID |
| `name` | string |
| `type` | enum (`country`, `district`, `division`, `parish`, `neighborhood`) |
| `parentId` | UUID? |
| `slug` | string |

---

### 14. TrustScore

Measured reputation for users with agent/professional roles.

| Field | Type |
|-------|------|
| `id` | UUID |
| `userId` | UUID |
| `score` | integer (0–100) |
| `completedTransactions` | integer |
| `verifiedListings` | integer |
| `responseRate` | decimal |
| `responseTime` | decimal (minutes) |
| `updatedAt` | timestamp |

---

### 15. Requirement (Future – Phase 4+)

| Field | Type |
|-------|------|
| `id` | UUID |
| `userId` | UUID |
| `description` | text |
| `videoUrl` | URL? |
| `propertyType` | enum |
| `purpose` | enum (`buy`, `rent`) |
| `locationId` | UUID |
| `budget` | decimal? |
| `status` | enum (`open`, `matched`, `expired`) |
| `createdAt` | timestamp |
| `expiresAt` | timestamp |

---

### 16. Tenancy (Future – Phase 5+)

| Field | Type |
|-------|------|
| `id` | UUID |
| `listingId` | UUID |
| `tenantId` | UUID (User) |
| `landlordId` | UUID (User) |
| `startDate` | date |
| `endDate` | date |
| `rentAmount` | decimal |

---

## Domain Events

| Event | Payload |
|-------|---------|
| `PropertySubmittedForVerification` | `listingId`, `requestedBy` |
| `PropertyVerified` | `listingId`, `verifiedBy`, `verificationLevel` |
| `PropertyRejected` | `listingId`, `reason` |
| `ProfessionalSubmittedForVerification` | `professionalId` |
| `ProfessionalVerified` | `professionalId`, `verifiedBy` |
| `ProfessionalRejected` | `professionalId`, `reason` |
| `LeadCreated` | `leadId`, `listingId` (or `professionalId`), `source` |
| `LeadContacted` | `leadId`, `agentId` |
| `LeadClosed` | `leadId`, `outcome` |
| `TrustScoreUpdated` | `userId`, `oldScore`, `newScore` |
| `ListingShared` | `listingId`, `channel`, `userId` |

---

## MVP Build vs. Future Reserve

| Build for MVP | Reserve (design only, do not implement) |
|---------------|------------------------------------------|
| `User`, `UserRole` | `PropertyOwnership` |
| `AgentProfile`, `ProfessionalProfile` | `Tenancy` |
| `Agency` | `TrustScore` |
| `Property`, `Listing` | `Requirement` |
| `PropertyVerification`, `ProfessionalVerification` | |
| `Lead`, `SavedProperty` | |
| `Location` | |

---

## Phase 0-04 Status

✅ **Architecturally frozen.**  
All adjustments (roles as table, profile separation, verification entities, trust score, domain events) incorporated.  

# Phase 0-04 Final Status

✅ User & Role Architecture Approved

✅ Property / Listing Separation Approved

✅ Agency Model Approved

✅ Professional Model Approved

✅ Verification History Approved

✅ Lead Model Approved

✅ Event-Driven Readiness Approved

✅ Future Requirement Marketplace Reserved

✅ Future Tenancy System Reserved

✅ Creftys Integration Readiness Approved

---

# Authorization

I would formally mark:

```text
PHASE-0-04-DOMAIN-MODEL.md
STATUS: FROZEN
VERSION: v1.0
```

and proceed immediately to:

```text
PHASE-0-05-TRUST-AND-VERIFICATION-MODEL.md
```

because this document will define the core differentiator of OwnIt UG.

The next document should answer:

1. What does "Verified" actually mean?
2. Who verifies?
3. What evidence is required?
4. How many verification levels exist?
5. How are badges displayed?
6. How is trust scored?
7. How can trust be lost?
8. How do users inspect verification evidence?

That model will directly drive:

* Trust Center
* Verification Detail Screen
* Property Badges
* Agent Badges
* Professional Badges
* Agency Badges
* Lead Ranking
* Future TrustScore calculations


Future Architectural Note:

Property verification and listing verification may be separated in later phases.
Current MVP implementation may use PropertyVerification attached to Listing.