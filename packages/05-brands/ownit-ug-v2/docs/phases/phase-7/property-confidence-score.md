# Property Confidence Score

## Purpose
Quantify how confident we are that a property’s location is accurate.

## Formula
Confidence Score = (GPS Match * 0.40) + (Boundary Match * 0.30) + (Address Match * 0.20) + (Manual Verification * 0.10)

## Components

| Component | Description | Max points |
|-----------|-------------|------------|
| GPS Match | Coordinates within 10m of claimed location | 40 |
| Boundary Match | Property boundaries match cadastral data (CPOL) | 30 |
| Address Match | Street/parish name matches known address | 20 |
| Manual Verification | Admin checked location manually | 10 |

## Score Levels

- 90‑100 → High confidence
- 70‑89 → Medium confidence
- 50‑69 → Low confidence
- <50 → Very low (likely inaccurate)

## Usage

- Feeds into TrustScore (adds bonus for high confidence).
- Shown on verification detail screen.
- May influence search ranking (future).
