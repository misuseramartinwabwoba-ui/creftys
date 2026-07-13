# OwnIt UG – Trust & Verification Model (Phase 0)

## Core Principle

> Trust is not a binary flag. It is a spectrum with evidence, history, and consequences.

Verification is OwnIt UG’s primary product. Everything else (search, listings, dashboards) sits on top of this foundation.

---

## Verification Levels (0–5)

| Level | Name                  | Badge              | Description                                | Visibility                |
| ----- | --------------------- | ------------------ | ------------------------------------------ | ------------------------- |
| 0     | Unverified            | None               | No identity or document checks             | Card, detail page         |
| 1     | Identity Verified     | ✓ Identity         | Phone OTP + government ID                  | Profile, detail page      |
| 2     | Professional Verified | ✓ Professional     | Licence checked (agent, lawyer, surveyor)  | Profile, listing cards    |
| 3     | Property Verified     | ✓ Verified Listing | Ownership & document review                | Listing card, detail page |
| 4     | OwnIt Trusted         | ★ Trusted          | High transaction volume + positive history | Badge + trust score       |
| 5     | OwnIt Premium Trusted | ★★ Premium         | Paid verification + enhanced due diligence | Badge + detailed report   |

Future expansion: Level 6 for institutional partners (banks, developers).

---

## Verification Types

### 1. Property Verification (for a Listing)

| Field             | Description                                         |
| ----------------- | --------------------------------------------------- |
| What is verified  | Ownership, land title, location, physical existence |
| Evidence required | Title deed, survey plan, photos, video (optional)   |
| Who performs      | Admin (Phase 3); automated + third-party (Phase 5+) |
| Turnaround        | 24–72 hours (MVP)                                   |
| Validity          | 12 months, then expires                             |
| Cost (future)     | Free for basic; paid for expedited/premium          |

### Verification Case Workflow

1. Submitted by agent/owner.
2. Documents uploaded.
3. Admin reviews documents.
4. Admin checks location and supporting evidence.
5. Admin approves or rejects with reason.
6. Verification report generated.
7. Listing receives Verified badge.

---

### 2. Professional Verification

Applies to agents, lawyers, surveyors, valuers, and architects.

| Field             | Description                                 |
| ----------------- | ------------------------------------------- |
| What is verified  | Licence, identity, experience claims        |
| Evidence required | Licence, national ID, references (optional) |
| Who performs      | Admin                                       |
| Turnaround        | 24–48 hours                                 |
| Validity          | 12 months                                   |
| Cost              | Free initially                              |

### Workflow

1. Professional registers.
2. Licence and ID submitted.
3. Admin reviews credentials.
4. Verification approved or rejected.
5. Badge displayed on profile.

---

### 3. Agency Verification

| Field             | Description                                       |
| ----------------- | ------------------------------------------------- |
| What is verified  | Company registration, office existence, directors |
| Evidence required | Registration documents, office evidence, IDs      |
| Who performs      | Admin                                             |
| Turnaround        | 48–72 hours                                       |
| Validity          | 24 months                                         |
| Cost              | Future monetisation                               |

---

## Verification Detail Screen

Available from:

* Property Detail
* Agent Detail
* Professional Detail
* Trust Center

### Information Displayed

| Section              | Content                         |
| -------------------- | ------------------------------- |
| Status               | Verification date and expiry    |
| Checks Performed     | List of completed checks        |
| Verified By          | Admin or verification provider  |
| Evidence Summary     | Non-sensitive evidence reviewed |
| Warnings             | Any concerns discovered         |
| Verification History | Previous attempts and outcomes  |
| Report               | Downloadable PDF (future)       |

---

## Trust Score (Future)

### Factors

| Factor                 | Weight |
| ---------------------- | ------ |
| Verification Level     | 30%    |
| Completed Transactions | 25%    |
| Response Rate          | 15%    |
| Response Time          | 10%    |
| Reviews & Ratings      | 10%    |
| Listing Quality        | 5%     |
| Account Age            | 5%     |

### Score Range

0–100

### Badge Thresholds

* 80+ → OwnIt Trusted
* 90+ → OwnIt Premium Trusted

### Trust Can Be Lost Through

* Expired verification
* Fraudulent listings
* Low response rates
* Repeated rejected verifications
* User complaints confirmed by review

---

## Trust Signals in UI

### Listing

* Verified Badge
* Verification Expiry Notice
* Verification Detail Link

### Agent

* Verified Badge
* Verification Date
* Trust Score (future)

### Agency

* Verified Agency Badge

### Professional

* Verified Professional Badge

### Rule

Trust indicators must never be hidden below the fold.

---

## Trust Center

Public educational hub containing:

* Verification level explanations
* Fraud prevention guidance
* Verification process transparency
* Reporting procedures
* Directory of verified professionals
* Frequently asked questions

---

## Escalation & Dispute Process

1. User reports listing or profile.
2. Report enters moderation queue.
3. Admin review initiated.
4. Evidence collected.
5. Decision issued.
6. Verification status updated.
7. User notified.

### Possible Outcomes

* No action required
* Warning issued
* Verification suspended
* Verification revoked
* Account suspended

---

## Future Verification Roadmap

### Phase 4

* Professional verification expansion
* Agency verification
* Reporting workflows

### Phase 5

* Automated trust scoring
* Third-party verification partners
* Registry integrations

### Phase 6+

* Escrow-linked trust signals
* Insurance-backed transactions
* Digital title verification
* Institutional verification levels

---

## MVP Scope (Phase 3)

### Included

* Manual property verification
* Manual agent verification
* Verification badges
* Verification detail screen
* Trust Center
* Admin verification workflows

### Excluded

* Trust score calculations
* Agency verification
* Professional verification beyond agents
* Automated verification
* Public reviews
* Dispute workflows

---

## Strategic Rule

**Trust First → Search Enabled → Social Amplified**

Every feature, screen, workflow, and future phase must reinforce trust before enabling discovery or transaction.

---

## Summary

OwnIt UG is not a listing marketplace.

OwnIt UG is a trust marketplace where:

* Listings can be verified.
* Professionals can be verified.
* Verification evidence is visible.
* Trust is measurable.
* Fraud has consequences.
* Buyers gain confidence before making contact.

Verification is the product.

Everything else is distribution.
