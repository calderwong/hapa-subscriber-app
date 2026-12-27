# Hapa Subscriber App

<!-- HAPA_ECOSYSTEM_CONTEXT_START -->
## Hapa ecosystem context

Unless this repository explicitly declares a narrower, evidence-backed maturity for a particular capability, treat its Hapa-facing work as **First Pass / Prototype Stage**. Interfaces and workflows may change. There is no general promise of stability, compatibility, uptime, production support, or fitness for a particular use. A label such as **Core** describes current ecosystem importance, not production readiness; a declared release, verified state, MVP, scaffold, or archive status applies only to the named surface and supporting evidence.

Use Hapa as an artist kit. Apps and nodes are work surfaces or specialized paints; Cards and Decks are reusable swatches, recipes, constraints, and remembered techniques; agents are paintbrushes that apply and combine them; Hapa protocols keep the canvas attributable, bounded, and reversible. Start from the closest existing app, Card, agent pattern, or protocol as a **jump-off point**, adapt that pre-existing wisdom to the new problem, verify the result, and preserve source ownership, custody, licenses, attribution, and lineage.

Calder welcomes **for-profit and nonprofit teams and organizations** to suggest a clearly attributed ecosystem presence, service integration, public-interest pilot, connector, Card/Deck, agent route, or future decentralized-commerce experiment. This is an open invitation to explore, not a promise of partnership, acceptance, compatibility, decentralization, funding, commerce capability, or commercial outcome. Canonical guidance: `$HAPA_FRONT_DOOR_ROOT/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md` ([public copy](https://github.com/calderwong/hapa/blob/main/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md)).
<!-- HAPA_ECOSYSTEM_CONTEXT_END -->

## Place in the Hapa artist kit

Subscriber App is a visual sketch of a subscriber-facing Hapa surface. It is a
small jump-off point for discussing navigation, presentation, and interaction
before choosing or connecting a real data owner.

| Question | Truthful answer |
| --- | --- |
| Best jump-off point for | Reviewing or iterating a standalone subscriber UI concept with no service setup. |
| Inputs it uses | The static HTML, CSS, and in-browser sample state committed in this repository. |
| Outputs or authority | None beyond browser-local presentation. It does not acknowledge Cards, persist subscriptions, authenticate users or mutate another repository. The static shell can embed/load supplied media and Tarot URLs; that is not a subscriber-truth integration. |
| Nearest future neighbor | [Hapa Overwind](https://github.com/calderwong/hapa-overwind-node) is the acknowledged Card subscriber-truth service, but this prototype is not currently connected to it. |
| Commerce boundary | Any membership, entitlement, payment, marketplace, or decentralized-commerce behavior shown or imagined here is conceptual until a separately documented service and receipt contract exists. |

**Current state:** `first-pass-static-prototype`. The verified product surface
is only the static browser UI. The name “Subscriber App” describes the intended
experience, not an implemented subscription service.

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

## Publication and license boundary

The current Hapa UI prototype is attributed to Hapa.ai / Calder Wong unless a
file says otherwise. [MIT](LICENSE): free to use, change and sell. The notice stays with it. Who made it, what is in it from others and what is not given: [NOTICE.md](NOTICE.md). Why this license: [Licenses and credit](https://github.com/calderwong/hapa/blob/main/docs/LICENSING.md).

Public visibility does not create a hosted service, an endorsement, or
permission to reuse third-party names or material that may later be referenced.

## Local preview example

With Python 3 available, serve this checkout on an unused loopback port:

```sh
python3 -m http.server 8130 --bind 127.0.0.1
```

Open `http://127.0.0.1:8130/`; stop the foreground preview with Ctrl-C. This is
an ordinary static-file preview, not a product API or subscription service.
No package install or app build is configured for the static files.

The page uses remote Google Fonts/HLS.js resources, embeds a local Tarot URL
on port 8797 and listens on the browser's `hapa-live-bridge` BroadcastChannel.
Messages can supply stream/iframe URLs and display state. The fallback media
path is workstation-specific and is not shipped with the source; missing media
or an unavailable iframe does not establish service readiness. Displayed phone
connection and latency labels are presentation data, not a measured WebRTC proof.
This preview does not start those media/Tarot owners or connect to Overwind.

## Documentation

Use the [documentation index](docs/INDEX.md) for source, interface and
verification boundaries.

## Interface checks

[Compare the documented interfaces](docs/FEATURE_PARITY.md) and see what each check can establish for this source edition.
