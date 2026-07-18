# Hapa Subscriber App

<!-- HAPA_ECOSYSTEM_CONTEXT_START -->
## Hapa ecosystem context

Unless this repository explicitly declares a narrower, evidence-backed maturity for a particular capability, treat its Hapa-facing work as **First Pass / Prototype Stage**. Interfaces and workflows may change. There is no general promise of stability, compatibility, uptime, production support, or fitness for a particular use. A label such as **Core** describes current ecosystem importance, not production readiness; a declared release, verified state, MVP, scaffold, or archive status applies only to the named surface and supporting evidence.

Use Hapa as an artist kit. Apps and nodes are work surfaces or specialized paints; Cards and Decks are reusable swatches, recipes, constraints, and remembered techniques; agents are paintbrushes that apply and combine them; Hapa protocols keep the canvas attributable, bounded, and reversible. Start from the closest existing app, Card, agent pattern, or protocol as a **jump-off point**, adapt that pre-existing wisdom to the new problem, verify the result, and preserve source ownership, custody, licenses, attribution, and lineage.

Calder welcomes **for-profit and nonprofit teams and organizations** to suggest a clearly attributed ecosystem presence, service integration, public-interest pilot, connector, Card/Deck, agent route, or future decentralized-commerce experiment. This is an open invitation to explore, not a promise of partnership, acceptance, compatibility, decentralization, funding, commerce capability, or commercial outcome. Canonical guidance: `$HAPA_FRONT_DOOR_ROOT/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md` ([public copy](https://github.com/calderwong/hapa/blob/main/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md)).
<!-- HAPA_ECOSYSTEM_CONTEXT_END -->

Hapa Subscriber App is a standalone local browser interface for the Hapa subscriber experience. Its current verified surface is the static UI in `index.html`, `app.js`, and `app.css`.

## Current interface

- UI: open `index.html` directly or serve this directory with a local static-file server.
- API: not declared.
- CLI: not declared.
- Auth: local static-browser trust only.
- Manifest: `hapa-node.json`.

This repository is a small UI prototype. Do not infer a subscriber service, durable Card acknowledgement, persistent backend, authentication layer, or cross-node write authority that the manifest does not declare.

## Verification

Inspect the page locally and validate the static files with the narrowest browser or syntax check appropriate to the change. Read `docs/INTERFACES.md` and `AGENTS.md` before extending the surface.

