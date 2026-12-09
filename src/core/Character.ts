import type { Position } from '../shared/types';


export default class Character {
  public position: Position | null = null;

  public setPosition(position: Position): void {
    this.position = position;
  }

  public clearPosition(): void {
    this.position = null;
  }
}
