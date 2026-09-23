/**
 * Level System
 * Manages level progression, completion tracking, and transitions
 */

import * as Phaser from "phaser";
import { LevelManager } from "./LevelManager";
import { LevelConfig } from "./LevelManager";
import {
  getLevelConfig,
  getNextLevelConfig,
  ALL_LEVELS,
} from "../config/LevelData";

export class LevelSystem {
  private levelManager: LevelManager;
  private currentLevelIndex: number = 0;
  private completedLevels: Set<string> = new Set();
  private currentLevelConfig: LevelConfig | null = null;

  constructor(_scene: Phaser.Scene, levelManager: LevelManager) {
    this.levelManager = levelManager;
    console.log("LevelSystem: Initialized");
  }

  /**
   * Load a specific level by key
   * @param levelKey The key of the level to load
   */
  loadLevel(levelKey: string): void {
    console.log(`LevelSystem: Loading level ${levelKey}`);

    const levelConfig = getLevelConfig(levelKey);
    if (!levelConfig) {
      console.error(`LevelSystem: Level ${levelKey} not found`);
      return;
    }

    // Find the index of this level
    const levelIndex = ALL_LEVELS.findIndex((level) => level.key === levelKey);
    if (levelIndex !== -1) {
      this.currentLevelIndex = levelIndex;
    }

    this.currentLevelConfig = levelConfig;
    this.levelManager.loadLevel(levelConfig);
  }

  /**
   * Load level by index
   * @param index The index of the level to load
   */
  loadLevelByIndex(index: number): void {
    if (index < 0 || index >= ALL_LEVELS.length) {
      console.error(`LevelSystem: Invalid level index ${index}`);
      return;
    }

    const levelConfig = ALL_LEVELS[index];
    this.loadLevel(levelConfig.key);
  }

  /**
   * Mark the current level as complete
   */
  completeCurrentLevel(): void {
    if (this.currentLevelConfig) {
      console.log(
        `LevelSystem: Level ${this.currentLevelConfig.key} completed`,
      );
      this.completedLevels.add(this.currentLevelConfig.key);
    }
  }

  /**
   * Transition to the next level
   * @returns true if transition successful, false if no next level
   */
  nextLevel(): boolean {
    if (!this.currentLevelConfig) {
      console.error("LevelSystem: No current level to transition from");
      return false;
    }

    const nextLevelConfig = getNextLevelConfig(this.currentLevelConfig.key);
    if (!nextLevelConfig) {
      console.log("LevelSystem: No next level available");
      return false;
    }

    console.log(
      `LevelSystem: Transitioning from ${this.currentLevelConfig.key} to ${nextLevelConfig.key}`,
    );
    this.loadLevel(nextLevelConfig.key);
    return true;
  }

  /**
   * Check if the game is complete (all levels finished)
   */
  isGameComplete(): boolean {
    return this.completedLevels.size === ALL_LEVELS.length;
  }

  /**
   * Get the current level index
   */
  getCurrentLevelIndex(): number {
    return this.currentLevelIndex;
  }

  /**
   * Get the current level configuration
   */
  getCurrentLevelConfig(): LevelConfig | null {
    return this.currentLevelConfig;
  }

  /**
   * Check if a specific level is completed
   */
  isLevelCompleted(levelKey: string): boolean {
    return this.completedLevels.has(levelKey);
  }

  /**
   * Check if a level is unlocked (all levels are now unlocked)
   */
  isLevelUnlocked(levelKey: string): boolean {
    const levelIndex = ALL_LEVELS.findIndex((level) => level.key === levelKey);
    if (levelIndex === -1) {
      return false;
    }

    // All levels are unlocked
    return true;
  }

  /**
   * Get total number of levels
   */
  getTotalLevels(): number {
    return ALL_LEVELS.length;
  }

  /**
   * Get number of completed levels
   */
  getCompletedLevelsCount(): number {
    return this.completedLevels.size;
  }

  /**
   * Reset all progress
   */
  resetProgress(): void {
    console.log("LevelSystem: Resetting progress");
    this.completedLevels.clear();
    this.currentLevelIndex = 0;
    this.currentLevelConfig = null;
  }

  /**
   * Destroy the level system
   */
  destroy(): void {
    console.log("LevelSystem: Destroyed");
    this.completedLevels.clear();
    this.currentLevelConfig = null;
  }
}
