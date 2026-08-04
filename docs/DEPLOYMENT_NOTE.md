# Deployment Boundary

The public showcase and the production service are intentionally separate.

```text
Private source repository -> Render service -> atrinit.one
Public showcase repository -> GitHub Pages -> product and evidence materials
```

This repository may contain screenshots, synthetic examples, methodology, and public documentation. It must not contain credentials, customer information, authentication state, private collector code, billing implementation, or production environment files.
