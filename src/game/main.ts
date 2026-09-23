import { Boot } from "./scenes/Boot";
import { GameOver } from "./scenes/GameOver";
import { Game as MainGame } from "./scenes/Game";
import { MainMenu } from "./scenes/MainMenu";
import { Victory } from "./scenes/Victory";
import { Pause } from "./scenes/Pause";
import * as Phaser from "phaser";
import { Preloader } from "./scenes/Preloader";
import { GameConfig } from "./config/GameConfig";

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GameConfig.GAME_WIDTH,
  height: GameConfig.GAME_HEIGHT,
  parent: "game-container",
  backgroundColor: "#028af8",
  physics: {
    default: "arcade",
    arcade: {
      gravity: {
        x: GameConfig.PHYSICS.GRAVITY_X,
        y: GameConfig.PHYSICS.GRAVITY_Y,
      },
      debug: false,
    },
  },
  scene: [Boot, Preloader, MainMenu, MainGame, GameOver, Victory, Pause],
};

const StartGame = (parent: string) => {
  return new Phaser.Game({ ...config, parent });
};

export default StartGame;
