import { Room } from '@colyseus/core';

export class DevelopmentRoom extends Room {
  public override maxClients = 7;

  public override onJoin(): void {
    console.info('[colyseus] Development room client connected.');
  }

  public override onLeave(): void {
    console.info('[colyseus] Development room client disconnected.');
  }
}
