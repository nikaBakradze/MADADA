# Test organization

Vitest runs the minimal shared-contract and server-health tests colocated with their owning workspaces under `shared/src/` and `server/src/`. Keeping those tests near the code makes ownership clear while this root directory preserves room for future cross-workspace integration tests.

Use `npm run test` from the repository root. Add broader integration or browser tests here only when their setup and maintenance cost is justified. A server HTTP test does not prove that WebGL rendered in a browser.
