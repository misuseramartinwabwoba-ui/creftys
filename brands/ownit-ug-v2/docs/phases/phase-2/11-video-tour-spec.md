# OwnIt UG – Property Video Tour Specification

## Document Information

| Field | Value |
|-------|-------|
| Phase | Phase 2 |
| Document | 03 – Video Tour Specification |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

This document specifies the requirements for property video tours: walkthroughs that prove a property’s existence, condition, and surroundings. Video tours are the most powerful trust signal for remote buyers, especially diaspora.

## Video Types

| Type | Duration | Purpose | Creator |
|------|----------|---------|---------|
| Standard Tour | 1‑3 minutes | Full walkthrough of property (interior/exterior) | Agent |
| Quick Tour | 30‑60 seconds | Highlight reel (key features) | Agent |
| Exterior Only | 30‑60 seconds | Land boundaries, access road, neighbourhood | Agent |
| Custom Requested Tour | 1‑3 minutes | Response to specific buyer questions | Agent (on request) |

## Content Guidelines

### Required Elements (Standard Tour)

1. **Exterior approach** – street view, access road, gate/fence.
2. **Main entrance** – front door, security.
3. **Living area** – size, light, flooring.
4. **Kitchen** – cabinets, appliances, space.
5. **Bedrooms** – size, closets, windows.
6. **Bathrooms** – fixtures, condition.
7. **Outdoor space** – yard, garden, parking.
8. **Boundaries** (for land) – corners, markers, neighbours.

### Prohibited Content

- Misleading angles that hide defects.
- Excessive background music (distracting).
- False claims ("this is the best property").
- Blurry, shaky, or poorly lit footage.

## Technical Specifications

| Parameter | Requirement |
|-----------|-------------|
| Max duration | 3 minutes (standard), 1 minute (quick) |
| Min duration | 30 seconds |
| Max file size | 100 MB (after compression) |
| Format | MP4, MOV |
| Aspect ratio | 16:9 (landscape) |
| Resolution | ≥ 720p recommended |
| Orientation | Horizontal (vertical videos rejected) |
| Thumbnail | Auto‑generated from first frame (can be custom) |

## Placement in UI

**Property Detail Page (mobile):**
```
┌─────────────────────────┐
│ ▶ Play Video Tour       │ (hero section, above photos)
│ [Thumbnail]             │
├─────────────────────────┤
│ TrustBadge              │
│ Price, Title, Location  │
├─────────────────────────┤
│ Description             │
└─────────────────────────┘
```

**On property cards:**
- Small play icon over image thumb.
- Label "Video Tour" visible.

## Request a Custom Video Tour (Diaspora Flow)

This is one of the most important features for remote buyers.

**Buyer flow:**
1. On property detail page, clicks **Request Video Tour** button.
2. Modal opens with checklist:
   - ☐ Kitchen
   - ☐ Bedrooms
   - ☐ Bathrooms
   - ☐ Compound
   - ☐ Access road
   - ☐ Neighbourhood
   - ☐ Other (text field)
3. Adds optional specific questions (text).
4. Submits request.

**Agent flow:**
1. Receives notification (WhatsApp/email/in‑app).
2. Goes to Dashboard → Tour Requests → [Request ID].
3. Records video answering specific points.
4. Uploads video.
5. Buyer receives notification.

**Request data model:**
```typescript
interface TourRequest {
  id: string;
  propertyId: string;
  agentId: string;
  userId: string;
  requestedAreas: string[]; // kitchen, bedrooms, etc.
  additionalNotes?: string;
  status: "pending" | "in_progress" | "completed" | "expired";
  responseVideoId?: string;
  requestedAt: timestamp;
  respondedAt?: timestamp;
  expiresAt: timestamp; // 7 days
}
```

## Upload Workflow (for agents)

1. Agent navigates to listing → Add Video Tour.
2. Records or selects video file.
3. Uploads via signed URL.
4. Automated moderation checks.
5. Video associated with property.
6. Property card now shows video icon.

## Moderation Rules

**Automated checks:**
- Duration within limits.
- No explicit content.
- Sufficient lighting (brightness check).
- Face detection optional (not required for property tours).

**Manual review triggers:**
- Flagged as misleading.
- Shows different property than listed.
- Contains contact information.

## Trust Score Contribution

- First video tour per property: +3 trust points for agent.
- Additional tours on other properties: +1 point each (max 20 per year).
- Responding to tour request within 24 hours: +3 points per response.
- Tour request expires without response: no penalty (but missed opportunity).

## API Contracts

**Create tour request:**
```http
POST /tour-requests
{
  "propertyId": "uuid",
  "requestedAreas": ["kitchen", "bedrooms"],
  "additionalNotes": "Please show the water pressure in bathroom"
}
```

**Get agents pending requests:**
```http
GET /agents/me/tour-requests?status=pending
```

**Upload response video:**
```http
POST /tour-requests/{requestId}/response
{
  "videoId": "uuid"  // from upload-request first
}
```

## MVP Scope (Phase 2)

**Included:**
- Standard video tours (upload, display).
- Request Video Tour flow (buyer request → agent upload).
- Notifications (WhatsApp/email for new requests).
- Basic moderation.

**Excluded:**
- Quick tours / exterior only (Phase 3).
- Live video tours (Phase 5).
- Video tour analytics (Phase 4).
- Thumbnail customisation (auto only).

## Success Metrics

- % of listings with video tour > 30%.
- Average tour request response time < 6 hours.
- Completion rate of requested tours > 70%.
- Increase in lead conversion for listings with video tours (comparison).

## Related Documents

- `01-video-trust-overview.md`
- `02-video-profile-spec.md`
- `04-requirement-video-spec.md`
- `05-video-core-architecture.md`

## Approval Status

Draft – awaiting Chief Architect review.
