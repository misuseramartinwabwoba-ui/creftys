# OwnIt UG – Video Trust Layer Overview

## Document Information

| Field | Value |
|-------|-------|
| Phase | Phase 2 |
| Document | 01 – Video Trust Layer Overview |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

This document defines the **video trust layer** – how video content (professional introductions, property tours, buyer requirements) builds trust, enables remote verification, and accelerates decision‑making for users, especially diaspora buyers.

Video is not entertainment – it is **trust evidence**.

## Core Principles

1. **Video is verification** – a walkthrough video of a property proves existence and condition better than photos.
2. **Faces build trust** – professional introduction videos humanise agents and lawyers.
3. **Demand visibility** – buyer requirement videos flip the marketplace: properties come to buyers.
4. **Asynchronous first** – recorded videos are more scalable than live tours (live tours come later).
5. **Storage agnostic** – videos are stored on a purpose‑built service (Cloudflare Stream / Mux), not on OwnIt servers.

## Video Types

| Type | Creator | Purpose | Trust Impact | MVP? |
|------|---------|---------|--------------|------|
| Professional Introduction | Agent, lawyer, surveyor | Introduce themselves, credentials, experience | Shows face, builds personal trust | ✅ Phase 2 |
| Property Tour | Agent | Walkthrough of a property (house, land, apartment) | Proves physical existence, shows condition | ✅ Phase 2 |
| Requested Tour | Agent (response) | Custom video answering a buyer’s specific questions | Demonstrates responsiveness and transparency | ✅ Phase 2 |
| Buyer Requirement | Buyer | “I need 3 bedrooms in Kira, budget 250M” | Makes demand visible, attracts relevant agents | ✅ Phase 2 |
| Educational Content | Professional | “How to verify a land title” | Builds authority and trust over time | ⏳ Phase 3 |
| Testimonial | Buyer/Seller | Success story | Social proof | ⏳ Phase 4 |

## User Journeys Involving Video

### Journey A – Diaspora Buyer Requesting a Tour

1. Diaspora buyer finds a property on OwnIt UG.
2. Clicks **Request Video Tour**.
3. Selects what to see (kitchen, bedrooms, compound, access road, neighbourhood).
4. Agent receives notification.
5. Agent records a custom walkthrough (phone or camera).
6. Agent uploads video → buyer receives notification.
7. Buyer watches video, gains confidence, contacts agent.
8. Lead recorded with source "video tour request".

### Journey B – Buyer Posting a Requirement Video

1. Buyer taps **+** button → selects **Record Requirement**.
2. Records video: “Need a 3‑bedroom house in Kira, budget 250M UGX, near a school.”
3. Requirement is published in a feed.
4. Agents/professionals can respond with matching properties.
5. Buyer reviews responses, shortlists, and contacts agents.
6. Lead recorded for each responding agent.

### Journey C – Agent Creating a Professional Introduction

1. Agent logs in to dashboard.
2. Navigates to **Profile** → **Upload Introduction Video**.
3. Records or uploads a short video (30‑60 seconds).
4. Video is reviewed for moderation (automated or manual).
5. Once approved, video appears on agent’s profile page.
6. Trust score increases (video verification signal).

## Video‑Core Service Architecture

```
OwnIt Frontend (React)
       ↓
OwnIt API (BFF)
       ↓
Video‑Core Service
       ↓
Cloudflare Stream / Mux
```

**Responsibilities of Video‑Core:**
- Upload signed URLs (secure direct‑to‑cloud upload)
- Video processing (transcoding, thumbnails)
- Metadata storage (title, description, type, owner, associated property/requirement)
- Moderation queue (flag inappropriate content)
- Streaming URL generation (signed, expiring tokens)
- Video deletion and retention policies

**Why not store videos on OwnIt servers?**
- Large storage and bandwidth costs
- Transcoding is complex
- CDN delivery is critical for mobile users
- Cloudflare Stream / Mux provide APIs for exactly this use case

## Trust Score Integration with Video

| Action | Trust Score Impact |
|--------|-------------------|
| Agent uploads introduction video | +5 points (once) |
| Agent uploads property tour | +1 point per tour (max 20 per year) |
| Agent responds to tour request within 24 hours | +3 points per response |
| Buyer requirement video | No direct score, but boosts engagement |
| Video marked as inappropriate | -10 points, manual review |

## MVP Scope for Phase 2

**Included:**
- Professional introduction videos (upload, display on profile)
- Property video tours (upload, display on property detail)
- Request video tour (request, agent upload, buyer views)
- Buyer requirement videos (upload, display in feed)
- Basic moderation (admin flag/approve)

**Excluded (future):**
- Live video tours (Phase 5)
- Video feed with algorithms (Phase 4)
- Video analytics (watch time, completion rate) – Phase 4
- Automatic transcription / subtitles – Phase 5
- Video comments or social features – Phase 4

## API Endpoints (Planned for Phase 2 API)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/videos/upload-request` | Get signed URL for direct upload |
| POST | `/videos/confirm` | Confirm upload, store metadata |
| GET | `/videos/:id` | Get video metadata + streaming URL |
| POST | `/tour-requests` | Request a video tour on a property |
| GET | `/tour-requests/:id` | View tour request details |
| POST | `/tour-requests/:id/response` | Upload response video |
| GET | `/requirements/:id` | Get requirement with video |
| POST | `/requirements` | Post a requirement (with video) |
| GET | `/feed` | Fetch video feed (future) |

## Technical Constraints

- All videos must be compressed for mobile (max 10 MB for uploads, can be higher after compression).
- Minimum video duration: 5 seconds (avoid empty clips).
- Maximum video duration: 5 minutes for tours, 2 minutes for intros, 1 minute for requirements.
- All videos require moderation before public display (automated + admin queue).
- Thumbnails must be generated automatically.
- Videos must be served over HTTPS with signed URLs (expire after 1 hour).

## Success Metrics for Phase 2

- >50% of agents upload an introduction video within 3 months.
- >30% of listings have a video tour.
- >10% of diaspora buyers use Request Tour.
- Average watch time >30 seconds for tour videos.
- Reduction in fraud reports for listings with video tours.

## Next Documents

- `02-video-profile-spec.md` – detailed spec for professional introduction videos
- `03-video-tour-spec.md` – detailed spec for property video tours
- `04-requirement-video-spec.md` – detailed spec for buyer requirement videos
- `05-video-core-architecture.md` – service design, API contracts, Cloudflare integration

## Approval Status

Draft – awaiting Chief Architect review.
