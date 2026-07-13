# OwnIt UG – Buyer Requirement Video Specification

## Document Information

| Field | Value |
|-------|-------|
| Phase | Phase 2 |
| Document | 04 – Requirement Video Specification |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

This document specifies the requirements for buyer requirement videos – short videos where buyers describe what they are looking for in a property. This flips the marketplace: instead of only properties finding buyers, buyers can broadcast their needs and receive relevant listings from agents.

## Core Concept

Traditional real estate marketplace:
```
Property → Search → Buyer
```

OwnIt UG adds:
```
Buyer Requirement Video → Agent Response → Property Match
```

This is especially powerful for:
- Specific needs (e.g., “3 bedrooms in Kira near a school”).
- Diaspora buyers who cannot easily browse.
- Investors who know what they want.

## Video Requirements

| Parameter | Requirement |
|-----------|-------------|
| Duration | 15‑60 seconds |
| Max file size | 30 MB |
| Format | MP4, MOV |
| Aspect ratio | 16:9 or 9:16 (both allowed) |
| Resolution | ≥ 720p recommended |
| Audio | Clear, no background music |

## Content Guidelines

**Suggested script (buyer can follow or improvise):**
1. “I am looking for [property type] in [location].”
2. “My budget is [amount].”
3. “Must have: [bedrooms, parking, etc.].”
4. “Nice to have: [school nearby, garden, etc.].”
5. “I plan to [buy/rent/invest].”

**Example:**
“I am looking for a 3‑bedroom house in Kira, budget 250M UGX. Must have parking for two cars and a small compound. Nice to have a school within walking distance. I plan to buy.”

**Prohibited content:**
- Contact information (phone/email/WhatsApp).
- Personal financial details (bank account, salary).
- Solicitation of services.
- Inappropriate language.

## Data Model

```typescript
interface Requirement {
  id: string;
  userId: string;
  videoId: string;            // URL or reference to video service
  textDescription: string;    // auto‑generated from speech or manual entry
  propertyType: "house" | "apartment" | "land" | "commercial" | "industrial";
  purpose: "buy" | "rent" | "invest";
  location: string;           // district, parish, or free text
  budgetMin?: number;
  budgetMax?: number;
  bedrooms?: number;
  bathrooms?: number;
  landSize?: number;          // in acres or square metres
  mustHave: string[];         // e.g., ["parking", "fenced"]
  niceToHave: string[];       // e.g., ["school nearby"]
  status: "active" | "matched" | "expired";
  expiresAt: timestamp;       // 30 days
  createdAt: timestamp;
}
```

## Placement in UI

**Mobile navigation (future – Phase 4):**
```
Bottom tabs: Home | Search | + | Saved | Profile
                     ↓
              "Record Requirement" (among other actions)
```

**Requirement feed (Phase 4):**
- Vertical scroll of requirement videos (TikTok‑style).
- Each card shows buyer’s video, budget, location, property type.
- Agents can tap “Respond” to send matching property.

**For MVP (Phase 2, simpler):**
- Requirements are listed in a simple grid view (no feed algorithm).
- Agents see requirements in their dashboard.
- No infinite scroll – paginated list.

## Agent Response Flow

1. Agent browses requirements (filter by location, property type, budget).
2. Agent taps **Respond**.
3. Agent selects one of their own properties (must be active listing).
4. System sends notification to buyer (WhatsApp/email/in‑app).
5. Buyer can view the suggested property and contact agent.
6. Lead is recorded for both the requirement and the property.

**Response data model:**
```typescript
interface RequirementResponse {
  id: string;
  requirementId: string;
  agentId: string;
  propertyId: string;
  message?: string;          // optional personal note from agent
  createdAt: timestamp;
}
```

## Upload Workflow (Buyer)

1. Buyer taps **+** → **Record Requirement**.
2. Records video (or uploads existing).
3. Optionally adds text description (or auto‑generated from speech recognition – future).
4. Fills form: property type, purpose, location, budget, must‑have, nice‑to‑have.
5. Submits → video uploaded to Cloudflare Stream / Mux.
6. Requirement enters moderation queue.
7. Once approved, appears in requirement list.

## Moderation

**Automated checks:**
- Duration between 15‑60 seconds.
- No explicit content.
- No contact information (phone number detection).

**Manual review triggers:**
- Flagged by automated system.
- Reported by user.
- Contains suspicious claims (scam detection).

## Trust & Reputation Impact

| Action | Impact on Buyer | Impact on Agent |
|--------|----------------|-----------------|
| Post a requirement | +5 points (verifies active intent) | – |
| Respond with a property | – | +2 points per response |
| Buyer responds to agent’s offer | +5 points | +5 points |
| Response leads to contact | – | +10 points |
| Requirement expires unmatched | None | – |

## API Contracts

**Create requirement:**
```http
POST /requirements
Content-Type: multipart/form-data

video: [file]
propertyType: house
purpose: buy
location: "Kira, Wakiso"
budgetMin: 200000000
budgetMax: 250000000
bedrooms: 3
mustHave: ["parking", "fenced"]
```

**Get requirements (for agents):**
```http
GET /requirements?status=active&location=Kira&propertyType=house&limit=20
```

**Respond to requirement:**
```http
POST /requirements/{requirementId}/responses
{
  "propertyId": "uuid",
  "message": "I have a 3-bedroom house in Kira that matches your needs."
}
```

**Get responses for a buyer:**
```http
GET /users/me/requirement-responses
```

## MVP Scope (Phase 2)

**Included:**
- Requirement video upload (buyer).
- Basic form (property type, location, budget, bedrooms).
- Moderation queue.
- List of requirements (agents can view).
- Agent response (select property from their listings).
- Notification to buyer.

**Excluded (Phase 3+):**
- TikTok‑style requirement feed.
- Speech‑to‑text for auto‑description.
- Requirement discovery algorithms.
- Buyer rating of responses.
- Matching engine (agents manually browse).

## Success Metrics

- Number of requirement videos posted per week.
- Average time to first response (< 24 hours).
- Percentage of requirements that receive at least one response (> 60%).
- Percentage of requirements that lead to a contact (> 20%).
- Agent satisfaction with requirement quality (survey).

## Related Documents

- `01-video-trust-overview.md`
- `02-video-profile-spec.md`
- `03-video-tour-spec.md`
- `05-video-core-architecture.md`

## Approval Status

Draft – awaiting Chief Architect review.
