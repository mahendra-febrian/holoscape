import * as Phaser from "phaser";
import { Player } from "../entities/Player";
import { HologramBarrier } from "../entities/HologramBarrier";
import { Coin } from "../entities/Coin";
import { Enemy, EnemyBehavior } from "../entities/Enemy";
import { ScoreSystem } from "../systems/ScoreSystem";
import { GameConfig, CyberpunkColors } from "../config/GameConfig";
import { LevelManager } from "../systems/LevelManager";
import { LevelSystem } from "../systems/LevelSystem";
import { ParticleSystem } from "../components/ParticleSystem";

export class Game extends Phaser.Scene {
  private player: Player;
  private levelManager: LevelManager;
  private levelSystem: LevelSystem;
  private particleSystem: ParticleSystem;
  private hologramBarriers: HologramBarrier[];
  private coins: Phaser.Physics.Arcade.StaticGroup;
  private enemies: Enemy[];
  private scoreSystem: ScoreSystem;
  private parallaxLayers: Phaser.GameObjects.Image[] = [];
  private environmentDecorations: Phaser.GameObjects.Image[] = [];
  private controlsText: Phaser.GameObjects.Text;
  private energyBar: Phaser.GameObjects.Graphics;
  private energyText: Phaser.GameObjects.Text;
  private scoreText: Phaser.GameObjects.Text;
  private levelText: Phaser.GameObjects.Text;
  private completionThreshold: number = 50; // Distance to level end to trigger completion
  private startLevelKey: string = "level_1";
  private isPaused: boolean = false;
  // Ambient effect emitters
  private ambientNeonDust: Phaser.GameObjects.Particles.ParticleEmitter | null =
    null;
  private hologramSparkles: Phaser.GameObjects.Particles.ParticleEmitter | null =
    null;
  private windTrails: Phaser.GameObjects.Particles.ParticleEmitter | null =
    null;
  // Hologram visual feedback
  private hologramFlashOverlay: Phaser.GameObjects.Graphics | null = null;
  private wasHologramActive: boolean = false;

  constructor() {
    super("Game");
  }

  init(data: { levelKey?: string }) {
    console.log("Game Scene: Init with data:", data);
    // Store the level key if provided, otherwise use default
    this.startLevelKey = data?.levelKey || "level_1";
    console.log("Game Scene: Will load level:", this.startLevelKey);
  }

  create() {
    console.log("Game Scene: Creating game world");

    // Create complex 4+ layer parallax background system
    this.createParallaxBackground();

    // Initialize level manager and level system
    this.levelManager = new LevelManager(this);
    this.levelSystem = new LevelSystem(this, this.levelManager);

    // Initialize particle system
    this.particleSystem = new ParticleSystem(this);

    // Initialize ambient visual effects
    this.initializeAmbientEffects();

    // Load the specified level
    this.levelSystem.loadLevel(this.startLevelKey);

    // Create environment decorations (purely visual)
    this.createEnvironmentDecorations();

    // Create hologram barriers
    this.createHologramBarriers();

    // Create coins
    this.createCoins();

    // Create score system
    this.scoreSystem = new ScoreSystem();

    // Create player
    this.createPlayer();

    // Create enemies (after player so they can reference it)
    this.createEnemies();

    // Set up camera
    this.setupCamera();

    // Add controls instructions
    this.createControlsText();

    // Create energy bar UI
    this.createEnergyBar();

    // Create score UI
    this.createScoreUI();

    // Create level indicator UI
    this.createLevelUI();

    // Add collision between player and tilemap ground
    const groundLayer = this.levelManager.getGroundLayer();
    if (groundLayer) {
      this.physics.add.collider(this.player, groundLayer);
    }

    // Add collision between player and hologram barriers
    this.physics.add.collider(this.player, this.hologramBarriers);

    // Add overlap between player and coins
    this.physics.add.overlap(
      this.player,
      this.coins,
      this.handleCoinCollection,
      undefined,
      this,
    );

    // Add collision between player and enemies
    this.physics.add.collider(
      this.player,
      this.enemies,
      this.handleEnemyCollision,
      undefined,
      this,
    );

    // Set up pause key bindings
    this.setupPauseControls();

    console.log("Game Scene: Game world created successfully");
  }

  private createParallaxBackground(): void {
    // Layer 1 (farthest): Mountain background with slowest parallax (0.1x)
    const mountainBg = this.add.image(512, 600, "mountain_bg");
    mountainBg.setOrigin(0.5, 1); // Bottom-centered origin
    mountainBg.setScrollFactor(0.1);
    mountainBg.setDepth(0);
    mountainBg.setScale(0.8); // Scale down mountain background
    this.parallaxLayers.push(mountainBg);

    // Layer 2 (far): Coral cloud elements with medium-slow parallax (0.3x)
    const cloudLayer = this.add.image(512, 200, "coral_cloud");
    cloudLayer.setOrigin(0.5);
    cloudLayer.setScrollFactor(0.3);
    cloudLayer.setDepth(1);
    cloudLayer.setAlpha(1.0);
    cloudLayer.setScale(0.5); // Scale down clouds
    this.parallaxLayers.push(cloudLayer);

    // Layer 3 (mid): Distant buildings with medium parallax (0.5x)
    const distantBuilding = this.add.image(200, 650, "office");
    distantBuilding.setOrigin(0.5, 1); // Bottom-centered origin
    distantBuilding.setScrollFactor(0.5);
    distantBuilding.setDepth(2);
    distantBuilding.setAlpha(1.0);
    distantBuilding.setScale(0.4); // Scale down buildings
    this.parallaxLayers.push(distantBuilding);

    const distantBuilding2 = this.add.image(800, 650, "stone_tower");
    distantBuilding2.setOrigin(0.5, 1); // Bottom-centered origin
    distantBuilding2.setScrollFactor(0.5);
    distantBuilding2.setDepth(2);
    distantBuilding2.setAlpha(1.0);
    distantBuilding2.setScale(0.4); // Scale down buildings
    this.parallaxLayers.push(distantBuilding2);

    // Layer 4 (near-mid): Trees and nature elements with faster parallax (0.7x)
    const treeLayer = this.add.image(150, 680, "pine_tree");
    treeLayer.setOrigin(0.5, 1); // Bottom-centered origin
    treeLayer.setScrollFactor(0.7);
    treeLayer.setDepth(3);
    treeLayer.setAlpha(1.0);
    treeLayer.setScale(0.3); // Scale down trees
    this.parallaxLayers.push(treeLayer);

    const treeLayer2 = this.add.image(900, 680, "bonsai_tree");
    treeLayer2.setOrigin(0.5, 1); // Bottom-centered origin
    treeLayer2.setScrollFactor(0.7);
    treeLayer2.setDepth(3);
    treeLayer2.setAlpha(1.0);
    treeLayer2.setScale(0.3); // Scale down trees
    this.parallaxLayers.push(treeLayer2);

    // Layer 5 (near): Foreground props with fastest parallax (0.9x)
    const foregroundProp = this.add.image(100, 700, "streetlight");
    foregroundProp.setOrigin(0.5, 1); // Bottom-centered origin
    foregroundProp.setScrollFactor(0.9);
    foregroundProp.setDepth(4);
    foregroundProp.setAlpha(1.0);
    foregroundProp.setScale(0.3); // Scale down props
    this.parallaxLayers.push(foregroundProp);

    const foregroundProp2 = this.add.image(950, 700, "billboard_sign");
    foregroundProp2.setOrigin(0.5, 1); // Bottom-centered origin
    foregroundProp2.setScrollFactor(0.9);
    foregroundProp2.setDepth(4);
    foregroundProp2.setAlpha(1.0);
    foregroundProp2.setScale(0.3); // Scale down props
    this.parallaxLayers.push(foregroundProp2);

    console.log("Game Scene: Created 4+ layer parallax background system");
  }

  private createEnvironmentDecorations(): void {
    const currentLevel = this.levelSystem.getCurrentLevelIndex();

    // Create different decoration themes per level
    switch (currentLevel) {
      case 0: // Level 1: Urban cyberpunk theme
        this.createUrbanDecorations();
        break;
      case 1: // Level 2: Nature-meets-tech theme
        this.createNatureTechDecorations();
        break;
      case 2: // Level 3: Mixed cyberpunk environment
        this.createMixedCyberpunkDecorations();
        break;
    }

    console.log("Game Scene: Created environment decorations");
  }

  private createUrbanDecorations(): void {
    // Urban cyberpunk theme with buildings, streetlights, billboards
    const buildings = [
      { x: 150, y: 700, texture: "office", depth: 5, scroll: 0.8 },
      { x: 350, y: 700, texture: "storefront", depth: 5, scroll: 0.8 },
      { x: 600, y: 700, texture: "stone_tower", depth: 5, scroll: 0.8 },
      { x: 850, y: 700, texture: "office", depth: 5, scroll: 0.8 },
    ];

    const props = [
      { x: 100, y: 700, texture: "streetlight", depth: 6, scroll: 0.9 },
      { x: 300, y: 700, texture: "billboard_sign", depth: 6, scroll: 0.9 },
      { x: 500, y: 700, texture: "streetlight", depth: 6, scroll: 0.9 },
      { x: 700, y: 700, texture: "billboard_sign", depth: 6, scroll: 0.9 },
      { x: 900, y: 700, texture: "streetlight", depth: 6, scroll: 0.9 },
    ];

    this.placeDecorations(buildings);
    this.placeDecorations(props);
  }

  private createNatureTechDecorations(): void {
    // Nature-meets-tech theme with trees, rocks, and cyber elements
    const nature = [
      { x: 120, y: 700, texture: "pine_tree", depth: 5, scroll: 0.7 },
      { x: 280, y: 700, texture: "bonsai_tree", depth: 5, scroll: 0.7 },
      { x: 450, y: 700, texture: "pine_tree", depth: 5, scroll: 0.7 },
      { x: 620, y: 700, texture: "bonsai_tree", depth: 5, scroll: 0.7 },
      { x: 800, y: 700, texture: "pine_tree", depth: 5, scroll: 0.7 },
    ];

    const props = [
      { x: 200, y: 700, texture: "boulder_rock", depth: 6, scroll: 0.8 },
      { x: 400, y: 700, texture: "park_bench", depth: 6, scroll: 0.8 },
      { x: 600, y: 700, texture: "boulder_rock", depth: 6, scroll: 0.8 },
      { x: 800, y: 700, texture: "park_bench", depth: 6, scroll: 0.8 },
    ];

    this.placeDecorations(nature);
    this.placeDecorations(props);
  }

  private createMixedCyberpunkDecorations(): void {
    // Mixed cyberpunk environment with variety of elements
    const mixed = [
      { x: 100, y: 700, texture: "office", depth: 5, scroll: 0.7 },
      { x: 250, y: 700, texture: "pine_tree", depth: 5, scroll: 0.7 },
      { x: 400, y: 700, texture: "storefront", depth: 5, scroll: 0.7 },
      { x: 550, y: 700, texture: "bonsai_tree", depth: 5, scroll: 0.7 },
      { x: 700, y: 700, texture: "stone_tower", depth: 5, scroll: 0.7 },
      { x: 850, y: 700, texture: "pine_tree", depth: 5, scroll: 0.7 },
    ];

    const foreground = [
      { x: 150, y: 700, texture: "streetlight", depth: 6, scroll: 0.9 },
      { x: 350, y: 700, texture: "bus_stop_shelter", depth: 6, scroll: 0.9 },
      { x: 550, y: 700, texture: "billboard_sign", depth: 6, scroll: 0.9 },
      { x: 750, y: 700, texture: "streetlight", depth: 6, scroll: 0.9 },
    ];

    this.placeDecorations(mixed);
    this.placeDecorations(foreground);
  }

  private placeDecorations(
    decorations: Array<{
      x: number;
      y: number;
      texture: string;
      depth: number;
      scroll: number;
    }>,
  ): void {
    decorations.forEach((decor) => {
      const sprite = this.add.image(decor.x, decor.y, decor.texture);
      sprite.setOrigin(0.5, 1);
      sprite.setDepth(decor.depth);
      sprite.setScrollFactor(decor.scroll);
      sprite.setAlpha(1.0); // Full opacity for clear visibility
      sprite.setScale(0.4); // Scale down decorations to appropriate size

      // Add subtle neon glow for cyberpunk effect
      if (
        decor.texture === "streetlight" ||
        decor.texture === "billboard_sign"
      ) {
        sprite.setTint(0x00ffff); // Cyan tint for cyberpunk elements
      }

      // Store for cleanup
      this.environmentDecorations.push(sprite);
    });
  }

  private createHologramBarriers(): void {
    this.hologramBarriers = [];

    // Get hologram barrier configurations from level manager
    const barrierConfigs = this.levelManager.getHologramBarrierConfigs();

    // Create hologram barriers that block normal movement but can be passed in hologram mode
    barrierConfigs.forEach((config) => {
      const barrier = new HologramBarrier(
        this,
        config.x,
        config.y,
        config.texture,
      );
      barrier.setBarrierSize(config.width, config.height);
      this.hologramBarriers.push(barrier);
    });

    console.log("Game Scene: Created hologram barriers");
  }

  private createCoins(): void {
    this.coins = this.physics.add.staticGroup();

    // Get coin spawn configurations from level manager
    const coinSpawns = this.levelManager.getCoinSpawns();

    // Create coins scattered around the level
    coinSpawns.forEach((pos) => {
      const coin = Coin.create(this, pos.x, pos.y);
      this.coins.add(coin);
    });

    console.log("Game Scene: Created coins");
  }

  private createEnemies(): void {
    this.enemies = [];

    // Get enemy spawn configurations from level manager
    const enemySpawns = this.levelManager.getEnemySpawns();

    // Create enemies with different behaviors
    enemySpawns.forEach((config) => {
      const behavior = this.parseEnemyBehavior(config.behavior);
      const enemy = new Enemy(
        this,
        config.x,
        config.y,
        config.texture,
        config.patrolDistance,
        behavior,
      );

      // Set player reference for chasing enemies
      if (behavior === EnemyBehavior.CHASING) {
        enemy.setPlayer(this.player);
      }

      this.enemies.push(enemy);
    });

    console.log("Game Scene: Created enemies with different behaviors");
  }

  private parseEnemyBehavior(behaviorString: string): EnemyBehavior {
    switch (behaviorString.toLowerCase()) {
      case "patrol":
        return EnemyBehavior.PATROL;
      case "flying":
        return EnemyBehavior.FLYING;
      case "chasing":
        return EnemyBehavior.CHASING;
      case "stationary":
        return EnemyBehavior.STATIONARY;
      default:
        return EnemyBehavior.PATROL;
    }
  }

  private handleEnemyCollision(_player: any, _enemy: any): void {
    console.log("Game Scene: Player hit enemy, game over");
    this.scene.start("GameOver");
  }

  private handleCoinCollection(_player: any, coin: any): void {
    if (!Coin.isCollected(coin)) {
      Coin.collect(coin);
      this.scoreSystem.addCoins(1);
      // Create particle effect at coin position
      this.particleSystem.createCoinCollectionParticles(coin.x, coin.y);
      console.log(
        "Game Scene: Coin collected, score:",
        this.scoreSystem.getScore(),
      );
    }
  }

  private createPlayer(): void {
    const startPos = this.levelManager.getPlayerStartPosition();
    this.player = new Player(this, startPos.x, startPos.y, this.particleSystem);
    console.log(
      "Game Scene: Player created at position",
      startPos.x,
      startPos.y,
    );
  }

  private setupCamera(): void {
    // Enable camera following with smooth lerp
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08, 0, 100);

    // Set camera bounds based on tilemap dimensions
    const tilemap = this.levelManager.getTilemap();
    if (tilemap) {
      const mapWidth = tilemap.width * GameConfig.WORLD.TILE_SIZE;
      const mapHeight = tilemap.height * GameConfig.WORLD.TILE_SIZE;
      this.cameras.main.setBounds(0, 0, mapWidth, mapHeight);
      console.log(`Game Scene: Camera bounds set to ${mapWidth}x${mapHeight}`);
    } else {
      // Fallback to game dimensions
      this.cameras.main.setBounds(
        0,
        0,
        GameConfig.GAME_WIDTH,
        GameConfig.GAME_HEIGHT,
      );
      console.log(
        "Game Scene: Camera bounds set to game dimensions (fallback)",
      );
    }

    // Set zoom for smooth camera feel
    this.cameras.main.setZoom(1);

    console.log("Game Scene: Camera setup complete with parallax support");
  }

  private createControlsText(): void {
    this.controlsText = this.add.text(
      20,
      20,
      "Controls:\n" +
        "A/D - Move Left/Right\n" +
        "Space/W - Jump\n" +
        "Shift/S - Crouch\n" +
        "E - Toggle Hologram Mode\n" +
        "Double-tap A/D - Dash\n" +
        "Double-tap Space - Double Jump\n" +
        "ESC/P - Pause\n" +
        "Click to return to menu",
      {
        fontFamily: "Arial",
        fontSize: "16px",
        color: "#ffffff",
        backgroundColor: "#000000",
        padding: { x: 10, y: 10 },
      },
    );
    this.controlsText.setScrollFactor(0); // Keep text fixed on screen
    this.controlsText.setDepth(100);

    // Click to return to menu
    this.input.once("pointerdown", () => {
      console.log("Game Scene: Returning to main menu");
      this.scene.start("MainMenu");
    });
  }

  private setupPauseControls(): void {
    // Handle ESC key to pause
    if (this.input.keyboard) {
      this.input.keyboard.on("keydown-ESC", () => {
        this.togglePause();
      });

      // Handle P key to pause
      this.input.keyboard.on("keydown-P", () => {
        this.togglePause();
      });
    }

    console.log("Game Scene: Pause controls set up");
  }

  private togglePause(): void {
    if (this.isPaused) {
      // Resume game
      this.scene.resume("Game");
      this.scene.stop("Pause");
      this.isPaused = false;
      console.log("Game Scene: Game resumed");
    } else {
      // Pause game
      this.scene.pause("Game");
      this.scene.launch("Pause");
      this.isPaused = true;
      console.log("Game Scene: Game paused");
    }
  }

  private createEnergyBar(): void {
    // Create energy bar container
    this.energyBar = this.add.graphics();
    this.energyBar.setScrollFactor(0); // Keep fixed on screen
    this.energyBar.setDepth(100);

    // Create energy text
    this.energyText = this.add.text(
      GameConfig.GAME_WIDTH - 120,
      20,
      "Hologram Energy",
      {
        fontFamily: "Arial",
        fontSize: "14px",
        color: "#00ffff",
        backgroundColor: "#000000",
        padding: { x: 5, y: 5 },
      },
    );
    this.energyText.setScrollFactor(0);
    this.energyText.setDepth(100);

    console.log("Game Scene: Created energy bar UI");
  }

  private updateEnergyBar(): void {
    const hologramSystem = this.player.getHologramSystem();
    const energy = hologramSystem.getEnergyPercentage();
    const barWidth = 100;
    const barHeight = 10;
    const x = GameConfig.GAME_WIDTH - 120;
    const y = 50;

    // Clear previous graphics
    this.energyBar.clear();

    // Draw background bar
    this.energyBar.fillStyle(0x333333);
    this.energyBar.fillRect(x, y, barWidth, barHeight);

    // Draw energy bar
    const energyColor = hologramSystem.getIsActive() ? 0x00ffff : 0x00ff00;
    this.energyBar.fillStyle(energyColor);
    this.energyBar.fillRect(x, y, (energy / 100) * barWidth, barHeight);

    // Draw border
    this.energyBar.lineStyle(2, 0xffffff);
    this.energyBar.strokeRect(x, y, barWidth, barHeight);

    // Update text
    this.energyText.setText(`Hologram: ${Math.round(energy)}%`);
  }

  private createScoreUI(): void {
    // Create score text
    this.scoreText = this.add.text(
      20,
      GameConfig.GAME_HEIGHT - 50,
      "Score: 0",
      {
        fontFamily: "Arial",
        fontSize: "20px",
        color: "#ffff00",
        backgroundColor: "#000000",
        padding: { x: 10, y: 5 },
      },
    );
    this.scoreText.setScrollFactor(0);
    this.scoreText.setDepth(100);

    console.log("Game Scene: Created score UI");
  }

  private updateScoreUI(): void {
    this.scoreText.setText(`Score: ${this.scoreSystem.getScore()}`);
  }

  private createLevelUI(): void {
    this.levelText = this.add.text(
      GameConfig.GAME_WIDTH / 2,
      20,
      `Level ${this.levelSystem.getCurrentLevelIndex() + 1}/${this.levelSystem.getTotalLevels()}`,
      {
        fontFamily: "Arial",
        fontSize: "18px",
        color: "#ffffff",
        backgroundColor: "#000000",
        padding: { x: 10, y: 5 },
      },
    );
    this.levelText.setOrigin(0.5);
    this.levelText.setScrollFactor(0);
    this.levelText.setDepth(100);

    console.log("Game Scene: Created level UI");
  }

  private updateLevelUI(): void {
    this.levelText.setText(
      `Level ${this.levelSystem.getCurrentLevelIndex() + 1}/${this.levelSystem.getTotalLevels()}`,
    );
  }

  private checkLevelCompletion(): void {
    const levelEnd = this.levelManager.getLevelEndPosition();
    const distance = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      levelEnd.x,
      levelEnd.y,
    );

    if (distance < this.completionThreshold) {
      console.log("Game Scene: Level completion detected");
      this.handleLevelCompletion();
    }
  }

  private handleLevelCompletion(): void {
    // Mark current level as complete
    this.levelSystem.completeCurrentLevel();

    // Check if there's a next level
    if (this.levelSystem.nextLevel()) {
      // Transition to next level
      this.transitionToNextLevel();
    } else {
      // Game complete - show victory scene
      console.log("Game Scene: All levels completed, showing victory");
      this.scene.start("Victory", { score: this.scoreSystem.getScore() });

      // Update MainMenu progress when completing all levels
      const mainMenuScene = this.scene.get("MainMenu") as any;
      if (mainMenuScene && mainMenuScene.updateLevelUI) {
        mainMenuScene.updateLevelUI();
      }
    }
  }

  private transitionToNextLevel(): void {
    console.log("Game Scene: Transitioning to next level");

    // Clean up current level entities
    this.cleanupCurrentLevel();

    // Recreate level entities with new level data
    this.createEnvironmentDecorations();
    this.createHologramBarriers();
    this.createCoins();
    this.createPlayer();
    this.createEnemies();

    // Reinitialize ambient effects for new level
    this.initializeAmbientEffects();

    // Update camera bounds for new level
    this.setupCamera();

    // Update UI
    this.updateLevelUI();

    // Re-establish collisions
    const groundLayer = this.levelManager.getGroundLayer();
    if (groundLayer) {
      this.physics.add.collider(this.player, groundLayer);
    }

    this.physics.add.collider(this.player, this.hologramBarriers);
    this.physics.add.overlap(
      this.player,
      this.coins,
      this.handleCoinCollection,
      undefined,
      this,
    );
    this.physics.add.collider(
      this.player,
      this.enemies,
      this.handleEnemyCollision,
      undefined,
      this,
    );

    // Reset pause state
    this.isPaused = false;

    console.log("Game Scene: Level transition complete");
  }

  private cleanupCurrentLevel(): void {
    console.log("Game Scene: Cleaning up current level entities");

    // Destroy hologram barriers
    this.hologramBarriers.forEach((barrier) => {
      barrier.destroy();
    });
    this.hologramBarriers = [];

    // Destroy coins
    this.coins.clear(true, true);

    // Destroy enemies
    this.enemies.forEach((enemy) => {
      enemy.destroy();
    });
    this.enemies = [];

    // Destroy player
    if (this.player) {
      this.player.destroy();
    }

    // Clean up environment decorations
    this.cleanupEnvironmentDecorations();

    // Clean up ambient effects
    this.cleanupAmbientEffects();

    // Note: Particle system is not destroyed as it's shared across the scene

    console.log("Game Scene: Cleanup complete");
  }

  private cleanupEnvironmentDecorations(): void {
    // Remove all decoration sprites (depth 5-6)
    const decorations = this.children.list.filter(
      (child) =>
        child instanceof Phaser.GameObjects.Image &&
        (child.depth === 5 || child.depth === 6),
    );

    decorations.forEach((decor) => {
      decor.destroy();
    });
  }

  private initializeAmbientEffects(): void {
    if (!GameConfig.VISUAL_EFFECTS.PERFORMANCE.ENABLE_AMBIENT_EFFECTS) {
      console.log("Game Scene: Ambient effects disabled by configuration");
      return;
    }

    // Create ambient neon dust
    this.ambientNeonDust = this.particleSystem.createAmbientNeonDust();

    // Create wind trails
    this.windTrails = this.particleSystem.createWindTrails();

    console.log("Game Scene: Ambient effects initialized");
  }

  private updateAmbientEffects(): void {
    if (!GameConfig.VISUAL_EFFECTS.PERFORMANCE.ENABLE_AMBIENT_EFFECTS) {
      return;
    }

    // Update hologram sparkles based on player state
    if (this.player && this.player.isHologramActive()) {
      if (!this.hologramSparkles) {
        this.hologramSparkles = this.particleSystem.createHologramSparkles(
          this.player.x,
          this.player.y,
        );
      } else {
        // Update sparkle position to follow player
        this.hologramSparkles.setPosition(this.player.x, this.player.y);
      }
    } else {
      if (this.hologramSparkles) {
        this.hologramSparkles.destroy();
        this.hologramSparkles = null;
      }
    }
  }

  private cleanupAmbientEffects(): void {
    if (this.ambientNeonDust) {
      this.ambientNeonDust.destroy();
      this.ambientNeonDust = null;
    }
    if (this.hologramSparkles) {
      this.hologramSparkles.destroy();
      this.hologramSparkles = null;
    }
    if (this.windTrails) {
      this.windTrails.destroy();
      this.windTrails = null;
    }
    if (this.hologramFlashOverlay) {
      this.hologramFlashOverlay.destroy();
      this.hologramFlashOverlay = null;
    }

    console.log("Game Scene: Ambient effects cleaned up");
  }

  private triggerHologramActivationFlash(): void {
    // Create flash overlay
    this.hologramFlashOverlay = this.add.graphics();
    this.hologramFlashOverlay.setScrollFactor(0);
    this.hologramFlashOverlay.setDepth(1000);
    this.hologramFlashOverlay.fillStyle(CyberpunkColors.PRIMARY_CYAN, 0.3);
    this.hologramFlashOverlay.fillRect(
      0,
      0,
      GameConfig.GAME_WIDTH,
      GameConfig.GAME_HEIGHT,
    );

    // Fade out the flash
    this.tweens.add({
      targets: this.hologramFlashOverlay,
      alpha: 0,
      duration: GameConfig.VISUAL_EFFECTS.HOLOGRAM_FEEDBACK.FLASH_DURATION,
      onComplete: () => {
        if (this.hologramFlashOverlay) {
          this.hologramFlashOverlay.destroy();
          this.hologramFlashOverlay = null;
        }
      },
    });

    console.log("Game Scene: Hologram activation flash triggered");
  }

  private updateBackgroundColorShift(): void {
    if (!this.player) return;

    const isHologramActive = this.player.isHologramActive();

    // Apply subtle color shift to parallax layers
    this.parallaxLayers.forEach((layer) => {
      if (isHologramActive) {
        layer.setTint(0x9900ff); // Subtle purple tint
        layer.setAlpha(0.9); // Slightly reduce opacity for hologram effect
      } else {
        layer.clearTint();
        layer.setAlpha(1.0); // Restore full opacity
      }
    });
  }

  private pulseEnergyBarGlow(): void {
    if (!this.player || !this.player.isHologramActive()) {
      return;
    }

    // Create a pulse effect on the energy bar
    this.tweens.add({
      targets: this.energyBar,
      alpha: 1.2,
      duration: GameConfig.VISUAL_EFFECTS.HOLOGRAM_FEEDBACK.UI_PULSE_DURATION,
      yoyo: true,
      repeat: 1,
    });
  }

  update(time: number, delta: number): void {
    if (this.player) {
      this.player.update(time, delta);

      // Update hologram barriers based on player state
      const playerIsHologram = this.player.isHologramActive();
      this.hologramBarriers.forEach((barrier) => {
        barrier.updateBarrierState(playerIsHologram);
      });

      // Update ambient effects
      this.updateAmbientEffects();

      // Handle hologram visual feedback
      if (playerIsHologram && !this.wasHologramActive) {
        this.triggerHologramActivationFlash();
        this.pulseEnergyBarGlow();
      }
      this.wasHologramActive = playerIsHologram;

      // Update background color shift
      this.updateBackgroundColorShift();

      // Update coins animation
      const coins = this.coins.getChildren() as Phaser.Physics.Arcade.Sprite[];
      coins.forEach((coin) => {
        if (coin && coin.active) {
          Coin.updateAnimation(coin, time);
        }
      });

      // Update enemies
      this.enemies.forEach((enemy) => {
        enemy.update(delta, time);
      });

      // Update energy bar UI
      this.updateEnergyBar();

      // Update score UI
      this.updateScoreUI();

      // Check for level completion
      this.checkLevelCompletion();
    }
  }
}
