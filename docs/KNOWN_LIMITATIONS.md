# Known Limitations

1. Public server-side scans can be blocked by target websites, bot defenses, authentication, or network policy.
2. Public source does not reveal all JavaScript-rendered state.
3. Closed shadow roots and hidden framework internals are not generally observable.
4. Third-party service-worker internals cannot be instrumented without control of the page or worker.
5. Browser process, operating-system, and device telemetry require separate authorized instrumentation.
6. Derived risk indicators are triage signals, not confirmed vulnerabilities.
7. Website behavior can vary by region, account, session, experiment, device, and time.
8. A first-party live hook requires informed deployment and privacy review by the site owner.
9. A successful scan does not prove complete coverage.
10. The public showcase does not expose the production API or private collector source.
