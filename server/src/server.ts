import { defineRoom, defineServer } from '@colyseus/core';
import { WebSocketTransport } from '@colyseus/ws-transport';
import { DevelopmentRoom } from './rooms/DevelopmentRoom.js';
import { registerHttpRoutes } from './http.js';

export function createGameServer() {
  return defineServer({
    rooms: {
      development: defineRoom(DevelopmentRoom),
    },
    transport: new WebSocketTransport(),
    express: registerHttpRoutes,
    gracefullyShutdown: true,
    greet: false,
  });
}
