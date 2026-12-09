import Character from './Character';
import UInterface from '../view/UInterface';
import type { Cell, Position, StatisticsData } from '../shared/types';
import settings from '../settings';


export default class GameController {
  public cellCount: number;
  public board: Cell[][] = [];
  public character: Character;
  private ui: UInterface;
  private timerId: number | null = null;
  private lastPosition: Position | null = null;
  private statistics: StatisticsData = {
    score: 0,
    misses: 0
  };

  constructor(cellCount: number) {
    this.cellCount = cellCount;
    this.character = new Character();
    this.ui = new UInterface();
    this.ui.onCharacterClick(() => this.handleHit());
  }

  public generateBoard(): void {
    this.board = Array.from({ length: this.cellCount }, (): Cell[] =>
      Array.from({ length: this.cellCount }, (): Cell => null)
    );
    this.ui.renderBoard(this.cellCount);
  }

  private tick(): void {
    if (this.character.position) {
      this.statistics.misses++;
      this.removeCharacter();
      this.ui.updateStatistics(this.statistics);

      if (this.statistics.misses >= settings.maxMisses) {
        this.gameOver();
        return;
      }
    }

    if (this.statistics.score >= 5) {
      this.gameOver();
      return;
    }

    const position = this.spawnCharacter();

    if (position) {
      this.ui.placeCharacter(position);
    }
  }

  private spawnCharacter(): Position | null {
    const candidates: Position[] = [];
    for (let row = 0; row < this.cellCount; row++) {
      for (let col = 0; col < this.cellCount; col++) {
        const isLast = this.lastPosition?.row === row && this.lastPosition?.col === col;
        if (this.board[row][col] === null && !isLast) {
          candidates.push({ row, col });
        }
      }
    }
    if (candidates.length === 0) return null;

    const next = candidates[Math.floor(Math.random() * candidates.length)];
    this.board[next.row][next.col] = this.character;
    this.character.setPosition(next);
    this.lastPosition = next;
    return next;
  }

  private removeCharacter(): void {
    const pos = this.character.position;
    if (pos) this.board[pos.row][pos.col] = null;
    this.character.clearPosition();
    this.ui.removeCharacter();
  }

  private handleHit(): void {
    if (!this.character.position) return;
    this.statistics.score++;
    this.removeCharacter();
    this.ui.updateStatistics(this.statistics);
  }

  private gameOver(): void {
    this.stopLoop();
  }

  public startLoop(interval: number): void {
    this.stopLoop();
    this.tick();
    this.timerId = setInterval(() => this.tick(), interval);
  }

  public stopLoop(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}
