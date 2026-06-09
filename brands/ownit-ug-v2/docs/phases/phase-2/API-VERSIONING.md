# API Versioning Strategy

## Approach

- URL path versioning: `/v1/properties`
- Major version increment only for breaking changes.
- Deprecated versions supported for 6 months.

## Version History

| Version | Status | Sunset date |
|---------|--------|-------------|
| v1 | Current | TBD |
| v2 | Future | – |

## Backward Compatibility

- Add fields, never remove.
- Use optional fields for new features.
- Document changes in changelog.
