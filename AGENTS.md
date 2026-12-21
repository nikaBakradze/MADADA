# MADADA Development Governance

This file defines mandatory rules for humans and AI coding agents working in MADADA. Apply it to every change in this repository. If an instruction conflicts with a direct human instruction, follow the direct instruction only when it explicitly changes the relevant project rule; do not bypass security, privacy, or branch protections by implication.

## 1. Project objectives and scope

MADADA is a private, invitation-only, browser-based 3D multiplayer open-world game for up to seven simultaneous players. The intended world recreates the area of Tbilisi between Vake Park and Business and Technology University at approximately 1:1 scale, with terrain, roads, buildings, vehicles, interiors, and environmental features.

The project has two human developers. Codex may implement assigned work, but humans provide requirements, review changes, perform manual testing, and approve results. Keep changes small, reviewable, reversible, and within the assigned task. Do not infer authorization to build unrelated features or to change deployment, repository, or service settings.

The intended experience must scale across both documented developer systems, including integrated graphics. Preserve acceptable performance and compatibility on the lower-end target while allowing higher quality on the stronger system.

## 2. Approved technology direction

Use the following direction unless the developers approve a change:

- TypeScript, React, and Vite for browser application code.
- Babylon.js for 3D rendering and scene work.
- Havok for physics, subject to validating its integration and licensing for the chosen distribution.
- Colyseus and Node.js for multiplayer server functionality.
- Supabase Auth and PostgreSQL for authentication and persistence.
- Blender for 3D asset creation and QGIS for geographic data workflows.
- WebGL 2 as the initial graphics baseline. WebGPU is an optional future enhancement and must not be required to run the game.
- GitHub Actions for CI when CI is introduced.

The project baseline is Node.js 24.16.0 and npm 12.0.1. Keep runtime and package-manager versions reproducible and document any approved update. Do not assume that dependency versions, hosting options, licenses, integrations, or free service plans have been validated. Verify these before relying on them.

Do not add a new major framework, platform, hosted service, or architectural dependency without human approval. Evaluate security, compatibility, license, operational cost, and maintenance impact first.

## 3. Developer ownership and collaboration

Developer A (`nikaBakradze`) owns the primary implementation and integration work for core systems, backend and multiplayer, authentication and authorization, database and persistence, security, repository management, UI integration, and low-end hardware testing.

Developer B (`sandroabuladze`) owns the primary implementation and integration work for the 3D world and terrain, geographic data, buildings and interiors, vehicles and characters, physics and animations, graphics and rendering, and high-end hardware testing.

Ownership identifies the primary area of responsibility; it does not remove the other developer's review role. Coordinate changes that cross these boundaries before implementation and have the other developer review them. Request human approval before a significant architectural change or a change that affects another owner's subsystem, data model, protocol, or asset pipeline.

Before implementation, identify the intended files and modules. Coordinate overlapping file changes between developers. Do not modify another developer's assigned subsystem without human approval. If unexpected overlapping changes appear, stop work on the overlap and report it for coordination; preserve all existing changes.

Inspect Git status before changing files. Preserve uncommitted work, including work authored by another developer. Never discard, overwrite, reset, or move another person's changes to make a task easier. If work conflicts, stop the conflicting edit and report the conflict for coordination.

## 4. Git, pull requests, and project coordination

- `main` is the stable branch. `develop` is the integration branch. Do task work on a dedicated branch based on the appropriate current integration branch.
- Use these standard branch prefixes and ownership boundaries:
  - `feature/server-*` for Developer A's core systems and backend tasks.
  - `feature/world-*` for Developer B's world, graphics, and asset tasks.
  - `feature/project-*` for approved shared infrastructure tasks.
  - `fix/*` for bug fixes.
  - `docs/*` for documentation tasks.
- Keep each branch focused on one reviewable task. A branch name does not authorize work outside the assigned task or another developer's subsystem.
- Integrate feature work through a pull request into `develop`. Promote reviewed integration work from `develop` to `main` through a human-reviewed pull request.
- Pull requests must describe the change, rationale, relevant risks, verification performed, and any incomplete work. Include screenshots or recordings when they materially help review visual changes and can be shared safely.
- Both developers review each other's changes. A change's author must not approve their own pull request. Humans decide whether to approve and merge.
- Codex must not commit, push, or create a pull request unless a human explicitly authorized those Git operations for the current task. Authorization from another task or general implementation approval does not apply. Codex must never approve or merge pull requests on behalf of humans.
- Never push directly to `main` or `develop`. Never bypass branch restrictions, required reviews, or required checks. Never force-push, rewrite shared history, or delete a shared branch to avoid resolving a conflict.
- Treat `main` and `develop` as protected even if repository settings do not enforce protection. Where protection settings are present, follow them. Do not claim that a branch is technically protected unless its GitHub configuration has been checked. Recommended protection requires pull requests, at least one approval by a non-author, applicable required checks, and restrictions on force-push and deletion.
- Before rebasing, merging, or resolving conflicts, inspect the branch and worktree and preserve all local changes. Do not use destructive Git commands such as `reset --hard` or `clean -fdx` on project work.

When an approved GitHub Project item or Issue is available, associate implementation work with it and include its reference in task or pull request details. The agreed project workflow is `Backlog`, `To Do`, `In Progress`, `Review & Testing`, and `Done`. Do not mark a task `Done` before required verification and human approval. Do not modify an external project's status without human authorization for the current task.

## 5. TypeScript and code quality

- Use strict TypeScript types for application and server code. Avoid `any`; when it is unavoidable at an external boundary, narrow and validate it immediately.
- Make nullability, units, coordinate systems, ownership, and asynchronous failure behavior explicit in types and names where ambiguity could cause defects.
- Keep functions and modules focused. Prefer clear, direct code over premature abstraction. Remove dead code introduced by the change, but do not perform unrelated cleanup.
- Handle errors at meaningful boundaries. Do not silently ignore failed network, persistence, authentication, asset-loading, or physics operations.
- Do not log credentials, tokens, private player data, or other sensitive values. Keep diagnostics useful and bounded.
- Follow the repository's established formatter, lint, and compiler configuration when it exists. Do not introduce formatting or lint tools as part of unrelated work.

## 6. Architecture and module separation

Keep browser presentation, gameplay simulation, multiplayer transport, server-authoritative rules, persistence, and shared protocol definitions in clear modules with explicit dependencies. Avoid circular dependencies and avoid coupling rendering code directly to database or authentication internals.

Shared modules may contain serializable types, protocol schemas, and pure logic that is safe and appropriate on both client and server. They must not contain server secrets, privileged database access, or browser-only implementation details needed by the server. The server must not rely on client-only state as an authority.

The repository does not yet declare a complete application architecture. Do not invent a broad folder structure or migrate the repository as part of a narrow task. For a significant structural change, present the intended boundaries and migration impact for human approval first.

## 7. Client-server communication and shared contracts

Treat every message from a browser client as untrusted. Define explicit, versionable message contracts for client requests, server responses, and replicated state. Validate message shape, field ranges, identifiers, ownership, and allowed transitions on the server before acting on a request.

Keep transport payloads bounded and serializable. Reject malformed or oversized messages and apply appropriate rate limits to actions that can consume server resources or affect other players. Do not expose internal errors, secrets, privileged identifiers, or unnecessary personal data in protocol responses.

Update shared contracts and both producers and consumers together. Document compatibility and rollout requirements for any protocol change that could affect already running clients or servers.

## 8. Server-authoritative multiplayer

The server is authoritative for identity, permissions, player membership, game-critical state, and outcomes that affect other players. The client may predict or render state for responsiveness, but the server validates inputs, applies rules, and decides accepted state transitions.

Never trust client-provided position, velocity, collision, inventory, score, room membership, role, or timestamps without server-side checks appropriate to the mechanic. Define bounds and plausibility checks, and avoid allowing one client to mutate another player's state without an authorized server rule.

Keep simulation and synchronization costs measurable for the target of up to seven simultaneous players. Do not introduce a performance-sensitive replication design without profiling representative scenes and network behavior.

## 9. Authentication, authorization, and security

Use Supabase Auth as the approved authentication direction, but verify actual configuration and APIs before implementation. Authentication establishes identity; it does not grant game or administrative permissions by itself. Enforce authorization on the server and in PostgreSQL policies where data is accessible through Supabase.

Use least privilege for database access and service credentials. Enable and verify row-level security for tables exposed to clients. Validate authorization on every sensitive operation; do not rely on hidden UI controls, client claims, or an unverified JWT field.

Use secure transport in deployed environments, validate all input, constrain resource use, and avoid leaking whether protected accounts or resources exist where that information is sensitive. Keep security-sensitive dependencies updated through reviewed changes.

Do not claim that authentication, authorization, RLS, or other controls are secure or configured based only on source inspection. State what was actually inspected or exercised.

## 10. Secrets and public-repository privacy

This GitHub repository is public while game access is private. Never commit or publish credentials, tokens, private keys, service-role keys, private player data, personal information, private photographs, or sensitive operational details. Client-visible configuration is not a secret; never place a privileged key in browser code or a public build variable.

Use environment variables or an approved secret store for local and server-side secrets. Keep a safe example environment file limited to placeholder names and non-sensitive examples. Do not print secrets in terminal output, logs, screenshots, issue reports, or task summaries. If a secret is exposed, stop using it, report the exposure promptly, and arrange revocation and rotation through the human owner.

Do not put private geospatial data, restricted imagery, or identifiable information about people into the repository or public artifacts. Review generated files and asset metadata for unintended sensitive content before adding them.

## 11. Database migrations and data protection

Represent schema changes as reviewed, ordered migrations that can be reproduced in development and deployment. Keep migrations and application changes compatible during rollout where practical. Document required backfills, data assumptions, and rollback or recovery steps.

Do not run migrations against a shared or production database without explicit human authorization. Never perform destructive database operations, including dropping or truncating tables, deleting user data, or irreversible transformations, without explicit human approval and a reviewed recovery plan. Do not use production credentials for local development.

Protect player data through data minimization, appropriate access controls, and safe retention. Do not collect or persist personal data unless the feature requires it and a human has approved the purpose and handling.

## 12. 3D assets, geographic data, and licensing

Organize assets by purpose and keep source files, generated outputs, and runtime assets distinguishable. Preserve provenance and license information for third-party models, textures, sounds, fonts, maps, elevation data, code, and other content. Include required attribution and notices in the appropriate project documentation or distribution.

Never introduce unlicensed or license-unknown third-party assets. Before adding an asset or data source, verify its license, attribution obligations, modification and redistribution terms, privacy implications, and suitability for a public repository. Do not assume that publicly viewable means reusable.

Use OpenStreetMap data and appropriately licensed elevation data only after verifying the terms for the specific dataset and intended use. Preserve required attribution and comply with applicable share-alike or redistribution obligations. Avoid committing large source datasets or derived files without a clear need and an approved storage approach.

Keep coordinate reference systems, units, scale, origin, and transformation assumptions explicit in geographic workflows. Protect fidelity to the intended Tbilisi area while avoiding publication of private imagery or personal data.

## 13. Graphics and hardware compatibility

WebGL 2 is the baseline. WebGPU may be used only as an optional enhancement with a supported fallback. Do not make core play depend on a capability unavailable on the lower-end target.

Use scalable rendering settings and profile real scenes on both documented developer systems: Developer A's Ryzen 5 7520U with integrated AMD Radeon graphics and 16 GB RAM at 1920 × 1080, and Developer B's Ryzen 5 5600, Radeon RX 6600 XT with 8 GB VRAM, and 16 GB RAM. Test relevant low and high settings, device/browser capability differences, memory use, and frame time where the change affects rendering or asset load.

Use level of detail, culling, batching, texture and shader budgets, and streaming where measurements justify them. Avoid arbitrary performance claims or fixed budgets unsupported by profiling. Report hardware and conditions for performance results.

## 14. Testing and verification

For code changes, run the checks relevant to the changed area using the repository's declared scripts and supported environment. This may include type checking, linting, unit or integration tests, build checks, and focused manual verification. Do not add unrelated test infrastructure.

For graphics, physics, multiplayer, authentication, or persistence changes, identify what requires runtime or manual verification and ask the appropriate human to perform it when it cannot be safely exercised in the available environment. Static inspection is not runtime verification.

Report exact commands and outcomes. Never claim a check passed unless it was actually run and completed successfully. Distinguish automated checks, static inspection, and human manual testing. Report skipped checks, blockers, failures, and remaining uncertainty.

## 15. Dependency management and reproducible installations

Use the package manager and lockfile selected by the repository. Commit the lockfile for application dependencies and use reproducible installation commands such as `npm ci` when npm is in use. Do not edit lockfiles by hand or silently replace the package manager.

Pin or constrain versions through the project's supported package and runtime configuration. Review transitive dependency impact, license, maintenance status, security advisories, and browser/server compatibility before adding or upgrading dependencies. Keep dependency changes separate and explain why they are needed.

Do not install dependencies or execute package scripts unless they are needed for the assigned work and safe to run. Never execute an unfamiliar install script or postinstall action without understanding its effect.

## 16. Zero-budget infrastructure

The project budget is zero. Prefer local development and free tools or service tiers. Never introduce paid services, paid assets, metered APIs, billing-enabled resources, or usage that can incur charges without explicit human approval.

Do not assume that a free tier is unlimited, permanent, available in all regions, or suitable for private multiplayer. Verify current limits, data retention, privacy, service terms, and shutdown/export options before relying on a hosted service. Document material service dependencies and a local development path where feasible.

Do not deploy, publish, create hosted resources, or enable billing as part of an implementation task unless a human explicitly authorizes that action.

## 17. Documentation

Update documentation when a change alters setup, commands, architecture, configuration, protocol behavior, data handling, asset provenance, operational requirements, or user-visible behavior. Document assumptions and prerequisites, not secrets.

Keep instructions consistent with the actual repository and distinguish planned direction from implemented and verified behavior. Do not claim a feature, control, service, test, or deployment exists unless it has been confirmed.

Follow the approved Game Design Document and Developer Guide requirements when those documents are available. Do not invent missing requirements. Report conflicts between approved documents and implementation requirements, and request clarification before making significant scope changes.

## 18. Human approval boundaries

Human approval is required before significant architectural changes; paid or potentially chargeable services; repository protection or other repository setting changes; deployment or public release; destructive or production database work; introduction of assets with unclear rights; and changes with meaningful privacy, security, or data-retention impact.

Do not send messages, publish artifacts, or change external systems unless the human explicitly authorized that action. A task request authorizes only the work within its stated scope. Git operation authorization is defined in Section 4.

## 19. Mandatory task completion report

At the end of each task, report these fields. Use `N/A` only when a field genuinely does not apply.

1. **Task status:** `PASS`, `PARTIAL`, or `FAIL`.
2. **Current branch:** the observed branch name.
3. **Files created or changed:** paths and a brief description.
4. **Summary:** what changed and why.
5. **Validation performed:** exact checks and results; distinguish executed checks from inspection.
6. **Risks and assumptions:** material risks, assumptions, and uncertainty.
7. **Remaining decisions:** decisions that require a human or are still unresolved.
8. **Git status:** concise worktree and branch status, including uncommitted changes.
9. **Recommended next action:** the concrete next review or implementation step.

Do not claim completion when required work or validation is incomplete. Stop at the assigned scope and leave human review decisions to the developers.
