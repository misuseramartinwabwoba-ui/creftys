# OwnIt UG – Information Architecture (Phase 0)

## Core Navigation Philosophy

Most real‑estate portals are: **Search First**.

OwnIt UG is: **Trust First → Search Enabled → Social Amplified**.

Every major screen must answer: *“Can I trust this?”* before *“Can I contact this?”*

---

## Screen Inventory by Access Level

### Public Screens (no login required)

| Screen | Purpose | Entry Points | Supports Journey |
|--------|---------|--------------|------------------|
| **Home** | Discovery: search bar, featured listings, trending locations, top agents, diaspora CTA | Direct URL, logo tap | 1,2,3,4,8 |
| **Search** | Advanced search with filters (buy/rent, price, location, bedrooms, verified only) | Home search bar, bottom nav (Search) | 1,2,3,4,8 |
| **Search Results** | List/grid of properties with verification badges | From Search | 1,2,3,4,8 |
| **Property Detail (Consumer View)** | Full property: images, price, description, agent profile, verification status, share, call, WhatsApp | From Search Results, direct link (social) | 1,2,3,4,8 |
| **Property Intelligence (Future View)** | Price history, market signals, nearby development, comparables, demand score | From Property Detail (tab) | 4 |
| **Verification Detail** | Verification report: verified by, date, documents checked, ownership checks, warnings, history | From Property Detail, Agent Detail, Trust Center | 8 |
| **Professional Directory** | Find lawyers, surveyors, valuers, architects – filter by location, verification status, services | Footer, Diaspora Landing, Trust Center | 6 |
| **Professional Detail** | Lawyer/surveyor/valuer/architect profile: bio, verification status, services, contact, content | From Professional Directory, Property Detail | 6 |
| **Agent Detail** | Agent profile: verification badge, listings, lead contact, trust score, content | From Property Detail, search | 5 |
| **Agency Detail** | Agency profile: verification badge, team members, listings, analytics summary | From Agent Detail, search | 7 |
| **Location Hierarchy** | District → Division → Parish → Neighborhood. Shows properties at each level, market insights | From Search filters, Explore Locations on Home | 2,4 |
| **Trust Center** | Explanation of verification process, how to spot fraud, verified badges | Footer, Property Detail (tooltip) | 8 |
| **Diaspora Landing** | Specialised page: video tours, lawyer directory, remote verification guides | Home diaspora CTA, footer | 3 |
| **About / Contact** | Company info, support | Footer | – |
| **Login / Register** | Phone OTP authentication | Header, when accessing saved/restricted areas | All |

### Authenticated User Screens (buyer/investor, after login)

| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| **Profile (User)** | View/edit personal info, saved properties, saved searches, notification preferences | Bottom nav (Profile) |
| **Saved Properties** | List of saved properties, remove, share, compare | Profile → Saved |
| **Saved Searches** (future) | Saved search queries with alerts | Profile → Saved Searches |
| **My Leads** (buyer) | History of inquiries (calls/WhatsApp) with property and agent | Profile → My Leads |
| **Notifications** | In-app/email/WhatsApp notification settings | Profile → Notifications |

### Professional Screens (agents, lawyers, surveyors, valuers, architects)

| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| **Professional Dashboard** | Overview: listings, leads, trust score, verification status, content metrics | After login (role redirect) |
| **My Listings** | CRUD for properties, submit for verification, view status | Dashboard → Listings |
| **Listing Form** | Create/edit property: upload images, price, location, description, amenities | My Listings → Add/Edit |
| **Leads Inbox** | List of incoming leads with source attribution, property, buyer contact, status | Dashboard → Leads |
| **Lead Detail** | View lead, mark contacted, add notes, update status | Leads Inbox → Lead |
| **Verification Status** | Track verification requests for listings and professional profile | Dashboard → Verification |
| **Content Manager** (future) | Upload educational videos, articles, testimonials | Dashboard → Content |
| **Trust Score** (future) | View score breakdown, improvement tips | Dashboard → Trust Score |
| **Professional Profile Edit** | Edit bio, services, areas served, upload intro video | Dashboard → Profile |

### Agency Screens (agency owners)

| Screen | Purpose | Entry Points |
|--------|---------|--------------|
| **Agency Dashboard** | Overview: team members, aggregated leads, listings, trust score | After login (agency role) |
| **Team Management** | Invite/manage agents under agency, assign permissions | Dashboard → Team |
| **Agency Leads** | All leads for agency properties and agents, with routing | Dashboard → Leads |
| **Agency Profile Edit** | Edit agency name, logo, location, verification documents | Dashboard → Profile |
| **Agency Verification** | Submit agency documents for verification, view status | Dashboard → Verification |

### Admin Screens

| Screen | Purpose |
|--------|---------|
| **Admin Dashboard** | Overview: pending verifications, reported listings, user stats |
| **Verification Queue** | List of pending property and professional verifications, approve/reject with reason |
| **Listing Moderation** | Report/flag listings, hide/delete, review disputes |
| **Professional Moderation** | Verify licences, approve professional profiles |
| **Agency Moderation** | Verify agency documents, approve agency profiles |
| **Trust Center Editor** | Update static content (how verification works, fraud tips) |
| **Analytics** (future) | Platform usage, lead sources, verification metrics |

---

## Future Screens (Phase 4+)

| Screen | Purpose |
|--------|---------|
| **/new-requirement** | Form to record buyer requirement (text/video) |
| **/requirements/:id** | View requirement, broker responses |
| **/feed** | Social discovery feed (property reels, educational content, requirements) |
| **/video/:id** | Single video view (part of feed) |

These are reserved in the architecture but not built in MVP.

---

## Navigation Map (MVP – Phase 3)

Bottom navigation (mobile):

- **Saved** works offline (localStorage), syncs after login.
- **Profile** includes link to Dashboard for professionals.

---

## Key Relationships

- **Property Detail** → links to Agent Detail, Verification Detail, Professional Detail (if attached)
- **Agent Detail** → links to Agency Detail
- **Verification Detail** → accessible from Property Detail, Agent Detail, Trust Center
- **Professional Directory** → links to Professional Detail
- **Location Hierarchy** → nested navigation (District → Division → Parish → Neighborhood)
- **Trust Journey** entry point: any property page (check verification badges) + Trust Center

---

## Strategic Rule

**Trust First, Search Enabled, Social Amplified**

Every screen is audited against this rule before development.