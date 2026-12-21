# Server workspace

The server workspace currently provides a loopback-only Colyseus server, a minimal development room capped at seven connections, and a health endpoint. The room only logs generic connection lifecycle events; it does not implement game state or gameplay.

The server binds to `127.0.0.1` by default and reads `MADADA_SERVER_PORT` from the repository-root `.env` file when present. The default port is `2567`. No production authentication, persistence, synchronization, or public-host configuration is included.
