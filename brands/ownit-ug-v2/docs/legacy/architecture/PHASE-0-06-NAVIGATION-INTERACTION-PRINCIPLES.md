# OwnIt UG – Navigation & Interaction Principles (Phase 0)

## Core Philosophy

Navigation and interaction must reflect the:

**Trust First → Search Enabled → Social Amplified**

hierarchy.

Every tap, swipe, and scroll should answer:

> "Can I trust this?" before "How do I contact this?"

---

## Mobile-First Rules

### 1. Thumb Zone Priority

Primary actions must remain within comfortable thumb reach.

Priority actions:

* Search
* Save
* Share
* WhatsApp
* Call

Secondary actions:

* Filters
* Report Listing
* Verification Details
* Advanced Options

---

### 2. Bottom Navigation (MVP – Phase 3)

Four fixed tabs:

```text
🏠 Home   🔍 Search   ❤️ Saved   👤 Profile
```

Rules:

* Always visible.
* Never hidden behind hamburger menus.
* Current tab clearly highlighted.
* Maximum of 4 tabs during MVP.

Future additions:

```text
🏠 Home   🔍 Search   ➕   ❤️ Saved   👤 Profile
```

The center "+" action is reserved for:

* Post Listing
* Record Requirement
* Upload Video
* Request Tour

---

### 3. Search Is Always One Tap Away

Users must never be more than one interaction away from search.

Implementation:

* Home hero search bar.
* Persistent search access from Search tab.
* Search shortcut on empty states.

---

### 4. Save Before Sign-Up

Users may save properties before authentication.

Flow:

1. User taps Save.
2. Property stored locally.
3. User continues browsing.
4. Login requested only when synchronization is needed.

Reason:

Trust is built before registration.

---

## Trust Visibility Rules

### 1. Verification Above the Fold

Verification status must be visible without scrolling.

Examples:

Property Card:

```text
[✓ Verified]
3 Bedroom House
Kira, Wakiso
250M UGX
```

Property Detail:

```text
✓ Verified Property
Verified 14 May 2026
View Verification Details →
```

---

### 2. Agent Identity Visible

Agent profile must display:

* Name
* Photo
* Verification status
* Agency affiliation
* Contact options

No anonymous listings.

---

### 3. Trust Before Contact

Order of presentation:

```text
Verification
↓
Property Information
↓
Agent Information
↓
Contact Actions
```

Never:

```text
Contact Actions
↓
Verification
```

---

## Property Card Principles

Every property card should contain:

### Required

* Thumbnail image
* Price
* Property type
* Location
* Verification badge
* Save button

### Optional

* Bedrooms
* Bathrooms
* Area
* Featured status

### Never Include

* Long descriptions
* Excessive badges
* More than two CTA buttons

---

## Property Detail Principles

### Information Hierarchy

1. Images
2. Verification
3. Price
4. Key Facts
5. Description
6. Agent
7. Contact Actions

---

### Sticky Contact Bar

On mobile:

```text
📞 Call | WhatsApp | ❤️ Save
```

Always accessible while scrolling.

---

## Sharing Principles

Sharing is a primary workflow.

Every property should support:

### WhatsApp Share

Primary sharing method.

### Copy Link

Secondary sharing method.

### PDF Brochure

Future feature.

### Family Decision Support

Users should be encouraged to:

* Share with spouse
* Share with relatives
* Share with business partners

Because property decisions are rarely individual.

---

## Location Navigation Principles

Location hierarchy:

```text
District
  → Division
    → Parish
      → Neighborhood
```

Users should always know where they are.

Example:

```text
Uganda
→ Wakiso
→ Kira Division
→ Kira Parish
→ Bulindo
```

Breadcrumbs required.

---

## Empty State Principles

Every empty state should guide action.

Example:

"No saved properties yet."

Actions:

* Browse Properties
* Search Nearby Areas

Never leave users stranded.

---

## Error Handling Principles

### Verification Error

Show:

```text
Verification currently unavailable.
Please try again later.
```

Never expose system errors.

### Search Error

Show:

```text
No matching properties found.
Try expanding your search area.
```

Offer alternatives.

---

## Accessibility Principles

Minimum touch target:

* 44px × 44px

Text:

* High contrast
* Readable outdoors
* Minimum body size 16px

Images:

* Lazy loaded
* Optimized for mobile networks

---

## Performance Rules

Target:

* First screen visible under 2 seconds on 4G.
* Property cards load progressively.
* Images lazy loaded.
* Search results paginated.

Perceived speed is trust.

---

## Future Interaction Principles

### Requirement Flow

Buyer records:

```text
"I need a 3-bedroom house in Kira under 250M."
```

Brokers respond.

---

### Social Feed

Video-first discovery.

Content types:

* Property tours
* Educational content
* Requirement videos
* Testimonials

Social discovery must always feed back into the trust layer.

---

## Strategic Rule

Every interaction must strengthen one of:

1. Trust
2. Discovery
3. Transaction

If a feature does not improve at least one of these, it should not be built.
