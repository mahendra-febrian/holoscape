/**
 * GameConfig Tests
 * Tests for game configuration constants
 */

import { describe, it, expect } from "vitest";
import { GameConfig } from "./GameConfig";

describe("GameConfig", () => {
  it("should have defined game dimensions", () => {
    expect(GameConfig.GAME_WIDTH).toBe(1024);
    expect(GameConfig.GAME_HEIGHT).toBe(768);
  });

  it("should have physics configuration", () => {
    expect(GameConfig.PHYSICS.GRAVITY_Y).toBeDefined();
    expect(GameConfig.PHYSICS.GRAVITY_Y).toBeGreaterThan(0);
    expect(GameConfig.PHYSICS.FRICTION).toBeGreaterThan(0);
    expect(GameConfig.PHYSICS.FRICTION).toBeLessThanOrEqual(1);
  });

  it("should have movement configuration", () => {
    expect(GameConfig.MOVEMENT.WALK_SPEED).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.RUN_SPEED).toBeGreaterThan(
      GameConfig.MOVEMENT.WALK_SPEED,
    );
    expect(GameConfig.MOVEMENT.JUMP_FORCE).toBeLessThan(0); // Negative because it goes up
    expect(GameConfig.MOVEMENT.DASH_SPEED).toBeGreaterThan(
      GameConfig.MOVEMENT.RUN_SPEED,
    );
  });

  it("should have game feel configuration", () => {
    expect(GameConfig.MOVEMENT.COYOTE_TIME).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.JUMP_BUFFER_TIME).toBeGreaterThan(0);
    expect(GameConfig.MOVEMENT.COYOTE_TIME).toBeLessThan(500); // Should be reasonable
    expect(GameConfig.MOVEMENT.JUMP_BUFFER_TIME).toBeLessThan(300); // Should be reasonable
  });

  it("should have input key mappings", () => {
    expect(GameConfig.INPUT.LEFT).toBe("A");
    expect(GameConfig.INPUT.RIGHT).toBe("D");
    expect(GameConfig.INPUT.JUMP).toBe("SPACE");
    expect(GameConfig.INPUT.CROUCH).toBe("SHIFT");
    expect(GameConfig.INPUT.HOLOGRAM).toBe("E");
  });

  it("should have player dimensions", () => {
    expect(GameConfig.PLAYER.WIDTH).toBeGreaterThan(0);
    expect(GameConfig.PLAYER.HEIGHT).toBeGreaterThan(0);
    expect(GameConfig.PLAYER.CROUCH_HEIGHT).toBeLessThan(
      GameConfig.PLAYER.HEIGHT,
    );
  });

  it("should have hologram configuration", () => {
    expect(GameConfig.HOLOGRAM.MAX_ENERGY).toBeGreaterThan(0);
    expect(GameConfig.HOLOGRAM.ENERGY_DRAIN_RATE).toBeGreaterThan(0);
    expect(GameConfig.HOLOGRAM.ENERGY_REGEN_RATE).toBeGreaterThan(0);
    expect(GameConfig.HOLOGRAM.COOLDOWN).toBeGreaterThan(0);
  });

  it("should have camera settings", () => {
    expect(GameConfig.CAMERA.FOLLOW_LERP).toBeGreaterThan(0);
    expect(GameConfig.CAMERA.FOLLOW_LERP).toBeLessThanOrEqual(1);
  });

  it("should have world settings", () => {
    expect(GameConfig.WORLD.TILE_SIZE).toBeGreaterThan(0);
  });
});
