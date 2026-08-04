# Validation Status

## Verified In The Public Showcase

- Static site assets load from relative paths.
- Navigation remains usable on desktop and narrow viewports.
- Example reports are explicitly marked synthetic.
- Public materials exclude production credentials and private implementation source.
- Capability and limitation language is consistent across the site and documentation.

## Product Validation Still Required

- Independent accuracy evaluation against labeled website fixtures
- False-positive and false-negative measurement for each derived indicator
- Long-duration memory and ingestion tests under production traffic
- Cross-browser verification across Chrome, Edge, Firefox, and Safari
- External security review and threat modeling
- Customer pilot evidence and usability research

No independent benchmark score is claimed by this repository. Publishing those measurements before running the tests would be misleading.

## Proposed Benchmark Corpus

Use owned or explicitly permitted fixtures representing static pages, single-page applications, CSS-heavy pages, worker activity, accessibility changes, resource failures, and authenticated flows. For each fact type, record expected observations, capture mode, actual observations, and unexplained differences.
