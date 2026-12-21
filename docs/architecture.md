# MADADA architecture foundation

## Scope and status

This document describes the P1.8 foundation in the repository and separates it from planned systems. The current application is a local technical validation scene and a minimal local server. It is not a game implementation or a production deployment design.

## Monorepo layout

- `client/` contains the React/Vite application and Babylon.js scene.
- `server/` contains Node.js server startup, the Colyseus development room, local HTTP health route, and server configuration.
- `shared/` contains framework-independent application/protocol constants and response types.
- `assets/` documents the future asset organization and provenance rules.
- `supabase/` documents the future authentication and database direction. It has no CLI configuration or migrations.
- `tools/` and `tests/` preserve guidance for future tooling and test organization.
- Root configuration owns dependency versions, workspaces, TypeScript, linting, formatting, tests, and development process startup.

The intended dependency direction is:

```text
client ───► shared ◄─── server
```

`shared` must remain independent of browser APIs, Colyseus, database access, privileged configuration, and server secrets. Client rendering does not reach into server internals. The root workspace is private and uses one npm lockfile.

## Workspace dependencies

- `@madada/client` depends on `@madada/shared`, React, React DOM, and Babylon.js.
- `@madada/server` depends on `@madada/shared`, Colyseus core/schema/WebSocket transport, and Express.
- `@madada/shared` has no runtime dependencies.
- Root development tools provide Vite, TypeScript, ESLint, Prettier, Vitest, `tsx`, and `concurrently`.

Workspace package versions are `0.1.0`. The shared package emits ESM and declarations to its ignored `dist/` directory. Root development, typecheck, and test flows build shared first so both consuming workspaces resolve the same contract entry point.

## Client boundary

The client owns application presentation and browser rendering. Its initial React page creates and disposes a Babylon.js engine and scene inside a React effect, resizes with the browser, checks WebGL 2, and displays a simple ground and test mesh. It uses a low-complexity scene with no downloaded models or textures.

Future UI, input, rendering, world/terrain, entities, vehicles, physics, networking, audio, and settings boundaries are documented for later design. They are not represented by empty modules today.

## Server boundary

The server owns local service startup, HTTP health handling, and the registered Colyseus room. It listens on `127.0.0.1` by default at port `2567`, with an optional port override. The development room is capped at seven clients and only handles generic connection lifecycle logging.

There is no gameplay simulation, player state, movement, inventory, chat, economy, production authentication, or persistence. The loopback bind is an explicit development safety boundary. Do not expose the development service publicly.

## Shared contracts and future network protocol

The current shared package provides application name/version, protocol version, and a health response shape. Future multiplayer messages should have explicit versioned contracts and runtime validation at the server boundary. Payload size, field ranges, caller identity, ownership, and allowed transitions must be validated before the server acts.

The future multiplayer model is server authoritative. Clients may predict and render for responsiveness, but clients cannot decide identity, permissions, player membership, or shared game outcomes. The health contract is not a gameplay protocol.

## Authentication and persistence (planned)

Supabase Auth and PostgreSQL are the approved future direction, but no Supabase project, credentials, client integration, database schema, or migration exists in this foundation. A future design should authenticate at a trusted server boundary, distinguish identity from authorization, keep privileged keys server-only, and validate permissions for every sensitive operation.

Client-exposed database tables must use reviewed row-level security policies. Schema changes should use ordered migrations with recovery plans. Production or shared data operations require human authorization; destructive changes require explicit approval. Do not add auth, persistence, or a remote service as an implicit extension of this foundation.

## Asset pipeline and coordinate conventions

No geographic data or third-party assets are included. `assets/README.md` describes source/runtime separation, provenance, licensing, attribution, and a possible future directory layout. glTF/GLB is the preferred candidate runtime 3D format, subject to validating the exact asset pipeline.

The project convention for future world assets is right-handed, Y-up coordinates with one world unit equal to one metre. This aligns with the intended glTF handoff and is enabled explicitly for the Babylon.js validation scene. Verify Blender export/import behavior and any future physics integration before treating an asset pipeline as production ready. Preserve each geographic dataset's source CRS and document the transformation into a project-local origin; do not assume a CRS or elevation dataset that has not been selected.

## Performance and security constraints

WebGL 2 is the initial baseline. WebGPU remains optional. The technical scene avoids high-cost effects and imported assets. Profile representative scenes on both documented developer systems before making performance claims, and provide scalable settings as the real world is introduced.

Treat browser input and every future client message as untrusted. Do not place secrets in browser bundles or shared contracts. Keep local services on loopback, keep credentials out of the public repository, validate server configuration, and avoid logging personal data or session identifiers.

## Pinned foundation dependencies

Exact versions are pinned in package manifests and resolved in `package-lock.json`. The current foundation uses Node.js `24.16.0`, npm `12.0.1`, React `19.3.1`, Vite `8.4.5`, TypeScript `6.0.3`, Babylon.js `9.40.0`, Colyseus core `0.18.30`, WebSocket transport `0.18.5`, Express `5.3.0`, ESLint `10.17.0`, `typescript-eslint` `8.76.0`, Prettier `3.10.3`, and Vitest `5.1.2`.

These versions were selected after checking registry availability, Node engine requirements, relevant peer ranges, and package license metadata. Recheck compatibility and security advisories when updating. Direct package licenses include MIT and Apache-2.0; this does not replace reviewing transitive licenses for a release.

## Significant decisions

1. **npm Workspaces with one root lockfile:** gives the two developers one reproducible installation while preserving clear client/server/shared ownership boundaries.
2. **Shared ESM package compiled before consumers:** avoids duplicated contracts and ensures client and server resolve the same declarations and runtime values.
3. **Direct Colyseus packages:** use the core and WebSocket transport needed by the local foundation without bringing in the umbrella package's optional auth, monitor, Redis, and playground modules.
4. **Loopback-only local services:** avoids exposing unauthenticated development functionality to a network.
5. **No Supabase or Havok integration yet:** these are future directions; Supabase setup is explicitly out of scope and Havok compatibility/licensing has not been verified for this integration.
6. **No CI in this phase:** GitHub Actions work is reserved for P1.9.
