# OwnIt UG – Video Core Service Architecture

## Document Information

| Field | Value |
|-------|-------|
| Phase | Phase 2 |
| Document | 05 – Video Core Architecture |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

This document defines the architecture of the Video Core service – a dedicated backend service that handles video uploads, processing, storage, streaming, and moderation for all video types in OwnIt UG.

Video Core is not a standalone product; it is an internal service consumed by the OwnIt API.

## Why a Separate Video Core?

- Video handling is complex (transcoding, CDN, signed URLs, moderation).
- Owning video logic in a dedicated service isolates complexity.
- The OwnIt API remains focused on business logic (properties, leads, users).
- Video Core can be reused by other Creftys brands (Assurica, etc.).

## High‑Level Architecture

```
OwnIt Frontend (React)
       │
       ▼
OwnIt API (BFF)
       │
       ▼
Video Core Service (Node.js/Go)
       │
       ▼
Cloudflare Stream / Mux
```

## Video Core Responsibilities

| Responsibility | Description |
|----------------|-------------|
| Upload URL generation | Create time‑limited signed URLs for direct‑to‑cloud uploads |
| Video metadata storage | Store title, description, type, associated entity ID, uploader ID |
| Transcoding trigger | Tell Cloudflare/Mux to process the video |
| Moderation queue | Integrate with automated and manual moderation |
| Streaming URL signing | Generate expiring signed URLs for secure playback |
| Deletion & retention | Delete videos when associated entity is removed or after expiry |
| Analytics (future) | Track views, watch time, completion rates |

## Video Types Supported

| Type | Entity Association | Retention |
|------|-------------------|------------|
| `professional_intro` | Professional (agent, lawyer, etc.) | Until professional deletes or account removed |
| `property_tour` | Property listing | Until property listing is deactivated |
| `tour_response` | Tour request | 30 days after request completion |
| `buyer_requirement` | Requirement | Until requirement expires (30 days) |

## Data Models (Video Core)

```typescript
// Video metadata
interface Video {
  id: string;
  type: VideoType;
  entityId: string;               // professionalId, listingId, requirementId, etc.
  uploaderId: string;             // userId of uploader
  status: "pending" | "processing" | "ready" | "failed" | "deleted";
  moderationStatus: "pending" | "approved" | "rejected" | "flagged";
  durationSeconds: number;
  sizeBytes: number;
  format: string;                 // "mp4", "mov"
  thumbnailUrl: string;           // auto‑generated
  streamingUrl?: string;          // signed, expires
  createdAt: timestamp;
  updatedAt: timestamp;
  expiresAt?: timestamp;
}

// Upload request
interface UploadRequest {
  videoId: string;
  uploadUrl: string;
  expiresAt: timestamp;
}
```

## API Contracts (Video Core)

These endpoints are internal, called by OwnIt API (not directly by frontend).

**Request upload URL:**
```http
POST /videos/upload-request
Authorization: Bearer {service_token}
{
  "type": "professional_intro",
  "entityId": "prof_123",
  "uploaderId": "user_456",
  "contentType": "video/mp4",
  "fileSize": 5242880
}
→ 201 { "videoId": "vid_789", "uploadUrl": "https://...", "expiresIn": 3600 }
```

**Confirm upload:**
```http
POST /videos/confirm
{ "videoId": "vid_789" }
→ 200 { "status": "processing" }
```

**Get video for playback:**
```http
GET /videos/{videoId}/stream
Authorization: Bearer {service_token}
→ 200 { "streamingUrl": "https://...?token=...", "expiresIn": 3600 }
```

**Get moderation queue (for admin):**
```http
GET /videos/moderation?status=pending
```

**Update moderation status:**
```http
PATCH /videos/{videoId}/moderation
{ "status": "approved", "reason": "content ok" }
```

## Integration with Cloudflare Stream (Recommended)

Cloudflare Stream is the recommended provider for MVP because:
- Simple API for uploads, playback, and signed URLs.
- No transcoding complexity (handled automatically).
- Built‑in CDN for fast delivery in Uganda and diaspora.
- AI moderation (NSFW detection) available.
- Lower cost for low‑volume start.

**Alternatives:** Mux (more advanced analytics), AWS Elemental MediaConvert (more control).

**Cloudflare Stream API flow:**
1. Video Core requests a direct upload URL from Cloudflare Stream API.
2. Returns URL to frontend via OwnIt API.
3. Frontend uploads directly to Cloudflare.
4. Video Core polls Cloudflare for processing status (webhook preferred).
5. On success, Cloudflare provides `uid`, `thumbnail`, `duration`, `playback` (HLS).
6. Video Core stores metadata and generates signed playback URLs (via Stream API).

## Moderation Pipeline

```
Upload → Auto‑moderation (NSFW, duration, format)
           ↓
    Pass → Ready (approved)
    Flag → Admin queue
           ↓
    Admin reviews → Approve / Reject
```

**Auto‑moderation rules (phase 2):**
- Minimum duration (15 seconds for requirement, 30 for tours).
- Maximum duration (as per type).
- NSFW detection (Cloudflare Stream AI).
- Contact information detection (phone/email regex).

**Admin actions:**
- Approve: video becomes visible.
- Reject: video hidden, user notified with reason.
- Flag for review: user can appeal.

## Security & Privacy

- All playback URLs must be signed and expire (e.g., 1 hour).
- Signed URLs are generated per request, not stored permanently.
- Videos are not downloadable directly (Cloudflare Stream prevents hotlinking).
- Uploads require authentication (via OwnIt API, then service token).
- Retention policy: delete videos associated with deleted entities after 30 days.

## Performance Considerations

- Expect video file sizes up to 100 MB for tours.
- Upload timeout: 5 minutes (large files).
- Transcoding time: 1‑5 minutes (user notified when ready).
- Caching: Use CDN (Cloudflare) for all playback.

## MVP Scope (Phase 2)

**Included:**
- Direct upload to Cloudflare Stream (signed URLs).
- Basic metadata storage (PostgreSQL in Video Core).
- Simple moderation (admin queue).
- Signed playback URLs (1 hour expiry).
- Webhook support for processing status.

**Excluded (Phase 3+):**
- Video analytics (views, watch time).
- Advanced AI moderation (face detection, custom models).
- Transcript generation for requirements (speech‑to‑text).
- Multiple video renditions (adaptive bitrate handled by Stream).

## Deployment & Scalability

- Video Core can be deployed as a separate Node.js service on Fly.io, Render, or Cloudflare Workers.
- Database: PostgreSQL (shared or dedicated).
- Scaling: Stateless, can scale horizontally.
- Monitoring: Log upload failures, moderation queue size, processing latency.

## Cost Estimation (Cloudflare Stream)

(Based on typical usage for Phase 2):
- Storage: $5 per 1000 minutes stored per month.
- Delivery: $1 per 1000 minutes viewed.
- Upload & processing: included.
- Approximate monthly cost for 1000 videos (avg 2 min) + 10,000 views: ~$20‑30.

## Related Documents

- `01-video-trust-overview.md`
- `02-video-profile-spec.md`
- `03-video-tour-spec.md`
- `04-requirement-video-spec.md`

## Approval Status

Draft – awaiting Chief Architect review.
