# MADADA

MADADA is a private, invitation-only, desktop browser-based 3D multiplayer open-world game for up to seven players. Its intended world recreates the Tbilisi area between Vake Park and Business and Technology University at approximately 1:1 scale.

## Current status

This repository now has a local monorepo foundation: a React/Vite page with a small Babylon.js WebGL 2 validation scene, a loopback-only Node.js/Colyseus development server with a health endpoint and empty development room, shared TypeScript contracts, root quality scripts, and a GitHub Actions CI workflow. The scene is test geometry, not the game world. Production gameplay, multiplayer synchronization, authentication, persistence, and assets are not implemented. The initial CI run for the P1.9 pull request succeeded; post-merge verification on `develop` and required-check activation remain pending.

## Technology

| Area                         | Technology                                                  |
| ---------------------------- | ----------------------------------------------------------- |
| Runtime and package manager  | Node.js 24.16.0, npm 12.0.1                                 |
| Workspace packages           | npm Workspaces                                              |
| Browser app                  | React 19.3.1, Vite 8.4.5, TypeScript 6.0.3                  |
| 3D foundation                | Babylon.js 9.40.0, WebGL 2 baseline                         |
| Multiplayer foundation       | Colyseus 0.18.30, `@colyseus/ws-transport` 0.18.5           |
| Server HTTP routes           | Express 5.3.0                                               |
| Code quality                 | ESLint 10.17.0, `typescript-eslint` 8.76.0, Prettier 3.10.3 |
| Unit tests                   | Vitest 5.1.2                                                |
| Future persistence direction | Supabase Auth and PostgreSQL; not configured in this phase  |

Direct dependency versions are pinned in workspace manifests and `package-lock.json`. Review package and asset licenses before adding or distributing additional dependencies or content.

## Repository structure

```text
client/              React, Vite, and Babylon.js browser foundation
server/              Loopback-only Colyseus and health endpoint
shared/              Framework-independent contracts used by client and server
assets/              Asset organization and provenance guidance; no assets yet
supabase/            Future Auth/PostgreSQL guidance; no project or migrations
tools/               Guidance for future repository tooling
tests/               Testing conventions; tests currently live beside their modules
docs/architecture.md Architecture and current-versus-planned boundaries
package.json         Root scripts, exact tool versions, and npm workspaces
package-lock.json    Reproducible dependency resolution
AGENTS.md            Mandatory development governance
```

## Prerequisites

- Windows 11 or another supported desktop development environment.
- Node.js `24.16.0` and npm `12.0.1`.
- A desktop browser with WebGL 2 enabled for the visual scene check.

Check versions with `node --version` and `npm --version`. Do not change the runtime baseline without agreement from the developers.

## Install

From the repository root, run:

```text
npm ci
```

The committed root lockfile is the source of exact dependency resolution. No Supabase credentials, Docker service, external asset, or paid service is needed to install or run this foundation.

An optional root `.env` can be created by copying `.env.example`. It contains only local client/server port overrides; both services remain bound to `127.0.0.1`.

## Development

```text
npm run dev
```

The root command builds the shared workspace, then starts client and server together. If either process exits, the other is stopped. Use `Ctrl+C` to stop the local development processes.

To start one service:

```text
npm run dev:client
npm run dev:server
```

Default local URLs:

- Client: <http://127.0.0.1:5173/>
- Server health: <http://127.0.0.1:2567/health>

The client uses `MADADA_CLIENT_PORT` and the server uses `MADADA_SERVER_PORT` from the root `.env` when present. Defaults are `5173` and `2567`. Hosts are deliberately fixed to loopback. `strictPort` is enabled for Vite, so a busy port produces an error rather than opening another address.

## Validation commands

```text
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npm audit --audit-level=high
```

The initial tests cover shared application/health contracts and the server health response over HTTP. These checks do not prove that a browser rendered WebGL successfully; verify the scene in a desktop browser as described below.

## Continuous integration

The `MADADA CI` workflow validates pull requests and pushes targeting `develop` or `main`, and can also be started manually. GitHub Actions Run #1 for PR #3 completed successfully on commit [`d0d630de914b451cb7d4e112f9fc7b619bbd40ea`](https://github.com/nikaBakradze/MADADA/commit/d0d630de914b451cb7d4e112f9fc7b619bbd40ea): [run summary](https://github.com/nikaBakradze/MADADA/actions/runs/50880590931) · [Validate job](https://github.com/nikaBakradze/MADADA/actions/runs/50880590931/job/157050860310) (33 seconds). This confirms that PR revision only. The post-merge push run on `develop` and required-check activation and testing remain pending. See [docs/ci.md](docs/ci.md) for workflow details and the remaining status-check steps.

## Browser and server checks

Open the client URL in a desktop browser. The page should show the Babylon.js ground and test mesh and report that the technical validation scene is running. The page reports a clear message if WebGL 2 is unavailable. This browser check is separate from the server health response.

Use `npm run dev:server` and request `/health` to check the server. The development server only binds to `127.0.0.1`; do not forward its port or change it to a public interface.

## Troubleshooting

- **Version check fails:** install the project baseline listed above, then retry `npm ci`.
- **A port is already in use:** stop the process using that port or set a different `MADADA_CLIENT_PORT` or `MADADA_SERVER_PORT` in root `.env`.
- **WebGL 2 is unavailable:** enable browser hardware acceleration and use a desktop browser/device with WebGL 2 support. The HTTP health response does not validate graphics.
- **Shared package cannot be resolved:** use the root scripts, which build `@madada/shared` before dev, typecheck, and test operations.
- **A development process exits:** read the first error from that process; `npm run dev` stops the paired process so that a partial local stack is not left running.

## Developer ownership

- Developer A (`nikaBakradze`) owns core systems, backend and multiplayer, authentication and authorization, database and persistence, security, repository management, UI integration, and low-end hardware testing.
- Developer B (`sandroabuladze`) owns the 3D world and terrain, geographic data, buildings and interiors, vehicles and characters, physics and animations, graphics and rendering, and high-end hardware testing.

Both developers review each other's changes. Follow [AGENTS.md](AGENTS.md) for branch policy, collaboration rules, approvals, security requirements, and task reports.

## Not included in this phase

The Tbilisi world, production UI, gameplay, player movement, production multiplayer synchronization, Supabase configuration, database migrations, external assets, Git LFS, and deployments are future work. P1.9 CI is implemented; post-merge verification on `develop` and required-check activation and testing remain pending.
