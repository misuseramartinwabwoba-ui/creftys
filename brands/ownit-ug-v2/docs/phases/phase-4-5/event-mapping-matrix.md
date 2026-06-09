# Event Mapping Matrix (OwnIt → Creftys)

| OwnIt action | Event emitted | Subscribing Creftys core |
|--------------|---------------|--------------------------|
| User registers | `UserRegistered` | Identity Core |
| Agent posts property | `PropertyCreated` | Property Core, Verification Engine |
| User clicks WhatsApp | `LeadGenerated` | Lead Routing Engine |
| Admin approves verification | `PropertyVerified` | Trust Engine, Search |
| Professional uploads video | `VideoUploaded` | Media Core, Trust Engine |

## Direction

- OwnIt **emits** events for actions that affect other cores.
- OwnIt **subscribes** to events from cores to update its read models.