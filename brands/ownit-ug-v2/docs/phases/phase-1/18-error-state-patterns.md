# Error State Patterns (Phase 1)

## Purpose
Handle errors gracefully and guide recovery.

## Types

| Error | User message | Recovery |
|-------|--------------|----------|
| Network failure | "Connection lost. Retry?" | Retry button |
| Server error (500) | "Something went wrong. Try again later." | Retry button with exponential backoff |
| Not found (404) | "Property not found." | Back to search |
| Upload failed | "Video upload failed." | Retry, smaller file suggestion |

## Rules

- Never show raw stack traces.
- Offer a clear next step.
- Log errors silently for debugging.
