import * as Phaser from "phaser";

export class Preloader extends Phaser.Scene {
  constructor() {
    super("Preloader");
  }

  init() {
    //  We loaded this image in our Boot Scene, so we can display it here
    this.add.image(512, 384, "background");

    //  A simple progress bar. This is the outline of the bar.
    this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

    //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
    const bar = this.add.rectangle(512 - 230, 384, 4, 28, 0xffffff);

    //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
    this.load.on("progress", (progress: number) => {
      //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
      bar.width = 4 + 460 * progress;
    });
  }

  preload() {
    //  Load the assets for the game
    this.load.setPath("assets");

    // Load UI assets
    this.load.image("logo", "logo.png");
    this.load.image("game_over", "ui/game_over_neon.png");

    // Load player character assets
    this.load.image("player_idle", "characters/players/idle.png");

    // Load player run animation frames
    this.load.image("player_run1", "characters/players/run/run1.png");
    this.load.image("player_run2", "characters/players/run/run2.png");

    // Load player climb animation frames
    this.load.image("player_climb1", "characters/players/climb/climb1.png");
    this.load.image("player_climb2", "characters/players/climb/climb2.png");
    this.load.image("player_climb3", "characters/players/climb/climb3.png");
    this.load.image("player_climb4", "characters/players/climb/climb4.png");

    // Load environment tiles
    this.load.image("platform", "environment/tiles/platform_tile.png");
    this.load.image("brick_tile", "environment/tiles/brick_tile.png");
    this.load.image(
      "pink_brick_tile",
      "environment/tiles/pink_purple_brick_tile.png",
    );

    // Load background
    this.load.image(
      "mountain_bg",
      "environment/nature/mountain_background.png",
    );

    // Load environment buildings (for cyberpunk decoration)
    this.load.image("office", "environment/buildings/office.png");
    this.load.image("stone_tower", "environment/buildings/stone_tower.png");
    this.load.image("storefront", "environment/buildings/storefront.png");

    // Load environment nature (for cyberpunk decoration)
    this.load.image("bonsai_tree", "environment/nature/bonsai_tree.png");
    this.load.image("boulder_rock", "environment/nature/boulder_rock.png");
    this.load.image("coral_cloud", "environment/nature/coral_cloud.png");
    this.load.image("foliage_bushes", "environment/nature/foliage_bushes.png");
    this.load.image("pine_tree", "environment/nature/pine_tree.png");

    // Load environment props (for cyberpunk decoration)
    this.load.image("billboard_sign", "environment/props/billboard_sign.png");
    this.load.image("bus", "environment/props/bus.png");
    this.load.image(
      "bus_stop_shelter",
      "environment/props/bus_stop_shelter.png",
    );
    this.load.image("car", "environment/props/car.png");
    this.load.image("ladder", "environment/props/ladder.png");
    this.load.image("park_bench", "environment/props/park_bench.png");
    this.load.image("streetlight", "environment/props/streetlight.png");

    // Load items
    this.load.image("coin", "items/coin.png");

    // Load all enemy assets
    this.load.image("enemy_ghost", "characters/enemies/ghost.png");
    this.load.image("enemy_cloud", "characters/enemies/cloud.png");
    this.load.image("enemy_mecha", "characters/enemies/mecha.png");
    this.load.image("enemy_pumpkin", "characters/enemies/pumpkin.png");
    this.load.image("enemy_space", "characters/enemies/space.png");
    this.load.image("enemy_turnip", "characters/enemies/turnip.png");

    // Load tilemap assets
    this.load.image("tileset", "environment/tiles/platform_tile.png");
    this.load.tilemapTiledJSON("level_1", "levels/level_1.json");
    this.load.tilemapTiledJSON("level_2", "levels/level_2.json");
    this.load.tilemapTiledJSON("level_3", "levels/level_3.json");
  }

  create() {
    //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
    //  For example, you can define global animations here, so we can use them in other scenes.

    //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
    this.scene.start("MainMenu");
  }
}
