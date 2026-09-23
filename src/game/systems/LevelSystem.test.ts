/**
 * Level System Tests
 */

import { describe, it, expect, beforeEach, vi } from "vitest";
import { LevelSystem } from "./LevelSystem";
import { LevelManager } from "./LevelManager";

// Mock Phaser Scene
const mockScene = {
  sys: {
    events: {
      once: vi.fn(),
      on: vi.fn(),
    },
  },
  add: {
    graphics: vi.fn(),
    text: vi.fn(),
    image: vi.fn(),
  },
  cameras: {
    main: {
      startFollow: vi.fn(),
      setFollowOffset: vi.fn(),
      setBounds: vi.fn(),
    },
  },
  physics: {
    add: {
      collider: vi.fn(),
      overlap: vi.fn(),
      staticGroup: vi.fn(),
    },
  },
  input: {
    once: vi.fn(),
  },
  time: {
    delay: vi.fn(),
  },
} as any;

describe("LevelSystem", () => {
  let levelSystem: LevelSystem;
  let levelManager: LevelManager;

  beforeEach(() => {
    // Create a fresh LevelManager for each test
    levelManager = new LevelManager(mockScene);

    // Mock the loadLevel method to avoid actual tilemap creation in tests
    vi.spyOn(levelManager, "loadLevel").mockImplementation(() => {});

    levelSystem = new LevelSystem(mockScene, levelManager);
  });

  describe("initialization", () => {
    it("should initialize with current level index 0", () => {
      expect(levelSystem.getCurrentLevelIndex()).toBe(0);
    });

    it("should initialize with no completed levels", () => {
      expect(levelSystem.getCompletedLevelsCount()).toBe(0);
    });

    it("should know total number of levels", () => {
      expect(levelSystem.getTotalLevels()).toBe(3);
    });
  });

  describe("level loading", () => {
    it("should load level by key", () => {
      levelSystem.loadLevel("level_1");
      expect(levelSystem.getCurrentLevelIndex()).toBe(0);
    });

    it("should load level by index", () => {
      levelSystem.loadLevelByIndex(1);
      expect(levelSystem.getCurrentLevelIndex()).toBe(1);
    });

    it("should handle invalid level key gracefully", () => {
      levelSystem.loadLevel("invalid_level");
      expect(levelSystem.getCurrentLevelIndex()).toBe(0);
    });

    it("should handle invalid level index gracefully", () => {
      levelSystem.loadLevelByIndex(99);
      expect(levelSystem.getCurrentLevelIndex()).toBe(0);
    });
  });

  describe("level completion", () => {
    it("should mark current level as complete", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      expect(levelSystem.isLevelCompleted("level_1")).toBe(true);
      expect(levelSystem.getCompletedLevelsCount()).toBe(1);
    });

    it("should not mark level as complete before loading", () => {
      levelSystem.completeCurrentLevel();
      expect(levelSystem.getCompletedLevelsCount()).toBe(0);
    });
  });

  describe("level progression", () => {
    it("should transition to next level", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      const success = levelSystem.nextLevel();
      expect(success).toBe(true);
      expect(levelSystem.getCurrentLevelIndex()).toBe(1);
    });

    it("should not transition when no next level exists", () => {
      levelSystem.loadLevel("level_3");
      levelSystem.completeCurrentLevel();
      const success = levelSystem.nextLevel();
      expect(success).toBe(false);
      expect(levelSystem.getCurrentLevelIndex()).toBe(2);
    });

    it("should not transition without current level", () => {
      const success = levelSystem.nextLevel();
      expect(success).toBe(false);
    });
  });

  describe("level unlocking", () => {
    it("should have first level unlocked by default", () => {
      expect(levelSystem.isLevelUnlocked("level_1")).toBe(true);
    });

    it("should lock subsequent levels initially", () => {
      expect(levelSystem.isLevelUnlocked("level_2")).toBe(false);
      expect(levelSystem.isLevelUnlocked("level_3")).toBe(false);
    });

    it("should unlock level 2 after completing level 1", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      expect(levelSystem.isLevelUnlocked("level_2")).toBe(true);
    });

    it("should unlock level 3 after completing level 2", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      levelSystem.nextLevel();
      levelSystem.completeCurrentLevel();
      expect(levelSystem.isLevelUnlocked("level_3")).toBe(true);
    });

    it("should handle invalid level key for unlock check", () => {
      expect(levelSystem.isLevelUnlocked("invalid_level")).toBe(false);
    });
  });

  describe("game completion", () => {
    it("should detect game is not complete initially", () => {
      expect(levelSystem.isGameComplete()).toBe(false);
    });

    it("should detect game completion after all levels finished", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      levelSystem.nextLevel();
      levelSystem.completeCurrentLevel();
      levelSystem.nextLevel();
      levelSystem.completeCurrentLevel();
      expect(levelSystem.isGameComplete()).toBe(true);
    });

    it("should not detect game completion with partial progress", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      levelSystem.nextLevel();
      levelSystem.completeCurrentLevel();
      expect(levelSystem.isGameComplete()).toBe(false);
    });
  });

  describe("progress reset", () => {
    it("should reset all progress", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      levelSystem.nextLevel();
      levelSystem.completeCurrentLevel();

      levelSystem.resetProgress();

      expect(levelSystem.getCompletedLevelsCount()).toBe(0);
      expect(levelSystem.getCurrentLevelIndex()).toBe(0);
      expect(levelSystem.isLevelUnlocked("level_2")).toBe(false);
    });
  });

  describe("destruction", () => {
    it("should clean up resources on destroy", () => {
      levelSystem.loadLevel("level_1");
      levelSystem.completeCurrentLevel();
      levelSystem.destroy();

      expect(levelSystem.getCompletedLevelsCount()).toBe(0);
    });
  });
});
