import GameController from './core/GameController';
import Game from './core/Game';
import settings from './settings';


function startGame() {
  const controller = new GameController(settings.boardSize);
  const game = new Game(controller);

  game.startGame();
}

startGame();
