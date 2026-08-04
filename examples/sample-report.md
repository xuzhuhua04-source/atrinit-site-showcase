# Sample SIG9 Report

> **Synthetic documentation example:** The facts and counts below demonstrate report structure. They are not measurements from `example.com` or a customer.

## Runtime Summary

The sample page loaded successfully. Most observed activity came from document and resource loading. One failed resource is included to demonstrate how SIG9 connects a readable finding to its evidence.

## Domain Overview

| Domain | Facts | Pressure | Status |
| --- | ---: | ---: | --- |
| DOM | 8 | 18% | Good |
| Network | 14 | 42% | Review |
| Execution | 4 | 12% | Good |

## Structural Finding

**Issue:** A resource did not load  
**Severity:** Medium  
**Evidence:** `fact-013`, type `resource_error`  
**Recommended action:** Confirm whether the missing resource is required and inspect its response in browser developer tools.

## Capture Boundary

This example uses `public_scan`. That mode cannot observe private session state, closed browser internals, or all JavaScript-rendered behavior.

[View the JSON form](sample-report.json)
