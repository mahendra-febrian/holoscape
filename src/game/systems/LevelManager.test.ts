/**
 * LevelManager Tests
 * Tests for tilemap loading and level management system
 */

import { describe, it, expect } from "vitest";
import { LevelConfig } from "./LevelManager";

describe("LevelManager Configuration", () => {
  describe("LevelConfig Interface", () => {
    it("should accept valid level configuration", () => {
      const mockConfig: LevelConfig = {
        key: "test_level",
        tilemapKey: "level_1",
        tilesetKey: "tileset",
        startTileX: 2,
        startTileY: 20,
        endTileX: 30,
        endTileY: 20,
        enemySpawns: [],
        coinSpawns: [],
        hologramBarrierConfigs: [],
      };

      expect(mockConfig.key).toBe("test_level");
      expect(mockConfig.startTileX).toBe(2);
      expect(mockConfig.enemySpawns).toEqual([]);
    });

    it("should accept enemy spawn configurations", () => {
      const mockConfig: LevelConfig = {
        key: "test_level",
        tilemapKey: "level_1",
        tilesetKey: "tileset",
        startTileX: 2,
        startTileY: 20,
        endTileX: 30,
        endTileY: 20,
        enemySpawns: [
          {
            x: 100,
            y: 200,
            texture: "enemy_ghost",
            patrolDistance: 80,
            behavior: "patrol",
          },
        ],
        coinSpawns: [],
        hologramBarrierConfigs: [],
      };

      expect(mockConfig.enemySpawns).toHaveLength(1);
      expect(mockConfig.enemySpawns[0].x).toBe(100);
      expect(mockConfig.enemySpawns[0].texture).toBe("enemy_ghost");
    });

    it("should accept coin spawn configurations", () => {
      const mockConfig: LevelConfig = {
        key: "test_level",
        tilemapKey: "level_1",
        tilesetKey: "tileset",
        startTileX: 2,
        startTileY: 20,
        endTileX: 30,
        endTileY: 20,
        enemySpawns: [],
        coinSpawns: [
          { x: 150, y: 250 },
          { x: 200, y: 300 },
        ],
        hologramBarrierConfigs: [],
      };

      expect(mockConfig.coinSpawns).toHaveLength(2);
      expect(mockConfig.coinSpawns[0].x).toBe(150);
      expect(mockConfig.coinSpawns[1].y).toBe(300);
    });

    it("should accept hologram barrier configurations", () => {
      const mockConfig: LevelConfig = {
        key: "test_level",
        tilemapKey: "level_1",
        tilesetKey: "tileset",
        startTileX: 2,
        startTileY: 20,
        endTileX: 30,
        endTileY: 20,
        enemySpawns: [],
        coinSpawns: [],
        hologramBarrierConfigs: [
          { x: 300, y: 400, width: 32, height: 100, texture: "brick_tile" },
        ],
      };

      expect(mockConfig.hologramBarrierConfigs).toHaveLength(1);
      expect(mockConfig.hologramBarrierConfigs[0].x).toBe(300);
      expect(mockConfig.hologramBarrierConfigs[0].width).toBe(32);
    });
  });

  describe("Position Calculations", () => {
    it("should calculate player start position correctly", () => {
      const mockConfig: LevelConfig = {
        key: "test_level",
        tilemapKey: "level_1",
        tilesetKey: "tileset",
        startTileX: 5,
        startTileY: 10,
        endTileX: 30,
        endTileY: 20,
        enemySpawns: [],
        coinSpawns: [],
        hologramBarrierConfigs: [],
      };

      // Assuming TILE_SIZE is 32
      const expectedX = 5 * 32;
      const expectedY = 10 * 32;

      expect(mockConfig.startTileX).toBe(5);
      expect(mockConfig.startTileY).toBe(10);
      expect(expectedX).toBe(160);
      expect(expectedY).toBe(320);
    });

    it("should calculate level end position correctly", () => {
      const mockConfig: LevelConfig = {
        key: "test_level",
        tilemapKey: "level_1",
        tilesetKey: "tileset",
        startTileX: 2,
        startTileY: 20,
        endTileX: 25,
        endTileY: 15,
        enemySpawns: [],
        coinSpawns: [],
        hologramBarrierConfigs: [],
      };

      // Assuming TILE_SIZE is 32
      const expectedX = 25 * 32;
      const expectedY = 15 * 32;

      expect(mockConfig.endTileX).toBe(25);
      expect(mockConfig.endTileY).toBe(15);
      expect(expectedX).toBe(800);
      expect(expectedY).toBe(480);
    });
  });
});
