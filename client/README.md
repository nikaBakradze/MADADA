# Client workspace

The client is a minimal React/Vite application with a Babylon.js WebGL 2 technical validation scene. It is not production UI or the MADADA world. The scene owns its render loop, resize listener, and Babylon resources through the component lifecycle and disposes them on unmount.

The development server binds to `127.0.0.1:5173` by default. Set `MADADA_CLIENT_PORT` in the repository-root `.env` to choose a different local port.
