/**
 * Player Entity Tests
 * Tests for player character logic
 */

import { describe, it, expect } from 'vitest';
import { GameConfig } from '../config/GameConfig';

describe('Player Entity Logic', () => {
  it('should have correct player configuration', () => {
    expect(GameConfig.PLAYER.WIDTH).toBe(32);
    expect(GameConfig.PLAYER.HEIGHT).toBe(48);
    expect(GameConfig.PLAYER.CROUCH_HEIGHT).toBe(24);
  });

  it('should validate player dimensions are reasonable', () => {
    // Player should be reasonably sized
    expect(GameConfig.PLAYER.WIDTH).toBeGreaterThan(16);
    expect(GameConfig.PLAYER.WIDTH).toBeLessThan(128);
    expect(GameConfig.PLAYER.HEIGHT).toBeGreaterThan(32);
    expect(GameConfig.PLAYER.HEIGHT).toBeLessThan(128);
  });

  it('should validate movement capabilities', () => {
    // Player should have positive movement speeds
    expect(GameConfig.MOVEMENT.WALK_SPEED).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.RUN_SPEED).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.DASH_SPEED).toBeGreaterThan(0);
    
    // Jump force should be negative (upward)
    expect(GameConfig.MOVEMENT.JUMP_FORCE).toBeLessThan(0);
  });

  it('should validate movement speed progression', () => {
    // Speed should increase: walk < run < dash
    expect(GameConfig.MOVEMENT.WALK_SPEED).toBeLessThan(GameConfig.MOVEMENT.RUN_SPEED);
    expect(GameConfig.MOVEMENT.RUN_SPEED).toBeLessThan(GameConfig.MOVEMENT.DASH_SPEED);
  });

  it('should validate jump mechanics', () => {
    // Double jump should be weaker than first jump
    expect(GameConfig.MOVEMENT.DOUBLE_JUMP_FORCE).toBeGreaterThan(GameConfig.MOVEMENT.JUMP_FORCE);
    
    // Both should be negative (upward)
    expect(GameConfig.MOVEMENT.JUMP_FORCE).toBeLessThan(0);
    expect(GameConfig.MOVEMENT.DOUBLE_JUMP_FORCE).toBeLessThan(0);
  });

  it('should validate dash timing', () => {
    // Dash duration should be positive and reasonable
    expect(GameConfig.MOVEMENT.DASH_DURATION).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.DASH_DURATION).toBeLessThan(1000);
    
    // Dash cooldown should be longer than duration
    expect(GameConfig.MOVEMENT.DASH_COOLDOWN).toBeGreaterThan(GameConfig.MOVEMENT.DASH_DURATION);
  });
});