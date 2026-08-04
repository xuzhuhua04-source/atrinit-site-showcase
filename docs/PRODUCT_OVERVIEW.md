# Product Overview

SIG9 observes website runtime behavior and organizes the resulting evidence into scan results that both technical and non-technical readers can inspect.

## Product Layers

1. **Facts** retain observable events and snapshots without assigning business meaning.
2. **Runtime domains** group related facts into stable areas such as DOM, layout, scripts, and network activity.
3. **Intelligence** derives pressure, rhythm, dependency, and risk indicators with evidence references.
4. **Actions** recommend investigation steps. They do not silently modify a monitored website.

## Capture Modes

| Mode | Best for | Boundary |
| --- | --- | --- |
| Public scan | Fast inspection of publicly reachable pages | Cannot see private sessions or all rendered behavior |
| First-party live capture | Continuous facts from a site the customer controls | Requires customer installation and consent |
| Authorized browser session | Rendered and authenticated inspection | Requires explicit user login and local browser access |

## Intended Users

- Engineering and performance teams investigating runtime changes
- Security teams reviewing observable exposure and protection signals
- Product teams that need readable website-health summaries
- Analysts comparing public website behavior over time

SIG9 complements browser developer tools, application performance monitoring, and security testing. It is not a replacement for penetration testing or a guarantee that every browser-internal event is observable.
