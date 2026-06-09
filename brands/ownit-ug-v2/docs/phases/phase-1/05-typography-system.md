# OwnIt UG – Typography System

## Purpose

Define the type scale, font family, line heights, weights, and usage rules. Typography must be highly legible on mobile devices and express trust through clarity.

## Font Family

| Role | Font Stack |
|------|------------|
| Primary | `Inter`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `sans-serif` |
| Mono (code, numbers) | `SF Mono`, `Monaco`, `Inconsolata`, `Fira Code`, `monospace` |

## Type Scale (Mobile‑First)

| Style | Font Size | Line Height | Weight | Usage |
|-------|-----------|-------------|--------|-------|
| Display (H1) | 28px | 36px | 700 | Hero headlines, page titles |
| Heading 1 (H2) | 24px | 32px | 600 | Section titles |
| Heading 2 (H3) | 20px | 28px | 600 | Card titles |
| Heading 3 (H4) | 18px | 26px | 500 | Subcard titles |
| Body Large | 18px | 28px | 400 | Long descriptions |
| Body | 16px | 24px | 400 | Standard text |
| Small | 14px | 20px | 400 | Secondary info, metadata |
| Fine Print | 12px | 16px | 400 | Footer, disclaimers, badges |
| Button Label | 16px | 24px | 500 | Buttons |
| Badge Label | 12px | 16px | 600 | Uppercase recommended |

## Font Weights

| Weight | Token | Usage |
|--------|-------|-------|
| 400 | normal | Body, descriptions |
| 500 | medium | Subheadings, button labels |
| 600 | semibold | Card titles, section headings |
| 700 | bold | Hero, trust badge numbers |

## Line Length (Measure)

- Mobile: 60–75 characters per line.
- Desktop: 75–90 characters per line.

## Letter Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `tight` | `-0.02em` | Headings (H1, H2) |
| `normal` | `0` | Body text |
| `wide` | `0.05em` | Badges, uppercase labels |

## Responsive Typography

Use Tailwind responsive prefixes:
```html
<h1 class="text-2xl md:text-3xl lg:text-4xl">Headline</h1>
```

## Accessibility

- Minimum font size: 12px (fine print only).
- Line height: ≥1.4 for body, ≥1.2 for headings.
- Contrast: body text `#0F172A` on `#FFFFFF` passes AAA.

## Implementation

- Tailwind: extend `fontFamily`, `fontSize` with custom line heights.
- Use `rem` (1rem = 16px) for scalability.
- Figma text styles must match exact sizes and line heights.

## Do Not Use

- Underline for emphasis (reserved for links).
- All caps for long text.
- Font sizes below 12px.
- More than 2 typefaces (only Inter + mono).
