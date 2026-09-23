/**
 * MovementSystem Tests
 * Tests for physics-based movement logic
 */

import { describe, it, expect } from 'vitest';
import { GameConfig } from '../config/GameConfig';

describe('MovementSystem Logic', () => {
  it('should have correct physics configuration', () => {
    expect(GameConfig.PHYSICS.GRAVITY_Y).toBeGreaterThan(0);
    expect(GameConfig.PHYSICS.FRICTION).toBeGreaterThan(0);
    expect(GameConfig.PHYSICS.FRICTION).toBeLessThanOrEqual(1);
  });

  it('should have correct player dimensions', () => {
    expect(GameConfig.PLAYER.WIDTH).toBe(32);
    expect(GameConfig.PLAYER.HEIGHT).toBe(48);
    expect(GameConfig.PLAYER.CROUCH_HEIGHT).toBe(24);
  });

  it('should have correct movement mechanics', () => {
    expect(GameConfig.MOVEMENT.WALK_SPEED).toBe(200);
    expect(GameConfig.MOVEMENT.RUN_SPEED).toBe(350);
    expect(GameConfig.MOVEMENT.JUMP_FORCE).toBe(-500);
    expect(GameConfig.MOVEMENT.DOUBLE_JUMP_FORCE).toBe(-400);
    expect(GameConfig.MOVEMENT.DASH_SPEED).toBe(800);
  });

  it('should have correct timing values', () => {
    expect(GameConfig.MOVEMENT.DASH_DURATION).toBe(150);
    expect(GameConfig.MOVEMENT.DASH_COOLDOWN).toBe(500);
  });

  it('should validate jump force physics', () => {
    // Jump force should be negative (upward direction)
    expect(GameConfig.MOVEMENT.JUMP_FORCE).toBeLessThan(0);
    expect(GameConfig.MOVEMENT.DOUBLE_JUMP_FORCE).toBeLessThan(0);
    
    // Double jump should be weaker than first jump
    expect(GameConfig.MOVEMENT.DOUBLE_JUMP_FORCE).toBeGreaterThan(GameConfig.MOVEMENT.JUMP_FORCE);
  });

  it('should validate speed hierarchy', () => {
    // Walk < Run < Dash
    expect(GameConfig.MOVEMENT.WALK_SPEED).toBeLessThan(GameConfig.MOVEMENT.RUN_SPEED);
    expect(GameConfig.MOVEMENT.RUN_SPEED).toBeLessThan(GameConfig.MOVEMENT.DASH_SPEED);
  });

  it('should validate crouch height', () => {
    // Crouch height should be half of normal height
    expect(GameConfig.PLAYER.CROUCH_HEIGHT).toBeLessThan(GameConfig.PLAYER.HEIGHT);
    expect(GameConfig.PLAYER.CROUCH_HEIGHT).toBe(GameConfig.PLAYER.HEIGHT / 2);
  });
});