# Shared workspace

`@madada/shared` contains framework-independent, serializable contracts and small pure helpers used by the client and server. It has no browser, database, transport, or server-secret dependencies.

The initial contract surface contains the application and protocol versions plus the minimal server health response. Future Colyseus messages should be explicitly versioned and validated at runtime on the server before use. Do not put credentials, privileged implementation details, or client trust assumptions here.
