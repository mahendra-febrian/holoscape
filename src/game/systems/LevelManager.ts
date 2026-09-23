/**
 * Level Manager
 * Handles tilemap loading, parsing, and management for game levels
 */

import * as Phaser from "phaser";
import { GameConfig } from "../config/GameConfig";

export interface LevelConfig {
  key: string;
  tilemapKey: string;
  tilesetKey: string;
  startTileX: number;
  startTileY: number;
  endTileX: number;
  endTileY: number;
  enemySpawns: EnemySpawnConfig[];
  coinSpawns: CoinSpawnConfig[];
  hologramBarrierConfigs: HologramBarrierConfig[];
}

export interface EnemySpawnConfig {
  x: number;
  y: number;
  texture: string;
  patrolDistance: number;
  behavior: string;
}

export interface CoinSpawnConfig {
  x: number;
  y: number;
}

export interface HologramBarrierConfig {
  x: number;
  y: number;
  width: number;
  height: number;
  texture: string;
}

export class LevelManager {
  private scene: Phaser.Scene;
  private tilemap: Phaser.Tilemaps.Tilemap | null = null;
  private groundLayer: Phaser.Tilemaps.TilemapLayer | null = null;
  private currentLevelConfig: LevelConfig | null = null;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    console.log("LevelManager: Initialized");
  }

  /**
   * Load a level from configuration
   * @param config Level configuration
   */
  loadLevel(config: LevelConfig): void {
    console.log(`LevelManager: Loading level ${config.key}`);
    this.currentLevelConfig = config;

    // Create tilemap from JSON data
    this.tilemap = this.scene.make.tilemap({ key: config.tilemapKey });

    // Add tileset image (tileset name must match the name in Tiled JSON)
    const tileset = this.tilemap.addTilesetImage(
      "tiles", // This must match the tileset name in the JSON file
      config.tilesetKey,
      GameConfig.WORLD.TILE_SIZE,
      GameConfig.WORLD.TILE_SIZE,
    );

    if (!tileset) {
      console.error(`LevelManager: Failed to add tileset ${config.tilesetKey}`);
      return;
    }

    // Create ground layer
    const layer = this.tilemap.createLayer("ground", tileset);

    if (!layer) {
      console.error("LevelManager: Failed to create ground layer");
      return;
    }

    // Cast to TilemapLayer if it's not a GPU layer
    this.groundLayer = layer as Phaser.Tilemaps.TilemapLayer;

    // Set collision for the ground layer
    this.groundLayer.setCollisionByProperty({ collides: true });

    console.log(`LevelManager: Level ${config.key} loaded successfully`);
  }

  /**
   * Get the ground layer for collision
   */
  getGroundLayer(): Phaser.Tilemaps.TilemapLayer | null {
    return this.groundLayer;
  }

  /**
   * Get the tilemap instance
   */
  getTilemap(): Phaser.Tilemaps.Tilemap | null {
    return this.tilemap;
  }

  /**
   * Get current level configuration
   */
  getCurrentLevelConfig(): LevelConfig | null {
    return this.currentLevelConfig;
  }

  /**
   * Get player start position in world coordinates
   */
  getPlayerStartPosition(): { x: number; y: number } {
    if (!this.currentLevelConfig || !this.tilemap) {
      return { x: 100, y: 100 };
    }

    const tileX = this.currentLevelConfig.startTileX;
    const tileY = this.currentLevelConfig.startTileY;

    return {
      x: tileX * GameConfig.WORLD.TILE_SIZE,
      y: tileY * GameConfig.WORLD.TILE_SIZE,
    };
  }

  /**
   * Get level end position in world coordinates
   */
  getLevelEndPosition(): { x: number; y: number } {
    if (!this.currentLevelConfig || !this.tilemap) {
      return { x: 500, y: 500 };
    }

    const tileX = this.currentLevelConfig.endTileX;
    const tileY = this.currentLevelConfig.endTileY;

    return {
      x: tileX * GameConfig.WORLD.TILE_SIZE,
      y: tileY * GameConfig.WORLD.TILE_SIZE,
    };
  }

  /**
   * Get enemy spawn configurations
   */
  getEnemySpawns(): EnemySpawnConfig[] {
    return this.currentLevelConfig?.enemySpawns || [];
  }

  /**
   * Get coin spawn configurations
   */
  getCoinSpawns(): CoinSpawnConfig[] {
    return this.currentLevelConfig?.coinSpawns || [];
  }

  /**
   * Get hologram barrier configurations
   */
  getHologramBarrierConfigs(): HologramBarrierConfig[] {
    return this.currentLevelConfig?.hologramBarrierConfigs || [];
  }

  /**
   * Check if a position is valid (not colliding with tiles)
   * @param x World X position
   * @param y World Y position
   */
  isPositionValid(x: number, y: number): boolean {
    if (!this.tilemap || !this.groundLayer) {
      return true;
    }

    const tile = this.tilemap.getTileAtWorldXY(
      x,
      y,
      false,
      this.scene.cameras.main,
      "ground",
    );
    return !tile || !tile.properties.collides;
  }

  /**
   * Get tile at world position
   * @param x World X position
   * @param y World Y position
   */
  getTileAt(x: number, y: number): Phaser.Tilemaps.Tile | null {
    if (!this.tilemap) {
      return null;
    }

    return this.tilemap.getTileAtWorldXY(
      x,
      y,
      false,
      this.scene.cameras.main,
      "ground",
    );
  }

  /**
   * Destroy the level manager and clean up
   */
  destroy(): void {
    if (this.groundLayer) {
      this.groundLayer.destroy();
      this.groundLayer = null;
    }

    if (this.tilemap) {
      this.tilemap.destroy();
      this.tilemap = null;
    }

    this.currentLevelConfig = null;
    console.log("LevelManager: Destroyed");
  }
}
