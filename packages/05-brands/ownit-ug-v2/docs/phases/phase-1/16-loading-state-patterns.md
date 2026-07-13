# Loading State Patterns (Phase 1)

## Purpose
Define consistent loading states to reduce perceived latency.

## Patterns

| Component | Loading State |
|-----------|---------------|
| Property card | Skeleton image + placeholder text |
| Search results | 6 skeleton cards |
| Property detail | Skeleton hero image + text blocks |
| Agent profile | Skeleton avatar + bio lines |

## Implementation

Use `Skeleton` component from design system. Never show blank white screens.
