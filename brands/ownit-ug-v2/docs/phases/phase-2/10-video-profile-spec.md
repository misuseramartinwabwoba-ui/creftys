# OwnIt UG – Professional Video Profile Specification

## Document Information

| Field | Value |
|-------|-------|
| Phase | Phase 2 |
| Document | 02 – Video Profile Specification |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

This document specifies the requirements for professional introduction videos: agents, lawyers, surveyors, valuers, architects, and other verified professionals.

Video profiles transform a professional from "phone number" to "trusted person".

## Video Types

| Type | Duration | Purpose | Trust Weight |
|------|----------|---------|--------------|
| Introduction (standard) | 30‑60 seconds | Introduce yourself, credentials, areas served | +5 trust points |
| Introduction (premium) | 60‑90 seconds | Detailed background, client testimonials | +10 trust points (paid) |
| Service explanation (optional) | 30‑45 seconds | Explain specific service (e.g., title verification) | +2 trust points each |

## Content Guidelines

### Required Elements (Introduction Video)

1. **Greeting** – “Hello, I’m [Name].”
2. **Profession** – “I am a licensed [agent/lawyer/surveyor].”
3. **Credentials** – “I have [X] years of experience in [area].”
4. **Areas served** – “I work in [districts/parishes].”
5. **Trust statement** – “I believe in transparency and verified transactions.”
6. **Call to action** – “Contact me for [service].”

### Prohibited Content

- False claims about credentials.
- Promises of guaranteed returns (fraud risk).
- Disparaging other professionals.
- Contact information (phone/WhatsApp) – handled by platform.
- Sensitive personal information.

## Technical Specifications

| Parameter | Requirement |
|-----------|-------------|
| Max duration | 90 seconds |
| Min duration | 15 seconds |
| Max file size | 50 MB (after compression) |
| Format | MP4, MOV |
| Aspect ratio | 16:9 (landscape) |
| Resolution | ≥ 720p recommended |
| Orientation | Horizontal only (no vertical) |
| Audio | Clear, no background music |
| Thumbnail | Automatically generated from middle frame |

## Placement in UI

**Agent Profile Page (mobile)**
```
┌─────────────────────────┐
│ Agent Avatar (large)    │
│ Agent Name              │
│ TrustBadge              │
├─────────────────────────┤
│ ▶ Introduction Video    │
│ (30‑60 sec)             │
├─────────────────────────┤
│ About / Bio             │
│ Years of experience     │
│ Areas served            │
├─────────────────────────┤
│ Listings (properties)   │
└─────────────────────────┘
```

**On property cards (small thumbnail):**
- Small play button overlay on agent avatar.
- Tapping opens video modal (not full screen navigation).

## Upload Workflow

1. Professional goes to Dashboard → Profile → Upload Video.
2. Records or selects existing video file.
3. Video is uploaded via signed URL to Cloudflare Stream / Mux.
4. Automated moderation checks for content and quality.
5. Admin may review if automated flags are triggered.
6. Upon approval, video becomes visible on profile.
7. Professional can delete or replace video (replaces old, resets score).

## Moderation Rules

**Automated checks:**
- Duration between 15‑90 seconds.
- No explicit content (NSFW detection).
- Minimum audio level (not silent).
- Face detection (preferred but not enforced).

**Manual review triggers:**
- Flagged by automated system.
- Reported by user.
- Contains contact information (phone, email, WhatsApp).
- Claims not matching verified credentials.

## Trust Score Contribution

- First introduction video: +5 trust points (one time).
- Replacement video: no additional points (prevents abuse).
- Premium introduction (+10 points) requires payment (future Phase 4).
- Video flagged and removed: -10 points, account review.

## API Contracts

**Request upload URL:**
```http
POST /videos/upload-request
Content-Type: application/json

{
  "type": "professional_intro",
  "professionalId": "uuid",
  "contentType": "video/mp4",
  "fileSize": 12345678
}
```

**Response:**
```json
{
  "uploadUrl": "https://...",
  "videoId": "uuid",
  "expiresIn": 3600
}
```

**Confirm upload:**
```http
POST /videos/confirm
{
  "videoId": "uuid",
  "type": "professional_intro"
}
```

**Get video (for playback):**
```http
GET /videos/{videoId}?token=signed
```

## Moderation Status Workflow

```
UPLOADED → PROCESSING → MODERATION_QUEUE
                ↓
         APPROVED / REJECTED / FLAGGED
```

If rejected, professional receives reason and can re‑upload.

## MVP Scope (Phase 2)

**Included:**
- Introduction video (standard, 30‑60 sec).
- Upload via signed URL.
- Basic automated moderation.
- Admin queue for manual review.
- Display on agent profile page.
- Trust score increase on approval.

**Excluded:**
- Premium introduction (Phase 4).
- Service explanation videos (Phase 3).
- Video analytics (Phase 4).
- Multiple videos per professional (one intro video only).

## Success Metrics

- % of active professionals with introduction video > 50%.
- Average watch time > 40 seconds.
- Increase in contact rate for professionals with video (comparison).
- Video moderation turnaround time < 24 hours.

## Related Documents

- `01-video-trust-overview.md` – overall video trust layer architecture
- `03-video-tour-spec.md` – property tour videos
- `04-requirement-video-spec.md` – buyer requirement videos
- `05-video-core-architecture.md` – service design and Cloudflare integration

## Approval Status

Draft – awaiting Chief Architect review.
