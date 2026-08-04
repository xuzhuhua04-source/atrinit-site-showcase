# ATRINIT SIG9

![ATRINIT SIG9 social preview](assets/social-preview.png)

SIG9 is a runtime intelligence product that turns observable website activity into structured evidence, readable scan results, and prioritized follow-up actions.

[Live product](https://atrinit.one/?utm_source=github&utm_medium=showcase&utm_campaign=v1_1) | [Public showcase](https://xuzhuhua04-source.github.io/atrinit-site-showcase/) | [Sample report](examples/sample-report.md) | [Methodology](docs/METHODOLOGY.md)

## What It Shows

- Runtime facts from public scans and first-party live capture
- Activity across DOM, CSSOM, layout, scripts, resources, storage, interaction, accessibility, and protection signals
- Derived pressure, rhythm, dependency, and risk indicators
- Human-readable reports alongside exportable JSON evidence

SIG9 is designed to answer a practical question: **what is this website doing beneath the visible page, and what deserves attention?**

## Evidence Pipeline

```mermaid
flowchart LR
    A[Observable website activity] --> B[Raw runtime facts]
    B --> C[Runtime domains]
    C --> D[Derived intelligence]
    D --> E[Scan results and reports]
    E --> F[Recommended investigation]
```

The product separates observation from interpretation. Raw evidence remains available for review, while derived findings include their source and confidence context.

## Public Materials

- [Architecture](docs/ARCHITECTURE.md)
- [Methodology](docs/METHODOLOGY.md)
- [Validation status](docs/VALIDATION.md)
- [Known limitations](docs/KNOWN_LIMITATIONS.md)
- [Product overview](docs/PRODUCT_OVERVIEW.md)
- [Synthetic JSON example](examples/sample-report.json)
- [Launch kit](docs/LAUNCH_KIT.md)

## Current Status

SIG9 is an actively developed technical product. Public-page scans are best effort because websites can block server-side requests or hide browser-internal behavior. Deeper runtime evidence requires a first-party capture hook or an authorized rendered-browser session. The public materials do not claim independent validation that has not occurred.

## Private Source Boundary

This repository is a public product showcase. It intentionally excludes the production collector, backend, authentication, billing, private API implementation, credentials, customer data, and operational configuration.

For API access, pilots, or technical discussion, contact [atrinit4you@gmail.com](mailto:atrinit4you@gmail.com).
