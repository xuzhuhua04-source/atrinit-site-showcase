# Public Architecture

SIG9 uses a staged evidence pipeline.

```text
Capture -> Facts -> Runtime domains -> Intelligence -> Recommendations -> Report
```

## Capture

The capture mode is part of the evidence record:

- `public_scan`: server-visible public resources and markup
- `first_party_live`: browser facts from a customer-controlled installation
- `authorized_browser`: rendered facts from a session the user opened and authenticated

## Facts

Facts describe observable activity. They should not contain hidden conclusions. A fact records its type, source, timestamp, target context, capture mode, and available payload.

## Runtime Domains

Runtime domains organize facts without changing their source identity. Examples include DOM, CSSOM, layout, execution, network, persistence, interaction, accessibility, and protection signals.

## Intelligence

Intelligence derives bounded indicators such as pressure, rhythm, dependency relationships, and risk hints. Derived outputs should identify supporting evidence and should not be presented as direct browser facts.

## Recommendations

Recommendations prioritize review. The current product direction is advisory: a scan does not silently rewrite or remediate the target website.

## Reporting

Reports provide a readable summary and structured JSON. The capture boundary, missing evidence, and confidence context must remain visible.
