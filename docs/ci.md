# GitHub Actions CI

## Purpose and scope

The `MADADA CI` workflow checks the repository's existing npm workspaces on a clean GitHub-hosted Linux runner. It installs the lockfile-resolved dependencies and runs type checking, linting, formatting, tests, a production build, and an npm security audit. CI does not deploy, access Supabase, run browser/WebGL smoke tests, or change repository settings.

The workflow file is [`.github/workflows/ci.yml`](../.github/workflows/ci.yml). Its validation job is named `Validate` and is intended to be a stable required status check after the repository owner enables it.

## Triggers

The workflow runs for:

- Pull requests targeting `develop` or `main` (`pull_request`).
- Pushes to `develop` or `main`.
- Manual runs through `workflow_dispatch`.

There are no path filters, so documentation-only pull requests receive the same check. Pull request titles, branch names, and other user-controlled metadata are not passed to shell commands.

## Initial pull request verification

GitHub Actions Run #1 for PR #3 ran on commit [`d0d630de914b451cb7d4e112f9fc7b619bbd40ea`](https://github.com/nikaBakradze/MADADA/commit/d0d630de914b451cb7d4e112f9fc7b619bbd40ea). The [run summary](https://github.com/nikaBakradze/MADADA/actions/runs/50880590931) reports success, and the [Validate job](https://github.com/nikaBakradze/MADADA/actions/runs/50880590931/job/157050860310) completed successfully in 33 seconds. Developer B's independent review reports successful conclusions for all required workflow steps. Raw execution logs were not independently inspected for this documentation update.

This result applies to the tested PR revision only; it does not mean later commits have passed CI. Verification of the push-triggered run after merge to `develop` remains pending.

## Runner and pinned tools

The job uses the standard GitHub-hosted `ubuntu-24.04` runner. This is an explicitly identified Ubuntu image and is available as a free standard runner for public repositories. The image receives regular updates, so its patch release can change while the Ubuntu 24.04 label stays fixed.

The workflow installs Node.js `24.16.0`, then installs npm `12.0.1` explicitly. Node.js 24.16.0 ships with npm 11.13.0, so the npm installation step is necessary to match the repository's declared baseline. The workflow prints and checks both versions; a mismatch fails the job.

The workflow pins official actions to full commit SHAs and records the corresponding release tags in comments:

- `actions/checkout` v7.0.1: `3d3c42e5aac5ba805825da76410c181273ba90b1`.
- `actions/setup-node` v7.2.0: `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`.

These SHAs were checked against the official release tags. When updating an action, review its official release notes and compatibility requirements, resolve the release tag to its full commit SHA, and update the tag comment and SHA together.

## Dependency installation and cache

The workflow runs `npm ci` from the repository root using the committed `package-lock.json`. `actions/setup-node` is configured with npm caching and `package-lock.json` as its dependency key input. It caches npm's package download cache, not `node_modules`; the cache is only a performance optimization and `npm ci` remains responsible for installing the lockfile-resolved tree.

The npm version installation uses `--ignore-scripts`. Project dependency installation does not approve or globally enable dependency lifecycle scripts; `npm ci` uses npm 12.0.1's configured policy. The P1.8 setup reported that npm blocked install scripts for `esbuild` and the optional `msgpackr-extract` package. If Linux installation or a later check fails because a script is blocked, keep the failure visible and report the exact package, output, and step. Do not enable scripts broadly or approve a package as a CI workaround. Recommend a narrowly scoped change for human review if evidence shows one is needed.

## Validation commands

After installing dependencies, the job runs these commands from the repository root, each as a separate required step:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run format:check`
4. `npm run test`
5. `npm run build`
6. `npm audit --audit-level=high`

The audit step fails for high or critical vulnerabilities. It does not automatically fix vulnerabilities or update dependencies. The build's Babylon.js chunk-size warning is retained; the workflow does not suppress it. Any failed command fails the `Validate` job because no step uses `continue-on-error` or a shell fallback.

## Security and reliability

- Workflow permissions are limited to `contents: read`.
- Checkout uses `persist-credentials: false`; no later step needs a GitHub token.
- The workflow uses no repository secrets, write permissions, self-hosted runners, deployment steps, or third-party services.
- Concurrency is keyed by pull request number for pull requests and by ref otherwise. A newer run cancels an obsolete run for the same pull request or branch without cancelling unrelated work.
- The validation job has a 15-minute timeout and does not upload artifacts.

## Required status check

The initial PR run reported the `Validate` job in the `MADADA CI` workflow. Required status checks have not yet been activated or tested. After the push-triggered run on `develop` succeeds, the repository owner should verify the exact check name and source in GitHub, then configure that observed check in the existing branch ruleset. A successful PR run alone does not verify the post-merge `develop` run or branch protection behavior.

Remaining activation sequence:

1. Complete human review and merge PR #3 to `develop`.
2. Verify that the push-triggered workflow succeeds on `develop`.
3. Confirm the actual `Validate` check name and source in GitHub.
4. The repository owner enables the verified required status check in the existing branch ruleset.
5. Verify branch protection behavior using a controlled test pull request.

Do not modify branch protection or rulesets as part of this implementation. Remote verification is complete only for the initial PR revision above; post-merge verification and required-check behavior remain pending.

## Troubleshooting

- **Node or npm version check fails:** inspect the setup-node and npm installation logs. The job requires exactly Node.js `24.16.0` and npm `12.0.1`; it does not fall back to another version.
- **`npm ci` fails:** confirm the lockfile is present in the pull request and inspect the first npm error. Do not replace `npm ci` with `npm install` or change install-script policy to get a green check.
- **An install script is blocked:** preserve the npm output and identify the affected package and whether it is required. Request human review for any narrowly scoped remediation.
- **A validation step fails:** reproduce that exact command locally with the pinned Node.js/npm versions, fix the underlying issue on the task branch, and push only after human authorization. Do not skip the failed step.
- **The audit fails:** review the reported high or critical advisory and affected dependency path. Dependency changes require their own review; do not run automatic fixes in CI.
- **The workflow is not visible or the check stays pending:** verify the branch target, workflow file path, event, and Actions run. The workflow has no path filters; documentation-only pull requests should trigger it.
- **The workflow succeeds but a required check cannot be selected:** inspect the exact check name shown in the completed pull request run, then have the repository owner select that name in the ruleset.

## Known limitations

- Only the initial PR run for commit `d0d630de914b451cb7d4e112f9fc7b619bbd40ea` has been verified. Post-merge `develop` execution and required-check behavior remain pending.
- CI does not exercise WebGL rendering, browser behavior, seven-player room capacity, or human smoke tests.
- The `ubuntu-24.04` runner label identifies the OS release, not a fixed runner image patch version.
- npm's install-script policy may block optional native acceleration scripts. A local Windows build does not prove that a clean Linux install behaves identically.
- Developer B reported that the exact `npm run format:check` command failed on 35 files in the Windows environment because of a CRLF/LF discrepancy. A diagnostic using automatic EOL handling passed, and the Linux CI formatting step passed in the initial PR run. Keep the required formatting check unchanged; a permanent cross-platform line-ending policy is deferred to P1.10.
- The workflow does not include `merge_group`; if a merge queue is enabled later, add and verify the corresponding trigger before requiring this check for queued merges.
