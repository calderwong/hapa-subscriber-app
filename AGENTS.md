# Agent Guide — hapa-subscriber-app

<!-- HAPA_ECOSYSTEM_AGENT_CONTEXT_START -->
## Ecosystem stage and claim discipline

- Treat this repository's Hapa-facing work as **First Pass / Prototype Stage** unless the owning docs explicitly declare a narrower, evidence-backed maturity for the capability in scope. Never imply a general stability, compatibility, availability, support, or production-readiness guarantee.
- `Core` means important to current ecosystem operation, not production-ready. Preserve explicit local states such as released, verified, MVP, scaffold, deprecated, or archive/reference, and keep each claim bounded to its evidence.
- Use Hapa as an artist kit: apps/nodes are work surfaces or specialized paints, Cards/Decks are reusable swatches and recipes, agents are paintbrushes, and protocols keep the canvas attributable and reversible. Begin from the nearest existing app, Card, agent pattern, or protocol as a jump-off point; inspect it, adapt it, verify it, and write useful evidence back.
- Preserve origin ownership, custody, authority, privacy, licenses, upstream attribution, and lineage. Hapa presence or integration never transfers upstream ownership.
- The open invite to for-profit and nonprofit teams is exploratory. Do not imply partnership, endorsement, acceptance, compatibility, decentralization, funding, nonprofit status, commerce capability, or commercial terms without separate evidence and explicit human approval.
- Canonical guidance: `$HAPA_FRONT_DOOR_ROOT/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md` ([public copy](https://github.com/calderwong/hapa/blob/main/docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md)).
<!-- HAPA_ECOSYSTEM_AGENT_CONTEXT_END -->

## Repository role

`hapa-subscriber-app` is a static browser-only sketch of a future
subscriber-facing Hapa experience. Its current surface is `index.html`,
`app.js`, and `app.css`; no backend, persistence, subscription contract,
authentication service, API, CLI, Card acknowledgement, or commerce rail is
implemented.

## Capability orientation for agents

- **Paint/work surface:** presentation and interaction exploration only.
- **Jump-off material:** committed static sample state. Treat labels, counts,
  memberships, entitlements, and commerce concepts as UI copy unless a future
  source contract says otherwise.
- **Current claim:** `first-pass-static-prototype`; the app name is a design
  direction, not evidence of a working subscription service.
- **Nearest service boundary:** Hapa Overwind owns acknowledged Card subscriber
  truth, but this repository has no connection to it.
- **Authority:** browser-local interaction cannot write another Hapa node or
  create identity, payment, entitlement, partnership, or decentralization
  receipts.
- **Ownership:** Hapa-authored UI remains Hapa-owned; third-party names and
  materials retain their owners. The license is MIT, see
  `LICENSE` and `NOTICE.md`.

Read `README.md`, `hapa-node.json`, and `docs/INTERFACES.md` before
implementation. If adding a service, establish its source owner, auth, custody,
lineage, and verification contract before changing the prototype's claims.

## Safe edit boundaries

- Keep credentials, tokens, local databases, logs, caches, generated build output, and operator-private evidence out of Git.
- Preserve source provenance and append-only Hapa board/event history.
- Prefer loopback defaults for local services and do not broaden authority through implementation convenience.
- Verify the relevant package, runtime, smoke, and UI checks documented by the repository before handoff.
- Keep the manifest's API/CLI/UI parity false/false/true until executable
  evidence supports a narrower update.

## New Application Build Gate

Whenever an agent picks up, resumes, or receives a handoff for a new application build task, it MUST complete this gate before implementation:

1. Re-read `$HAPA_FRONT_DOOR_ROOT/docs/HAPA_PROTOCOL_STANDARDS.md` on every pickup, resume, or handoff.
2. Confirm the intended app root and repository boundary. Every new standalone app MUST be initialized as its own Git repository before implementation files are created.
3. Inspect `git status --short --branch`, then establish or update the app README and `AGENTS.md`.
4. Record the standards review and verified repository root in the task, handoff, session note, or append-only board evidence.


## Completion Commit Protocol

- Finish every implementation pass with the relevant verification gates.
- Review the diff and keep credentials, runtime state, generated build output, and unrelated operator data out of Git.
- Commit completed work before handoff unless the user explicitly asks for an uncommitted draft.
- Use the repository's configured identity; never change global Git identity as part of a task.

## Code and documentation always sync — 2026-12-25

Push what you commit, at once. Code and documentation always sync to this repository's home on GitHub, public or private, and nobody asks Calder about it. Data that a running copy made follows `.hapa/sync.json`; without a rule it stays. Keys never go. Never force. The rule: [Code, documentation and data](https://github.com/calderwong/hapa/blob/main/docs/CODE_DOCS_AND_DATA.md).
