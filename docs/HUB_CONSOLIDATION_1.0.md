# NovaVerse Hub Consolidation 1.0 — NV-001
Date: 2026-12-10. Baseline production commit: d7bb4e9a14e50555e5a4ed1c246da7de4236dda5.
Production main remains untouched. Backup branch: backup/pre-hub-consolidation-20261210.
## Inventory
- Published: intro, responsive Coming Soon hub, mobile portrait, audio and SEO.
- Local desktop prototype: Astérios scroll exploration, Rulo library gate, Think-E displays and descriptions, scene navigation/back, scene-specific music.
- Local desktop source: 72 files, 1,316,851,125 bytes; verified byte-identical SHA-256 archive.
- Published snapshot: 10 tracked files.
## Integration policy
Keep desktop and mobile interfaces intact in staging. Add a shared device-selection and preference module before modifying scene logic. The full desktop prototype and unpublished production assets stay local until expressly cleared for publication; this public development branch contains only integration code and technical notes.
Local staging uses the published hub at home.html and the desktop prototype at desktop/home.html; hub-preview.html is the local entry. Both share an origin and existing musicEnabled key. Effects use nvEffectsEnabled. No automatic replacement of production routes.
## Test and release gates
Run node tests/hub.test.mjs. Verify relative asset references, JavaScript syntax and local HTTP status. Then conduct actual browser interaction and sound tests on desktop and mobile, optimize oversized transparent assets without destroying masters, reconcile orientation and music defaults, test keyboard/reduced motion and HTTP-to-HTTPS redirect. No merge or production deployment until verified. Current device routing is a first-pass policy, not a final responsive implementation.
