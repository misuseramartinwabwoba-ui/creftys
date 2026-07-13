# OwnIt UG – Color System

## Purpose

Define the complete color palette, semantic meanings, contrast requirements, and usage rules. The color system is the most visible expression of trust.

## Primary Palette (Trust & Stability)

| Name | Hex | Usage | Contrast on White |
|------|-----|-------|-------------------|
| Primary 900 | `#0F172A` | Primary text, dark backgrounds | 12.6:1 (pass) |
| Primary 800 | `#1D2E50` | Secondary text, hover | 9.8:1 (pass) |
| Primary 100 | `#E1E4EA` | Borders, light surfaces | decorative |
| Primary 50 | `#EFF1F5` | Background tint | – |

## Accent Palette (Action & Verification)

| Name | Hex | Usage | Contrast on White |
|------|-----|-------|-------------------|
| Accent 500 | `#16A34A` | Verified badge, primary CTA | 4.5:1 (pass) |
| Accent 600 | `#13823B` | Hover states | 5.1:1 (pass) |
| Accent 100 | `#CCEED9` | Success backgrounds | decorative |

## Gold Palette (Premium & Trusted)

| Name | Hex | Usage | Contrast on White |
|------|-----|-------|-------------------|
| Gold 500 | `#D4AF37` | Premium/Trusted badge | 2.4:1 (fail – must use dark text or outline) |

**Rule:** Gold badges must have dark text (`#0F172A`) or a dark outline.

## Neutral Palette

| Name | Hex | Usage | Contrast on White |
|------|-----|-------|-------------------|
| Neutral 0 | `#FFFFFF` | Background | – |
| Neutral 50 | `#F8FAFC` | Surface (cards, modals) | 1.1:1 (decorative) |
| Neutral 200 | `#E2E8F0` | Borders | decorative |
| Neutral 400 | `#94A3B8` | Muted text | 2.8:1 (fail – do not use for body) |
| Neutral 600 | `#475569` | Secondary text | 6.1:1 (pass) |
| Neutral 900 | `#0F172A` | Primary text | 12.6:1 (pass) |

## Trust Status Colors

| Status | Hex | Usage | Contrast Fix |
|--------|-----|-------|--------------|
| Verified | `#16A34A` | Badge, icon | white text (4.5:1) |
| Pending | `#EAB308` | Badge, warning | dark text (`#0F172A`) |
| Expiring | `#F97316` | Warning badge | dark text |
| Expired | `#6B7280` | Grey badge | white text (4.1:1) |
| Rejected | `#EF4444` | Error badge | white text (4.0:1) |
| Premium | `#D4AF37` | Gold badge | dark text + outline |

## Background & Surface Combinations

| Surface | Background | Text | Border |
|---------|------------|------|--------|
| Page | `#FFFFFF` | `#0F172A` | – |
| Card | `#FFFFFF` | `#0F172A` | `#E2E8F0` |
| Modal | `#FFFFFF` | `#0F172A` | `#E2E8F0` |
| Bottom Nav | `#FFFFFF` | `#475569` / `#16A34A` (active) | `#E2E8F0` top |
| Surface (alt) | `#F8FAFC` | `#0F172A` | `#E2E8F0` |
| Verification Detail | `#F8FAFC` | `#0F172A` | `#E2E8F0` |

## Accessibility (WCAG AA)

- Normal text (≥16px): contrast ≥4.5:1 – passes for primary/secondary text.
- Large text (≥18px bold): contrast ≥3:1 – passes.
- UI components: contrast ≥3:1 against adjacent background.
- Trust badges on white: green passes, gold/pending must use dark text.

## Do Not Use

- `#94A3B8` (Neutral 400) for body text.
- Colour alone to convey status – always pair with icon or label.
- Gold without dark outline on white background.

## Implementation

- Tailwind config extends these colors.
- CSS variables optional for theming.
- Figma color styles must match hex values exactly.
