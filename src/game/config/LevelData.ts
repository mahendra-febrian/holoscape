/**
 * Level Data Configuration
 * Contains configuration data for all game levels
 */

import { LevelConfig } from "../systems/LevelManager";
import { GameConfig } from "./GameConfig";

export const LEVEL_1_CONFIG: LevelConfig = {
  key: GameConfig.LEVEL.LEVEL_1_KEY,
  tilemapKey: "level_1",
  tilesetKey: "tileset",
  startTileX: 2,
  startTileY: 20,
  endTileX: 30,
  endTileY: 20,
  enemySpawns: [
    {
      x: 250,
      y: 560,
      texture: "enemy_ghost",
      patrolDistance: 80,
      behavior: "patrol",
    },
    {
      x: 600,
      y: 400,
      texture: "enemy_cloud",
      patrolDistance: 60,
      behavior: "flying",
    },
  ],
  coinSpawns: [
    { x: 200, y: 520 },
    { x: 250, y: 520 },
    { x: 600, y: 420 },
    { x: 650, y: 420 },
    { x: 512, y: 650 },
  ],
  hologramBarrierConfigs: [
    {
      x: 350,
      y: 500,
      width: 32,
      height: 100,
      texture: "brick_tile",
    },
  ],
};

export const LEVEL_2_CONFIG: LevelConfig = {
  key: GameConfig.LEVEL.LEVEL_2_KEY,
  tilemapKey: "level_2",
  tilesetKey: "tileset",
  startTileX: 2,
  startTileY: 20,
  endTileX: 23,
  endTileY: 20,
  enemySpawns: [
    {
      x: 200,
      y: 560,
      texture: "enemy_ghost",
      patrolDistance: 80,
      behavior: "patrol",
    },
    {
      x: 700,
      y: 560,
      texture: "enemy_cloud",
      patrolDistance: 60,
      behavior: "flying",
    },
    {
      x: 512,
      y: 400,
      texture: "enemy_mecha",
      patrolDistance: 50,
      behavior: "stationary",
    },
  ],
  coinSpawns: [
    { x: 150, y: 520 },
    { x: 200, y: 520 },
    { x: 700, y: 520 },
    { x: 750, y: 520 },
    { x: 400, y: 350 },
    { x: 450, y: 350 },
  ],
  hologramBarrierConfigs: [
    {
      x: 400,
      y: 480,
      width: 32,
      height: 100,
      texture: "brick_tile",
    },
  ],
};

export const LEVEL_3_CONFIG: LevelConfig = {
  key: GameConfig.LEVEL.LEVEL_3_KEY,
  tilemapKey: "level_3",
  tilesetKey: "tileset",
  startTileX: 2,
  startTileY: 20,
  endTileX: 23,
  endTileY: 20,
  enemySpawns: [
    {
      x: 150,
      y: 560,
      texture: "enemy_ghost",
      patrolDistance: 60,
      behavior: "patrol",
    },
    {
      x: 700,
      y: 560,
      texture: "enemy_cloud",
      patrolDistance: 50,
      behavior: "flying",
    },
    {
      x: 300,
      y: 400,
      texture: "enemy_ghost",
      patrolDistance: 80,
      behavior: "patrol",
    },
    {
      x: 600,
      y: 400,
      texture: "enemy_cloud",
      patrolDistance: 60,
      behavior: "flying",
    },
    {
      x: 512,
      y: 350,
      texture: "enemy_mecha",
      patrolDistance: 40,
      behavior: "stationary",
    },
  ],
  coinSpawns: [
    { x: 100, y: 520 },
    { x: 150, y: 520 },
    { x: 700, y: 520 },
    { x: 750, y: 520 },
    { x: 250, y: 350 },
    { x: 300, y: 350 },
    { x: 600, y: 350 },
    { x: 650, y: 350 },
  ],
  hologramBarrierConfigs: [
    {
      x: 250,
      y: 480,
      width: 32,
      height: 100,
      texture: "brick_tile",
    },
    {
      x: 680,
      y: 480,
      width: 32,
      height: 100,
      texture: "brick_tile",
    },
  ],
};

export const ALL_LEVELS: LevelConfig[] = [
  LEVEL_1_CONFIG,
  LEVEL_2_CONFIG,
  LEVEL_3_CONFIG,
];

export function getLevelConfig(levelKey: string): LevelConfig | null {
  return ALL_LEVELS.find((level) => level.key === levelKey) || null;
}

export function getNextLevelConfig(
  currentLevelKey: string,
): LevelConfig | null {
  const currentIndex = ALL_LEVELS.findIndex(
    (level) => level.key === currentLevelKey,
  );
  if (currentIndex === -1 || currentIndex === ALL_LEVELS.length - 1) {
    return null;
  }
  return ALL_LEVELS[currentIndex + 1];
}
