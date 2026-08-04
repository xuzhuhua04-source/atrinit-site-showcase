# Methodology

## 1. Establish The Capture Boundary

Every scan begins by recording how the target was observed. Public HTML, a first-party hook, and an authorized browser session expose different evidence. Results from those modes must not be treated as equivalent.

## 2. Retain Raw Evidence

Observable events are normalized into stable fact types while retaining timestamps, source channels, target context, and capture mode. Repeated events may be aggregated for display, but export data should preserve the count and time range.

## 3. Organize Runtime Domains

Facts are grouped by operational domain. A network request remains a network fact even if it later contributes to a dependency or risk indicator.

## 4. Derive Indicators

Indicators summarize evidence over explicit windows. Examples include event pressure, burst activity, dependency concentration, and repeated failures. A derived label is not a statement of intent and should include its supporting fact references.

## 5. Generate Readable Results

The report describes what was observed, why it matters, and what should be checked next. It also states what the selected capture mode could not observe.

## Interpretation Rules

- Absence of evidence is not evidence of absence.
- A protection signal is not automatically malicious.
- A high event count is not automatically a defect.
- Public scans cannot prove behavior hidden behind authentication or browser security boundaries.
- Security findings require independent verification before operational decisions.
