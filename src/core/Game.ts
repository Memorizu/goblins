import GameController from './GameController';
import settings from "../settings"


export default class Game {
  private controller: GameController;

  constructor(controller: GameController) {
    this.controller = controller;
  }

  public startGame() {
    this.controller.generateBoard();
    this.controller.startLoop(settings.spawnDuration);
  }
}
